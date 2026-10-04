import { NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase/server";

const KINDS = ["health-check", "online", "international"] as const;
type Kind = (typeof KINDS)[number];

interface LeadBody {
  name?: string;
  phone?: string;
  problem?: string;
  location?: string;
  kind?: string;
  planLabel?: string;
  pagePath?: string;
  consent?: boolean;
  /** Honeypot — real visitors never see or fill this field. */
  website?: string;
}

async function forwardToGoogleSheet(row: Record<string, string>): Promise<boolean> {
  const url = process.env.GOOGLE_SHEET_WEBHOOK_URL;
  if (!url) return false;

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ ...row, secret: process.env.GOOGLE_SHEET_WEBHOOK_SECRET ?? "" }),
      signal: AbortSignal.timeout(5000),
      redirect: "follow",
    });
    // The Apps Script answers 200 even for a wrong secret, so the body ("ok")
    // is what actually says the row was appended.
    return res.ok && (await res.text()).trim() === "ok";
  } catch (error) {
    console.error("Google Sheet forward failed:", error instanceof Error ? error.message : error);
    return false;
  }
}

export async function POST(request: Request) {
  let body: LeadBody;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  // Bots fill every field; pretend success so they don't retry.
  if (body.website) return NextResponse.json({ ok: true }, { status: 201 });

  const name = body.name?.trim();
  const problem = body.problem?.trim();
  const location = body.location?.trim();
  const kind = body.kind as Kind;
  const digits = (body.phone ?? "").replace(/\D/g, "");

  if (!name || !problem || !location || !KINDS.includes(kind)) {
    return NextResponse.json({ error: "Name, problem and city are required." }, { status: 400 });
  }
  if (digits.length < 8 || digits.length > 15) {
    return NextResponse.json({ error: "Please enter a valid phone number." }, { status: 400 });
  }
  if (body.consent !== true) {
    return NextResponse.json({ error: "Consent is required." }, { status: 400 });
  }
  if (name.length > 100 || problem.length > 500 || location.length > 100) {
    return NextResponse.json({ error: "One of the fields is too long." }, { status: 400 });
  }

  const row = {
    name,
    phone: body.phone!.trim().slice(0, 20),
    problem,
    location,
    kind,
    plan_label: body.planLabel?.trim().slice(0, 100) || null,
    page_path: body.pagePath?.trim().slice(0, 200) || null,
    consent: true,
  };

  const supabase = getSupabaseServerClient();
  let savedToSupabase = false;
  if (supabase) {
    const { error } = await supabase.from("whatsapp_leads").insert(row);
    if (error) console.error("Failed to save WhatsApp lead:", error.message);
    else savedToSupabase = true;
  } else {
    console.error("WhatsApp lead received but Supabase is not configured.");
  }

  const savedToSheet = await forwardToGoogleSheet({
    timestamp: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
    name: row.name,
    phone: row.phone,
    problem: row.problem,
    location: row.location,
    kind: row.kind,
    plan: row.plan_label ?? "",
    page: row.page_path ?? "",
  });

  // Either store is enough to not lose the lead. Only fail if neither took it.
  if (!savedToSupabase && !savedToSheet) {
    return NextResponse.json({ error: "Could not save." }, { status: 500 });
  }
  return NextResponse.json({ ok: true }, { status: 201 });
}
