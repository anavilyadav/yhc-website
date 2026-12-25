import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import DisclaimerBanner from "@/components/disease-page/DisclaimerBanner";
import RelatedConditions from "@/components/disease-page/RelatedConditions";
import FAQAccordion from "@/components/disease-page/FAQAccordion";
import { PageVideo } from "@/components/shared/PageVideo";
import { PhotoGallery } from "@/components/shared/PhotoGallery";
import RelatedVideosGallery from "@/components/shared/RelatedVideosGallery";
import { buildFAQPageSchema, buildBreadcrumbSchema } from "@/lib/schema";
import { siteConfig, DEFAULT_SHARE_IMAGE } from "@/lib/site-config";
import { getDiseasePage } from "@/lib/data/disease-pages";
import { getPageVideos } from "@/lib/data/videos";
import { getGalleryPhotos } from "@/lib/data/gallery-photos";
import { getRelatedVideos } from "@/lib/data/related-videos";
import { CATEGORY_VIDEO_TAG_CLUSTERS } from "@/lib/data/condition-video-tags";
import {
  getConditionFaqs,
  getConditionFaqSlugs,
  homeopathyFaqDisclaimer,
} from "@/lib/content/homeopathy-faq-content";
import { CONDITION_FAQ_OVERRIDES } from "@/lib/content/condition-faq-overrides";
import { JsonLd } from "@/components/shared/JsonLd";

// UW report ch.5/6: splitting the 50-question mega FAQ page into
// per-condition pages that can each rank for their own searches, instead
// of one page competing with itself across many unrelated keywords.
// Every question here is drawn verbatim from homeopathyFaqCategories —
// nothing new is written for this page.
export const revalidate = 3600;

// MI-049: an unknown slug returns the route-level 404 (the prerendered
// branded not-found page, full HTML) instead of calling notFound() at
// request time, which in this Next.js version sends an empty HTML shell
// and only draws the 404 text after JavaScript runs. The slug list
// comes from code (getConditionFaqSlugs), so nothing changes for real pages.
export const dynamicParams = false;

export async function generateStaticParams() {
  return getConditionFaqSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = await getDiseasePage(slug);
  if (!page) return {};
  const override = CONDITION_FAQ_OVERRIDES[slug];

  // Techeve audit (17 Sept 2026): checked against the longest
  // aboutCondition.name in use ("Hormonal and Endocrine Disorders", 32
  // chars) to keep every generated title under 60 and description
  // between 120-155 regardless of which condition it is.
  const title = override?.pageTitle ?? `${page.aboutCondition.name} FAQ | Yadav Homeo Clinic`;
  const description =
    override?.metaDescription ??
    `Common questions about homeopathic treatment for ${page.aboutCondition.name.toLowerCase()}, answered by Dr Anavil Yadav (BHMS), Yadav Homeo Clinic, Jaipur.`;
  const pageUrl = `${siteConfig.url}/homeopathy-faq/${slug}`;

  return {
    title: { absolute: title },
    description,
    ...(override ? { keywords: [override.focusKeyword, ...override.secondaryKeywords] } : {}),
    alternates: { canonical: pageUrl },
    openGraph: {
      images: [DEFAULT_SHARE_IMAGE],
      title,
      description,
      url: pageUrl,
      siteName: siteConfig.name,
      locale: "en_IN",
      type: "website",
    },
  };
}

export default async function ConditionFaqPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = await getDiseasePage(slug);
  // A hand-written override (e.g. the Skin Diseases FAQ) replaces the
  // questions sliced from the 50-question hub; the hub itself is untouched.
  const override = CONDITION_FAQ_OVERRIDES[slug];
  const faqs = override?.faqs ?? getConditionFaqs(slug);
  if (!page || faqs.length === 0) notFound();
  const name = override?.name ?? page.aboutCondition.name;

  const pageMediaSlug = `homeopathy-faq-${slug}`;
  const [videos, photos, relatedVideos] = await Promise.all([
    getPageVideos(pageMediaSlug),
    getGalleryPhotos(pageMediaSlug),
    getRelatedVideos(CATEGORY_VIDEO_TAG_CLUSTERS[slug] ?? []),
  ]);

  const faqPageSchema = buildFAQPageSchema(faqs);

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{ name: "Homeopathy FAQ", path: "/homeopathy-faq" }, { name: `${name} FAQ`, path: `/homeopathy-faq/${slug}` }])} />
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema) }}
      />

      <section className="bg-navy px-5 py-14 text-center md:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-amber">
            Homeopathy FAQ
          </p>
          <h1 className="font-serif text-2xl leading-snug text-cream md:text-4xl md:leading-tight">
            {override?.h1 ?? `Homeopathy for ${page.aboutCondition.name} — Your Questions Answered`}
          </h1>
          {override?.intro && (
            <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-relaxed text-cream/80 md:text-base">
              {override.intro}
            </p>
          )}
        </div>
      </section>

      <FAQAccordion faqs={faqs} heading={`${name} — Frequently Asked Questions`} />

      {override && override.relatedLinks.length > 0 && (
        <RelatedConditions
          heading="Related Pages"
          items={override.relatedLinks.map((link) => ({ slug: link.href.replace(/^\//, ""), label: link.label }))}
        />
      )}

      <PageVideo videos={videos} />
      <PhotoGallery photos={photos} />
      <RelatedVideosGallery videos={relatedVideos} />

      <div className="bg-cream-bg">
        <DisclaimerBanner
          text={override?.extraDisclaimer ? `${homeopathyFaqDisclaimer} ${override.extraDisclaimer}` : homeopathyFaqDisclaimer}
        />
      </div>

      <section className="bg-white px-5 py-10 text-center">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center">
          <Link
            href={override?.primaryButton.href ?? `/${slug}`}
            className="w-full rounded-sm bg-amber px-7 py-3 text-sm font-bold uppercase tracking-wide text-navy transition-opacity hover:opacity-90 sm:w-auto"
          >
            {override?.primaryButton.label ?? `Full ${page.aboutCondition.name} Treatment Page`} →
          </Link>
          {override?.bookButtonLabel && (
            <Link
              href="/appointment"
              className="w-full rounded-sm border-2 border-amber px-7 py-3 text-sm font-bold uppercase tracking-wide text-navy transition-colors hover:bg-amber sm:w-auto"
            >
              {override.bookButtonLabel} →
            </Link>
          )}
          <Link
            href="/homeopathy-faq"
            className="w-full rounded-sm border-2 border-navy px-7 py-3 text-sm font-bold uppercase tracking-wide text-navy transition-colors hover:bg-navy hover:text-cream sm:w-auto"
          >
            ← All Homeopathy FAQs
          </Link>
        </div>
      </section>
    </>
  );
}
