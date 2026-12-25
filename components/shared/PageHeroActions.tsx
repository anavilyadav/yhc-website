import Link from "next/link";
import { siteConfig, telLink, whatsappLink } from "@/lib/site-config";
import { CalendarIcon, PhoneIcon, WhatsAppIcon } from "@/components/shared/icons";

/**
 * Compact Book / Call / WhatsApp row for the top of non-location pages
 * (MI-036 / UX-003, UX-004): /our-doctors had no CTA in its content at all,
 * the doctor profiles' first one sat 2,900–5,300 px down and /about's
 * 7,600–12,500 px down. Sibling of components/contact/LocationHeroActions
 * (same buttons), but always the main clinic number from siteConfig and with
 * a light variant for cream/white heroes. The data-* attributes let
 * ContactLinkTracker attribute the Call/WhatsApp clicks to the page hero.
 */
export function PageHeroActions({
  whatsappMessage,
  tone = "dark",
  align = "center",
  className = "",
}: {
  whatsappMessage: string;
  /** "dark" for navy heroes, "light" for cream/white ones. */
  tone?: "dark" | "light";
  align?: "center" | "start";
  className?: string;
}) {
  const callClass =
    tone === "dark"
      ? "border-amber-light text-amber-light hover:bg-amber-light hover:text-navy"
      : "border-navy text-navy hover:bg-navy hover:text-cream";
  const whatsappClass =
    tone === "dark"
      ? "border-cream/40 text-cream hover:border-cream hover:bg-cream hover:text-navy"
      : "border-navy/40 text-navy hover:border-navy hover:bg-navy hover:text-cream";

  return (
    <div
      className={`flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center ${
        align === "center" ? "justify-center" : "justify-start"
      } print:hidden ${className}`}
      data-entry-point="page_hero"
      data-cta-position="hero"
    >
      <Link
        href="/appointment"
        className="flex min-h-11 items-center justify-center gap-2 rounded-sm bg-amber px-6 py-3 text-sm font-bold uppercase tracking-wide text-navy transition-opacity hover:opacity-90"
      >
        <CalendarIcon className="h-4 w-4" /> Book &amp; Pay Online
      </Link>
      <a
        href={telLink()}
        className={`flex min-h-11 items-center justify-center gap-2 rounded-sm border-2 px-6 py-3 text-sm font-bold uppercase tracking-wide transition-colors ${callClass}`}
      >
        <PhoneIcon className="h-4 w-4" /> Call {siteConfig.phone.display}
      </a>
      <a
        href={whatsappLink(whatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
        className={`flex min-h-11 items-center justify-center gap-2 rounded-sm border-2 px-6 py-3 text-sm font-bold uppercase tracking-wide transition-colors ${whatsappClass}`}
      >
        <WhatsAppIcon className="h-4 w-4" /> WhatsApp
      </a>
    </div>
  );
}
