/**
 * Website audit P3-04 (approved 2026-12-18): staff couldn't tell which
 * page a WhatsApp enquiry came from, because 20+ buttons open wa.me
 * directly. Every pre-filled message now ends with the page path, e.g.
 * "(Website page: /skin-diseases/vitiligo-treatment-jaipur)". Only the
 * path is added, never anything the patient typed.
 */
const MARKER = "(Website page:";

export function withPageTag(message: string, pathname: string): string {
  if (!pathname || message.includes(MARKER)) return message;
  return `${message}\n\n${MARKER} ${pathname})`;
}

/** Rewrites a wa.me / api.whatsapp.com link's text param to carry the page tag. */
export function tagWhatsAppHref(href: string, pathname: string): string | null {
  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return null;
  }
  const isWhatsApp =
    url.hostname === "wa.me" || url.hostname === "api.whatsapp.com" || url.hostname === "web.whatsapp.com";
  if (!isWhatsApp) return null;
  const text = url.searchParams.get("text") ?? "";
  const tagged = withPageTag(text, pathname);
  if (tagged === text) return null;
  url.searchParams.set("text", tagged);
  return url.toString();
}
