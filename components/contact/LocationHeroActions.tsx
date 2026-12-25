import Link from "next/link";
import type { ClinicLocation } from "@/lib/types";
import { siteConfig, whatsappLinkTo } from "@/lib/site-config";
import { CalendarIcon, PhoneIcon, WhatsAppIcon } from "@/components/shared/icons";

/**
 * Top-of-page block for the two Google Business Profile landing pages
 * (Q37 / UX-001, UX-002). GBP visitors used to scroll ~2,000 px before the
 * first Book/Call button, and the Jagatpura hero never said when it is open.
 * Doctors' names, the branch's own timings (from the clinic_locations row,
 * so the admin panel stays the single source) and the three actions now sit
 * directly under the headline.
 */
export function LocationHeroActions({
  clinic,
  whatsappMessage,
}: {
  clinic: ClinicLocation | undefined;
  whatsappMessage: string;
}) {
  const phone = clinic?.phone ?? siteConfig.phone.display;
  const telHref = `tel:${phone.replace(/[^\d+]/g, "")}`;
  const whatsappNumber = clinic?.whatsapp ?? siteConfig.phone.whatsappNumber;

  return (
    <div className="mx-auto mt-8 max-w-2xl" data-entry-point="location_hero" data-cta-position="hero">
      <p className="text-sm font-semibold tracking-wide text-amber-light">
        {siteConfig.doctors.founder.name} &amp; {siteConfig.doctors.physician.name}
      </p>
      {clinic && (
        <p className="mt-2 text-[14px] leading-relaxed text-cream/80">
          {/* Open hours first: Jagatpura's row reads "Monday–Saturday: Closed",
              which shouldn't be the first thing a Sunday visitor sees. */}
          {[clinic.timingsWeekday, clinic.timingsSunday]
            .filter(Boolean)
            .sort((a, b) => Number(/closed/i.test(a)) - Number(/closed/i.test(b)))
            .join(" · ")}
        </p>
      )}
      <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
        <Link
          href="/appointment"
          className="flex items-center justify-center gap-2 rounded-sm bg-amber px-6 py-3 text-sm font-bold uppercase tracking-wide text-navy transition-opacity hover:opacity-90"
        >
          <CalendarIcon className="h-4 w-4" /> Book &amp; Pay Online
        </Link>
        <a
          href={telHref}
          className="flex items-center justify-center gap-2 rounded-sm border-2 border-amber-light px-6 py-3 text-sm font-bold uppercase tracking-wide text-amber-light transition-colors hover:bg-amber-light hover:text-navy"
        >
          <PhoneIcon className="h-4 w-4" /> Call {phone}
        </a>
        <a
          href={whatsappLinkTo(whatsappNumber, whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-sm border-2 border-cream/40 px-6 py-3 text-sm font-bold uppercase tracking-wide text-cream transition-colors hover:border-cream hover:bg-cream hover:text-navy"
        >
          <WhatsAppIcon className="h-4 w-4" /> WhatsApp
        </a>
      </div>
    </div>
  );
}
