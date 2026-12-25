import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig, whatsappLink, telLink } from "@/lib/site-config";
import { WhatsAppIcon } from "@/components/shared/icons";

/**
 * Branded 404 (website audit P0-11, approved 2026-12-18). The default
 * Next.js "This page could not be found" screen had no links, so a
 * patient who followed an old or mistyped link had nowhere to go. This
 * renders inside the root layout (header, footer, mobile sticky bar stay)
 * and offers booking, WhatsApp, call and the most-visited conditions.
 * Next.js adds the noindex robots tag to 404 responses itself.
 *
 * MI-049 (25 Dec 2026): the title is a metadata export, not a <title> in
 * the body. The body tag only reached the browser after JavaScript ran, so
 * the raw HTML carried the homepage title (and the static 404 had two
 * titles). The root layout's template turns this into
 * "Page Not Found | Yadav Homeo Clinic".
 */
export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "This page could not be found. Book a consultation with Dr T P Yadav and Dr Anavil Yadav at Yadav Homeo Clinic, Jaipur, or pick a condition.",
};

const POPULAR = [
  { href: "/skin-diseases/vitiligo-treatment-jaipur", label: "Vitiligo" },
  { href: "/skin-diseases/psoriasis-treatment-jaipur", label: "Psoriasis" },
  { href: "/renal-diseases", label: "Kidney Disease (High Creatinine)" },
  { href: "/autism", label: "Autism" },
  { href: "/womens-health", label: "PCOS & Women's Health" },
  { href: "/childrens-health", label: "Children's Health" },
  { href: "/respiratory-diseases/asthma-treatment-jaipur", label: "Asthma" },
  { href: "/autoimmune-diseases", label: "Autoimmune Diseases" },
];

export default function NotFound() {
  return (
    <section className="bg-cream px-5 py-14 md:py-20">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-bold uppercase tracking-wide text-amber-dark">Error 404</p>
        <h1 className="mt-3 font-serif text-2xl leading-snug text-navy md:text-4xl">
          Sorry, we couldn&apos;t find that page
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-text-mid">
          The link may be old or mistyped. You can book a consultation with Dr T P Yadav and Dr
          Anavil Yadav, message us on WhatsApp, or pick a condition below.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/appointment"
            className="w-full rounded-sm bg-amber px-8 py-3 text-center text-sm font-bold uppercase tracking-wide text-navy transition-opacity hover:opacity-90 sm:w-auto"
          >
            Book a Consultation →
          </Link>
          <a
            href={whatsappLink("Hello, I came from a broken link on your website and would like some help.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-sm border-2 border-navy px-8 py-3 text-sm font-bold uppercase tracking-wide text-navy transition-colors hover:bg-navy hover:text-cream sm:w-auto"
          >
            <WhatsAppIcon className="h-4 w-4" /> WhatsApp Us
          </a>
        </div>
        <p className="mt-4 text-sm text-text-mid">
          Or call{" "}
          <a href={telLink()} className="font-semibold text-navy underline underline-offset-2">
            {siteConfig.phone.display}
          </a>{" "}
          · <Link href="/" className="font-semibold text-navy underline underline-offset-2">Go to the homepage</Link>
        </p>

        <h2 className="mt-12 font-serif text-xl text-navy md:text-2xl">Popular conditions we treat</h2>
        <ul className="mt-5 grid grid-cols-1 gap-3 text-left sm:grid-cols-2">
          {POPULAR.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="block rounded-lg border border-navy/10 bg-white px-4 py-3 text-[15px] font-semibold text-navy transition hover:border-amber hover:shadow-sm"
              >
                {item.label} →
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm">
          <Link href="/faq" className="font-semibold text-amber-dark hover:text-navy">
            Browse all questions in our FAQ →
          </Link>
        </p>
      </div>
    </section>
  );
}
