import type { Metadata } from "next";
import Link from "next/link";
import { getClinicLocations } from "@/lib/data/contact";
import { ClinicLocationCard } from "@/components/contact/ClinicLocationCard";
import { LocationHeroActions } from "@/components/contact/LocationHeroActions";
import { PageVideo } from "@/components/shared/PageVideo";
import { PhotoGallery } from "@/components/shared/PhotoGallery";
import { getPageVideos } from "@/lib/data/videos";
import { getGalleryPhotos } from "@/lib/data/gallery-photos";
import { siteConfig, whatsappLinkTo, DEFAULT_SHARE_IMAGE } from "@/lib/site-config";
import { buildJagatpuraClinicSchema, buildBreadcrumbSchema } from "@/lib/schema";
import {
  jagatpuraLocationSeo,
  jagatpuraHero,
  whyChooseUsJaipur,
  conditionsTreatedLinks,
} from "@/lib/content/location-content";
import { CheckIcon, PhoneIcon } from "@/components/shared/icons";
import { JsonLd } from "@/components/shared/JsonLd";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: { absolute: jagatpuraLocationSeo.pageTitle },
  description: jagatpuraLocationSeo.metaDescription,
  keywords: [jagatpuraLocationSeo.focusKeyword, ...jagatpuraLocationSeo.secondaryKeywords],
  alternates: { canonical: `${siteConfig.url}/homeopathy-clinic-jagatpura-jaipur` },
  openGraph: {
    images: [DEFAULT_SHARE_IMAGE],
    title: jagatpuraLocationSeo.pageTitle,
    description: jagatpuraLocationSeo.metaDescription,
    url: `${siteConfig.url}/homeopathy-clinic-jagatpura-jaipur`,
    siteName: siteConfig.name,
    locale: "en_IN",
    type: "website",
  },
};

export default async function JagatpuraLocationPage() {
  const [clinics, videos, photos] = await Promise.all([
    getClinicLocations(),
    getPageVideos("homeopathy-clinic-jagatpura-jaipur"),
    getGalleryPhotos("homeopathy-clinic-jagatpura-jaipur"),
  ]);
  const jagatpuraClinic = clinics.find((c) => c.slug === "jagatpura");
  const jagatpuraSchema = buildJagatpuraClinicSchema();

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{ name: "Jagatpura Clinic", path: "/homeopathy-clinic-jagatpura-jaipur" }])} />
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jagatpuraSchema) }}
      />

      <section className="bg-navy px-5 py-14 text-center md:py-20">
        <div className="mx-auto max-w-3xl">
          <h1 className="font-serif text-2xl leading-snug text-cream md:text-4xl md:leading-tight">
            {jagatpuraHero.headline}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-relaxed text-cream/80 md:text-base">
            {jagatpuraHero.intro}
          </p>
          <LocationHeroActions
            clinic={jagatpuraClinic}
            whatsappMessage="Hello, I would like to book a consultation at the Jagatpura branch."
          />
        </div>
      </section>

      {jagatpuraClinic && (
        <section className="bg-cream-bg px-5 py-14">
          <div className="mx-auto max-w-md">
            <h2 className="mb-5 text-center font-serif text-xl text-navy md:text-2xl">Visit Us in Jagatpura</h2>
            <ClinicLocationCard clinic={jagatpuraClinic} />
          </div>
        </section>
      )}

      <PageVideo videos={videos} />
      <PhotoGallery photos={photos} />

      {/*
        Same clinic-wide facts already approved for the Jaipur (Main
        Branch) location page — both doctors and every condition are
        treated identically at both branches, so this isn't new or
        branch-specific content, just extending what was previously only
        shown on the Main Branch page to this one too.
      */}
      <section className="bg-white px-5 py-14">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-xl text-navy md:text-2xl">
            Why Choose Yadav Homeo Clinic — Jagatpura Branch
          </h2>
          <ul className="mt-6 space-y-3">
            {whyChooseUsJaipur.map((item) => (
              <li key={item} className="flex gap-2.5 text-[15px] leading-relaxed text-text-mid">
                <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-green" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-cream-bg px-5 py-14">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-xl text-navy md:text-2xl">Conditions Treated</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {conditionsTreatedLinks.map((c) => (
              <Link
                key={c.label}
                href={c.href}
                className="rounded-full border border-border-amber bg-white px-4 py-2 text-sm text-navy hover:border-amber hover:text-amber-dark"
              >
                {c.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy px-5 py-14 md:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={whatsappLinkTo(
                jagatpuraClinic?.whatsapp ?? siteConfig.phone.whatsappNumber,
                "Hello, I would like to book a consultation at the Jagatpura branch."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full rounded-sm bg-amber px-8 py-3 text-sm font-bold uppercase tracking-wide text-navy transition-opacity hover:opacity-90 sm:w-auto"
            >
              Book at Jagatpura Branch →
            </a>
            <a
              href={`tel:${jagatpuraClinic?.phone ?? siteConfig.phone.display}`}
              className="flex w-full items-center justify-center gap-2 rounded-sm border-2 border-amber-light px-8 py-3 text-center text-sm font-bold uppercase tracking-wide text-amber-light transition-colors hover:bg-amber-light hover:text-navy sm:w-auto"
            >
              <PhoneIcon className="h-4 w-4" /> Call Us: {jagatpuraClinic?.phone ?? siteConfig.phone.display}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
