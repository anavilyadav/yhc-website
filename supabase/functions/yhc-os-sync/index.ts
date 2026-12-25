// yhc-os-sync — sends website enquiries to the clinic app (YHC-OS).
//
// Contract: YHC_OS_WEBSITE_TO_APP_CONTRACT.md (owner-provided, 25 Dec 2026).
// Runs in the WEBSITE Supabase project. pg_cron calls it every minute
// (supabase/sql/yhc_os_sync_schedule.sql). It reads rows from the
// public.yhc_os_outbox table (filled by triggers on the three lead tables,
// migration 0034) and POSTs each to the app's external-lead-webhook.
//
// Secrets / settings (Supabase → Edge Functions → Secrets), read by NAME
// only — their values are never logged or returned:
//   YHC_OS_LEAD_SECRET   sent as header x-lead-secret
//   YHC_OS_SYNC_ENABLED  must be exactly "true" before anything real is sent
//                        (owner: "do NOT send real enquiries" until the app
//                        side is live). While off, rows wait as "pending".
//   SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY  provided by Supabase itself.
//
// One-off checks, body {"test": "...", "token": "..."} — allowed for the
// service role, or with a single-use token the owner/admin inserts into
// public.yhc_os_test_tokens (expires in minutes; deleted when used):
//   "zztest"        sends the contract §5 ZZTEST lead (fake data)
//   "wrong-secret"  same, with a wrong secret → the app must answer 401
// The answer contains status codes and app fields only, no personal data.

declare const Deno: {
  env: { get(name: string): string | undefined };
  serve(handler: (req: Request) => Response | Promise<Response>): void;
};

const ENDPOINT = "https://swekxnhvecrcpiuteqmj.supabase.co/functions/v1/external-lead-webhook";
const BATCH = 10;
const TIMEOUT_MS = 10_000;
// Contract §4 back-off after each failed try: 1 min, 5 min, 30 min, 2 h, 6 h; then stop.
const BACKOFF_SECONDS = [60, 300, 1800, 7200, 21600];
const MAX_ATTEMPTS = BACKOFF_SECONDS.length + 1; // first try + 5 retries
const RETRYABLE = new Set([409, 429, 500, 502, 503, 504]);
const STALE_CLAIM_MINUTES = 10;
// The app allows 30 requests a minute. Keep the whole feed under 20 a minute,
// however many runs start (cron, or anyone calling the function URL).
const MAX_SENDS_PER_MINUTE = 20;

const ZZTEST_PAYLOAD = {
  request_id: "test-zztest-0001",
  source: "WEBSITE",
  name: "ZZTEST Website Check",
  mobile: "9000000009",
  message: "Test only — please ignore",
};

type OutboxRow = {
  id: string;
  request_id: string;
  payload: Record<string, unknown>;
  attempts: number;
};

type SendResult = { http: number | null; body: Record<string, unknown> | null; error?: string };

function env(name: string): string {
  return Deno.env.get(name) ?? "";
}

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

// ---- Supabase REST (service role; this table has no public access) ----

function restHeaders(extra: Record<string, string> = {}): Record<string, string> {
  const key = env("SUPABASE_SERVICE_ROLE_KEY");
  return { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", ...extra };
}

async function rest(path: string, init: RequestInit = {}): Promise<Response> {
  return await fetch(`${env("SUPABASE_URL")}/rest/v1/${path}`, init);
}

async function patchRow(id: string, fields: Record<string, unknown>, onlyIfStatus?: string, extraFilter = ""): Promise<boolean> {
  const filter = `id=eq.${id}` + (onlyIfStatus ? `&status=eq.${onlyIfStatus}` : "") + extraFilter;
  const res = await rest(`yhc_os_outbox?${filter}`, {
    method: "PATCH",
    headers: restHeaders({ Prefer: "return=representation" }),
    body: JSON.stringify(fields),
  });
  if (!res.ok) return false;
  const rows = (await res.json()) as unknown[];
  return rows.length === 1;
}

/** A worker that died mid-send leaves rows in "sending"; give them back. */
async function releaseStaleClaims(): Promise<void> {
  const cutoff = new Date(Date.now() - STALE_CLAIM_MINUTES * 60_000).toISOString();
  await rest(`yhc_os_outbox?status=eq.sending&claimed_at=lt.${encodeURIComponent(cutoff)}`, {
    method: "PATCH",
    headers: restHeaders({ Prefer: "return=minimal" }),
    body: JSON.stringify({ status: "pending", claimed_at: null }),
  });
}

/** How many sends were made in the last 60 s (all runs together). */
async function sendsInLastMinute(): Promise<number> {
  const since = encodeURIComponent(new Date(Date.now() - 60_000).toISOString());
  const res = await rest(`yhc_os_outbox?select=id&last_attempt_at=gte.${since}`, {
    method: "HEAD",
    headers: restHeaders({ Prefer: "count=exact" }),
  });
  const range = res.headers.get("content-range") ?? "";
  const total = Number(range.split("/")[1]);
  return Number.isFinite(total) ? total : MAX_SENDS_PER_MINUTE;
}

async function dueRows(limit: number): Promise<OutboxRow[]> {
  const now = encodeURIComponent(new Date().toISOString());
  const res = await rest(
    `yhc_os_outbox?select=id,request_id,payload,attempts&status=eq.pending&next_attempt_at=lte.${now}&order=created_at.asc&limit=${limit}`,
    { headers: restHeaders() },
  );
  if (!res.ok) throw new Error(`outbox read failed (${res.status})`);
  return (await res.json()) as OutboxRow[];
}

// ---- The app call ----

async function sendToApp(payload: Record<string, unknown>, secret: string): Promise<SendResult> {
  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-lead-secret": secret },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    let body: Record<string, unknown> | null = null;
    try {
      body = (await res.json()) as Record<string, unknown>;
    } catch {
      body = null;
    }
    return { http: res.status, body };
  } catch (err) {
    return { http: null, body: null, error: err instanceof Error ? err.name : "network error" };
  }
}

/** Decide the row's next state from the app's answer (contract §3 and §4). */
export function nextState(attemptsBefore: number, result: SendResult, now = Date.now()): Record<string, unknown> {
  const attempts = attemptsBefore + 1;
  const base = { attempts, claimed_at: null, last_http_status: result.http, last_attempt_at: new Date(now).toISOString() };
  const body = result.body ?? {};

  if (result.http === 200 && body.ok === true) {
    if (body.skipped) {
      // Owner switched the website feed off in the app: keep our copy, stop.
      return { ...base, status: "skipped", last_error: `app: ${String(body.skipped).slice(0, 200)}` };
    }
    return {
      ...base,
      status: "sent",
      sent_at: new Date(now).toISOString(),
      last_error: null,
      app_lead_id: typeof body.lead_id === "string" ? body.lead_id : null,
      app_kind: typeof body.kind === "string" ? body.kind : null,
    };
  }

  const retryable = result.http === null || RETRYABLE.has(result.http);
  const reason = result.http === null
    ? `network: ${result.error ?? "error"}`
    : `http ${result.http}: ${String((body as { error?: unknown }).error ?? "").slice(0, 200)}`;

  if (!retryable) {
    // 400 / 401 / 405 and anything unexpected: never retry; a person checks.
    return { ...base, status: "failed", last_error: reason };
  }
  // 409 = the same request_id is still being worked on: retry after 30 s and
  // do not count it against the 5 tries.
  if (result.http === 409) {
    const asked = Number((body as { retry_after_seconds?: unknown }).retry_after_seconds);
    const wait = Number.isFinite(asked) ? Math.min(Math.max(asked, 30), 600) : 30;
    return {
      ...base,
      attempts: attemptsBefore,
      status: "pending",
      last_error: reason,
      next_attempt_at: new Date(now + wait * 1000).toISOString(),
    };
  }
  if (attempts >= MAX_ATTEMPTS) {
    return { ...base, status: "failed", last_error: `${reason} (gave up after ${attempts} tries)` };
  }
  return {
    ...base,
    status: "pending",
    last_error: reason,
    next_attempt_at: new Date(now + BACKOFF_SECONDS[attempts - 1] * 1000).toISOString(),
  };
}

async function processQueue(secret: string): Promise<Record<string, number>> {
  const counts: Record<string, number> = { claimed: 0, sent: 0, retry: 0, failed: 0, skipped: 0 };
  await releaseStaleClaims();
  const budget = Math.min(BATCH, MAX_SENDS_PER_MINUTE - (await sendsInLastMinute()));
  if (budget <= 0) return counts;
  const rows = await dueRows(budget);
  for (const row of rows) {
    let result: SendResult;
    let next: Record<string, unknown>;
    try {
      // Claim the row so a parallel run cannot send it at the same time. The
      // attempts + due-time conditions stop a run that read the row earlier
      // from re-sending it after another run already re-scheduled it.
      const nowIso = encodeURIComponent(new Date().toISOString());
      const claimed = await patchRow(row.id, { status: "sending", claimed_at: new Date().toISOString() }, "pending",
        `&attempts=eq.${row.attempts}&next_attempt_at=lte.${nowIso}`);
      if (!claimed) continue;
      counts.claimed++;
      result = await sendToApp({ ...row.payload, request_id: row.request_id }, secret);
      next = nextState(row.attempts, result);
      if (!(await patchRow(row.id, next, "sending"))) console.warn(`outbox ${row.id}: result not saved; stale-claim release will retry`);
    } catch (err) {
      console.warn(`outbox ${row.id}: ${err instanceof Error ? err.name : "error"}; left for the next run`);
      continue;
    }
    const status = String(next.status);
    if (status === "sent") counts.sent++;
    else if (status === "pending") counts.retry++;
    else if (status === "failed") counts.failed++;
    else if (status === "skipped") counts.skipped++;
    // Log ids and codes only — never names, phones or the secret.
    console.log(`outbox ${row.id}: http=${result.http ?? "none"} -> ${status}`);
    // Over the app's 30/min limit: stop this batch instead of burning a try on every row.
    if (result.http === 429) break;
  }
  return counts;
}

/** Single-use test token from public.yhc_os_test_tokens (service-role table). */
async function useTestToken(token: unknown): Promise<boolean> {
  if (typeof token !== "string" || !/^[A-Za-z0-9_-]{20,100}$/.test(token)) return false;
  const now = encodeURIComponent(new Date().toISOString());
  const res = await rest(`yhc_os_test_tokens?token=eq.${token}&expires_at=gt.${now}`, {
    method: "DELETE",
    headers: restHeaders({ Prefer: "return=representation" }),
  });
  if (!res.ok) return false;
  const rows = (await res.json()) as unknown[];
  return rows.length === 1;
}

function isServiceRole(req: Request): boolean {
  const key = env("SUPABASE_SERVICE_ROLE_KEY");
  return key.length > 0 && req.headers.get("Authorization") === `Bearer ${key}`;
}

function testSummary(result: SendResult) {
  const b = result.body ?? {};
  return {
    http: result.http,
    ok: b.ok ?? null,
    kind: b.kind ?? null,
    duplicate: b.duplicate ?? null,
    error: result.http === null ? result.error : null,
  };
}

Deno.serve(async (req: Request) => {
  if (req.method !== "POST") return json({ ok: false, error: "POST only" }, 405);

  const secret = env("YHC_OS_LEAD_SECRET");
  let body: { test?: string; token?: string } = {};
  try {
    const parsed = await req.json();
    body = parsed && typeof parsed === "object" ? (parsed as { test?: string; token?: string }) : {};
  } catch {
    body = {};
  }

  if (body.test) {
    if (!isServiceRole(req) && !(await useTestToken(body.token))) {
      return json({ ok: false, error: "tests need the service role or a valid test token" }, 403);
    }
    if (body.test === "zztest") {
      if (!secret) return json({ ok: false, error: "YHC_OS_LEAD_SECRET is not set" }, 500);
      return json({ test: "zztest", result: testSummary(await sendToApp(ZZTEST_PAYLOAD, secret)) });
    }
    if (body.test === "wrong-secret") {
      return json({ test: "wrong-secret", result: testSummary(await sendToApp(ZZTEST_PAYLOAD, "wrong-secret-on-purpose")) });
    }
    return json({ ok: false, error: "unknown test" }, 400);
  }

  if (env("YHC_OS_SYNC_ENABLED") !== "true") {
    return json({ ok: true, enabled: false, note: "Feed is off; rows wait as pending." });
  }
  if (!secret) return json({ ok: false, error: "YHC_OS_LEAD_SECRET is not set" }, 500);

  try {
    return json({ ok: true, enabled: true, ...(await processQueue(secret)) });
  } catch (err) {
    console.error("yhc-os-sync failed:", err instanceof Error ? err.message : "error");
    return json({ ok: false, error: "sync failed" }, 500);
  }
});
