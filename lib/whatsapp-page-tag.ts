import { refCodeFor } from "@/lib/page-context";

/**
 * Website audit P3-04 (approved 2026-12-18): staff couldn't tell which
 * page a WhatsApp enquiry came from, because 20+ buttons open wa.me
 * directly. Every pre-filled message now ends with the page path, e.g.
 * "(Website page: /skin-diseases/vitiligo-treatment-jaipur)". Only the
 * path is added, never anything the patient typed.
 *
 * Owner Q84 (25 Dec 2026): a short "Ref" line follows it, e.g.
 * "Ref: VIT-WEB" — page/condition code + where the visit came from (see
 * lib/page-context.ts). It is built from the page address only: no name,
 * phone or anything personal ever goes into the link.
 */
const MARKER = "(Website page:";

export function withPageTag(message: string, pathname: string, search = ""): string {
  if (!pathname || message.includes(MARKER)) return message;
  return `${message}\n\n${MARKER} ${pathname})\nRef: ${refCodeFor(pathname, search)}`;
}

export function isWhatsAppHost(hostname: string): boolean {
  return hostname === "wa.me" || hostname === "api.whatsapp.com" || hostname === "web.whatsapp.com";
}

/** Rewrites a wa.me / api.whatsapp.com link's text param to carry the page tag and Ref code. */
export function tagWhatsAppHref(href: string, pathname: string, search = ""): string | null {
  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return null;
  }
  if (!isWhatsAppHost(url.hostname)) return null;
  const text = url.searchParams.get("text") ?? "";
  const tagged = withPageTag(text, pathname, search);
  if (tagged === text) return null;
  url.searchParams.set("text", tagged);
  return url.toString();
}
