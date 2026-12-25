import { getReviewDate } from "@/lib/page-reviews";
import type { Metadata } from "next";
import Link from "next/link";
import DisclaimerBanner from "@/components/disease-page/DisclaimerBanner";
import { AuthorBox } from "@/components/blog/AuthorBox";
import { FaqSearch } from "@/components/faq/FaqSearch";
import { PageVideo } from "@/components/shared/PageVideo";
import { PhotoGallery } from "@/components/shared/PhotoGallery";
import { getDoctorBySlug } from "@/lib/supabase/queries/doctors";
import { getPageVideos } from "@/lib/data/videos";
import { getGalleryPhotos } from "@/lib/data/gallery-photos";
import { buildFAQPageSchema, buildBreadcrumbSchema } from "@/lib/schema";
import { siteConfig, whatsappLink, DEFAULT_SHARE_IMAGE } from "@/lib/site-config";
import { WhatsAppIcon } from "@/components/shared/icons";
import {
  homeopathyFaqSeo,
  homeopathyFaqHero,
  homeopathyFaqCategories,
  homeopathyFaqDisclaimer,
  homeopathyFaqFinalCta,
  getConditionFaqSlugs,
} from "@/lib/content/homeopathy-faq-content";
import { CONDITION_FAQ_OVERRIDES } from "@/lib/content/condition-faq-overrides";
import { getDiseasePage } from "@/lib/data/disease-pages";
import { JsonLd } from "@/components/shared/JsonLd";

export const metadata: Metadata = {
  title: { absolute: homeopathyFaqSeo.pageTitle },
  description: homeopathyFaqSeo.metaDescription,
  keywords: [homeopathyFaqSeo.focusKeyword, ...homeopathyFaqSeo.secondaryKeywords],
  alternates: { canonical: `${siteConfig.url}/homeopathy-faq` },
  openGraph: {
    images: [DEFAULT_SHARE_IMAGE],
    title: homeopathyFaqSeo.pageTitle,
    description: homeopathyFaqSeo.metaDescription,
    url: `${siteConfig.url}/homeopathy-faq`,
    siteName: siteConfig.name,
    locale: "en_IN",
    type: "website",
  },
};

export default async function HomeopathyFaqPage() {
  const conditionSlugs = getConditionFaqSlugs();
  const [doctor, videos, conditionPages, photos] = await Promise.all([
    getDoctorBySlug(siteConfig.doctors.physician.slug),
    getPageVideos("homeopathy-faq"),
    Promise.all(conditionSlugs.map((slug) => getDiseasePage(slug))),
    getGalleryPhotos("homeopathy-faq"),
  ]);
  const conditionLinks = conditionSlugs
    .map((slug, i) => ({ slug, name: CONDITION_FAQ_OVERRIDES[slug]?.name ?? conditionPages[i]?.aboutCondition.name }))
    .filter((c): c is { slug: string; name: string } => Boolean(c.name));
  const allQuestions = homeopathyFaqCategories.flatMap((cat) => cat.questions);
  const faqPageSchema = buildFAQPageSchema(allQuestions);
  const lastReviewed = getReviewDate("/homeopathy-faq");

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{ name: "Homeopathy FAQ", path: "/homeopathy-faq" }])} />
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema) }}
      />

      <section className="bg-navy px-5 py-14 text-center md:py-20">
        <div className="mx-auto max-w-3xl">
          <h1 className="font-serif text-2xl leading-snug text-cream md:text-4xl md:leading-tight">
            {homeopathyFaqHero.headline}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-relaxed text-cream/80 md:text-base">
            {homeopathyFaqHero.subheadline}
          </p>
        </div>
      </section>

      <div className="bg-white px-5 pt-10">
        <div className="mx-auto max-w-3xl">
          <AuthorBox
            doctor={doctor}
            lastReviewed={lastReviewed}
            reviewedBy={`${siteConfig.doctors.founder.name}, BHMS, MD (Hom) — Founder, 35+ years of clinical practice.`}
          />
          <p className="mt-4 text-[12px] leading-relaxed text-text-light">
            Looking for our quick-answer FAQ instead? Visit the{" "}
            <Link href="/faq" className="font-semibold text-amber-dark hover:text-navy">
              main FAQ page →
            </Link>
          </p>
        </div>
      </div>

      <PageVideo videos={videos} />
      <PhotoGallery photos={photos} />

      {conditionLinks.length > 0 && (
        <section className="bg-cream px-5 py-10">
          <div className="mx-auto max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-wide text-amber-dark">
              Browse FAQs by Condition
            </p>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {conditionLinks.map((c) => (
                <Link
                  key={c.slug}
                  href={`/homeopathy-faq/${c.slug}`}
                  className="rounded-full border border-border-amber bg-white px-4 py-1.5 text-sm font-medium text-navy transition-colors hover:border-amber hover:text-amber-dark"
                >
                  {c.name} →
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-white px-5 py-14">
        <div className="mx-auto max-w-3xl">
          <FaqSearch categories={homeopathyFaqCategories} />
        </div>
      </section>

      <div className="bg-cream-bg">
        <DisclaimerBanner text={homeopathyFaqDisclaimer} />
      </div>

      <section className="bg-navy px-5 py-14 md:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-serif text-xl leading-snug text-cream md:text-3xl">
            {homeopathyFaqFinalCta}
          </h2>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={whatsappLink("Hello, I have a question about homeopathy that wasn't answered on your FAQ page.")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-sm bg-amber px-7 py-3 text-sm font-bold uppercase tracking-wide text-navy transition-opacity hover:opacity-90 sm:w-auto"
            >
              <WhatsAppIcon className="h-4 w-4" /> WhatsApp Us Directly
            </a>
            <Link
              href="/appointment"
              className="w-full rounded-sm border-2 border-amber-light px-7 py-3 text-center text-sm font-bold uppercase tracking-wide text-amber-light transition-colors hover:bg-amber-light hover:text-navy sm:w-auto"
            >
              Book Consultation →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
