import { useSyncExternalStore } from "react";

/**
 * The visitor's cookie choice, shared by everything that must wait for it
 * (GA4, Google Maps, YouTube embeds, the scroll tracker). Owner decisions
 * (25 Dec 2026): Consent Mode "basic" (Q79) — nothing from Google
 * Analytics loads before Accept; Maps/YouTube wait for consent (Q42); and
 * a "Cookie settings" link lets the visitor change or withdraw the choice
 * (P2 plan §D3, DPDP s.6(4)).
 *
 * Only the choice itself is kept (localStorage "yhc_cookie_consent"). That
 * is a strictly necessary record of the visitor's own answer — no source,
 * UTM or other data is stored here before consent (Q78 is on legal hold).
 */
export type ConsentChoice = "pending" | "accepted" | "declined";

export const CONSENT_STORAGE_KEY = "yhc_cookie_consent";
const CHANGE_EVENT = "yhc:consent-change";
/** Fired by the footer's "Cookie settings" link; CookieConsentGate reopens the banner. */
export const OPEN_SETTINGS_EVENT = "yhc:cookie-settings";

let cached: ConsentChoice | null = null;

function readStored(): ConsentChoice {
  try {
    const stored = localStorage.getItem(CONSENT_STORAGE_KEY);
    return stored === "accepted" || stored === "declined" ? stored : "pending";
  } catch {
    // Storage blocked (private mode etc.) — treat as no choice yet.
    return "pending";
  }
}

export function getConsent(): ConsentChoice {
  if (typeof window === "undefined") return "pending";
  if (cached === null) cached = readStored();
  return cached;
}

export function setConsent(value: "accepted" | "declined"): void {
  cached = value;
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, value);
  } catch {
    // Nothing to persist; the in-memory choice still applies for this visit.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(onChange: () => void): () => void {
  function onStorage(e: StorageEvent) {
    // A choice made in another tab of the site applies here too.
    if (e.key === CONSENT_STORAGE_KEY || e.key === null) {
      cached = null;
      onChange();
    }
  }
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onStorage);
  };
}

/**
 * Client components only. Returns null during the server render and the
 * hydration pass (localStorage can't be read there), then the real choice.
 */
export function useConsent(): ConsentChoice | null {
  return useSyncExternalStore(subscribe, getConsent, () => null);
}

export function openCookieSettings(): void {
  window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT));
}

/**
 * Withdrawal: tell gtag consent is denied, switch GA off for this page,
 * and delete the _ga / _ga_<id> / _gid cookies. GA sets them on the
 * top-most domain it can (".yadavhomeoclinic.com"), so every parent domain
 * of the current host is tried. The caller reloads the page afterwards so
 * the gtag script itself is gone.
 */
export function withdrawGoogleAnalytics(measurementId: string | undefined): void {
  if (measurementId) {
    (window as unknown as Record<string, unknown>)[`ga-disable-${measurementId}`] = true;
  }
  window.gtag?.("consent", "update", { analytics_storage: "denied" });

  const names = document.cookie
    .split(";")
    .map((c) => c.split("=")[0]?.trim())
    .filter((n): n is string => !!n && /^_(ga|gid|gat)/.test(n));
  if (names.length === 0) return;

  const parts = window.location.hostname.split(".");
  const domains: (string | null)[] = [null];
  for (let i = 0; i < parts.length - 1; i++) {
    const d = parts.slice(i).join(".");
    domains.push(d, `.${d}`);
  }
  const expired = "expires=Thu, 01 Jan 1970 00:00:00 GMT; max-age=0; path=/";
  for (const name of names) {
    for (const domain of domains) {
      document.cookie = `${name}=; ${expired}${domain ? `; domain=${domain}` : ""}`;
    }
  }
}
