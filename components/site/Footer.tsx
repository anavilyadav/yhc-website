import Image from "next/image";
import Link from "next/link";
import { siteConfig, whatsappLink } from "@/lib/site-config";
import SocialLinks from "@/components/shared/SocialLinks";
import CookieSettingsButton from "@/components/site/CookieSettingsButton";
import type { SiteSettings, ClinicLocation } from "@/lib/types";

const exploreLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Doctors", href: "/our-doctors" },
  { label: "All Treatments", href: "/#conditions" },
  { label: "Online Consultation", href: "/online-consultation" },
  { label: "Patient Stories", href: "/patient-stories" },
  { label: "FAQ", href: "/faq" },
  { label: "Homeopathy FAQ (50 Q&A)", href: "/homeopathy-faq" },
  { label: "Blog", href: "/blog" },
  { label: "Book Appointment", href: "/appointment" },
  { label: "Medicine Shipping", href: "/medicine-shipping" },
];

const treatmentLinks = [
  { label: "Skin & Vitiligo", href: "/skin-diseases" },
  { label: "Autism & Child Development", href: "/autism" },
  { label: "Kidney & Renal Diseases", href: "/renal-diseases" },
  { label: "Autoimmune Diseases", href: "/autoimmune-diseases" },
  { label: "Nervous System Disorders", href: "/nervous-system-disease" },
];

// PDM report ch.3: cheap, honest internal linking using each page's own
// real focusKeyword (already defined in lib/data/disease-page-content.ts
// for SEO) as the visible link text — never an invented search phrase.
const popularSearches = [
  { label: "Homeopathy for Vitiligo in Jaipur", href: "/skin-diseases" },
  { label: "Homeopathy for Hair Fall in Jaipur", href: "/skin-diseases/hair-fall-treatment-jaipur" },
  { label: "Homeopathy for Autism in Jaipur", href: "/autism" },
  { label: "Homeopathy for Kidney Disease in Jaipur", href: "/renal-diseases" },
  { label: "Homeopathy for PCOD in Jaipur", href: "/womens-health" },
  { label: "Homeopathy for Thyroid in Jaipur", href: "/hormonal-diseases" },
  { label: "Homeopathy for Male Infertility in Jaipur", href: "/mens-health" },
  { label: "Homeopathy for Autoimmune Diseases in Jaipur", href: "/autoimmune-diseases" },
  { label: "Homeopathy for Anxiety in Jaipur", href: "/mental-health" },
  { label: "Homeopathy for Asthma in Jaipur", href: "/respiratory-diseases" },
  { label: "Homeopathy for IBS in Jaipur", href: "/digestive-diseases" },
  { label: "Homeopathy for Piles in Jaipur", href: "/digestive-diseases/piles-fissure-fistula-treatment-jaipur" },
  { label: "Homeopathy for Joint Pain in Jaipur", href: "/joint-bone-diseases" },
  { label: "Homeopathy for Neurological Diseases in Jaipur", href: "/nervous-system-disease" },
  { label: "Homeopathy for Down Syndrome in Jaipur", href: "/genetic-diseases" },
  { label: "Homeopathy for Children in Jaipur", href: "/childrens-health" },
  { label: "Homeopathy Cancer Support in Jaipur", href: "/cancer" },
  { label: "Homeopathy for Heart Disease in Jaipur", href: "/heart-cardiac-support" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Use", href: "/terms-of-use" },
  { label: "Medical Disclaimer", href: "/medical-disclaimer" },
  // Deliberately placed here rather than the Conditions column or main
  // nav — dr-anavil-step11-disease-gap-analysis-new-pages-2026-07-13.docx
  // asks for "quiet placement" for this page: footer link only.
  { label: "Sexual Health (Confidential)", href: "/sexual-health" },
];

export default function Footer({
  settings,
  clinics,
}: {
  settings: SiteSettings;
  clinics: ClinicLocation[];
}) {
  return (
    <footer className="bg-navy px-5 py-12 pb-28 text-cream print:hidden md:pb-12">
      <div className="mx-auto max-w-6xl">
        <div className="mb-3 inline-flex flex-col items-start gap-1">
          <span className="rounded-md bg-cream-bg px-2.5 py-1.5">
            <Image
              src="/logo-full.png"
              alt={siteConfig.name}
              width={109}
              height={96}
              sizes="109px"
              className="h-12 w-auto"
            />
          </span>
          <span className="pl-0.5 text-[10px] tracking-[0.2em] text-amber-light/80 uppercase">
            Jaipur · Since {siteConfig.foundingYear}
          </span>
        </div>
        <p className="mb-8 font-serif text-sm italic text-amber-light">
          Centre for chronic &amp; complex diseases · Est. {siteConfig.foundingYear} · Jaipur, Rajasthan
        </p>
        <SocialLinks settings={settings} className="-mt-4 mb-8" iconClassName="h-[22px] w-[22px]" />

        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div>
            <h3 className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-amber-light">
              Explore
            </h3>
            <ul className="space-y-2">
              {exploreLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-cream/60 hover:text-amber-light">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-amber-light">
              Conditions
            </h3>
            <ul className="space-y-2">
              {treatmentLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-cream/60 hover:text-amber-light">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/#conditions" className="text-sm font-bold text-amber-light">
                  All 16+ Categories →
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-amber-light">
              Locations
            </h3>
            {/*
              Techeve audit (17 Sept 2026): the street address existed only
              in JSON-LD schema, not visible anywhere on the page — NAP
              (name/address/phone) should match the Google Business
              Profile exactly and be readable by visitors, not just
              crawlers. A real <address> element per clinic, matching
              /contact's, closes that gap.
            */}
            <div className="space-y-4 text-sm text-cream/60">
              {clinics.map((clinic) => {
                const locationHref =
                  clinic.slug === "jagatpura" ? "/homeopathy-clinic-jagatpura-jaipur" : "/homeopathy-doctor-jaipur";
                return (
                  <div key={clinic.id}>
                    <Link href={locationHref} className="font-semibold text-cream/80 hover:text-amber-light">
                      {clinic.name}
                    </Link>
                    {clinic.addressLine && (
                      <address className="mt-0.5 text-[13px] not-italic leading-snug text-cream/55">
                        {clinic.addressLine}, {clinic.city}, {clinic.state}
                        {clinic.pinCode ? ` — ${clinic.pinCode}` : ""}
                      </address>
                    )}
                    <a href={`tel:${clinic.phone}`} className="flex min-h-11 items-center text-[13px] hover:text-amber-light">
                      {clinic.phone}
                    </a>
                  </div>
                );
              })}
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center hover:text-amber-light"
              >
                WhatsApp Us
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-amber-light">
              Legal
            </h3>
            <ul className="space-y-2">
              {legalLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-cream/60 hover:text-amber-light">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <hr className="my-8 border-amber/20" />

        <div>
          <h3 className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-amber-light">
            Popular Searches
          </h3>
          <div className="flex flex-wrap gap-x-2 gap-y-2 text-[12px] text-cream/50">
            {popularSearches.map((l, i) => (
              <span key={l.href}>
                <Link href={l.href} className="hover:text-amber-light">
                  {l.label}
                </Link>
                {i < popularSearches.length - 1 && <span className="ml-2 text-cream/25">·</span>}
              </span>
            ))}
          </div>
        </div>

        <hr className="my-8 border-amber/20" />

        <div className="rounded-sm bg-black/20 p-4">
          <p className="text-[12px] leading-relaxed text-cream/70">
            Medical Disclaimer: Information on this website is for educational purposes only.
            Treatment outcomes vary between individuals. Homeopathic treatment at Yadav Homeo
            Clinic is provided by registered homeopathic physicians. Online consultations follow
            the Telemedicine Practice Guidelines for Homoeopathy (2020) and the NCH Code of Ethics
            Regulations, 2022.
          </p>
        </div>

        <hr className="my-8 border-amber/20" />

        <div className="flex flex-col items-start justify-between gap-2 text-xs text-cream/65 sm:flex-row sm:items-center">
          <span>
            © {new Date().getFullYear()} {siteConfig.name}, Jaipur. All rights reserved.
          </span>
          <span>
            Rajasthan · Since {siteConfig.foundingYear} · <CookieSettingsButton />
          </span>
        </div>
      </div>
    </footer>
  );
}
