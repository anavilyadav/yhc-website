import { getReviewDate } from "@/lib/page-reviews";
import type { Metadata } from "next";
import Link from "next/link";
import DiseaseHero from "@/components/disease-page/DiseaseHero";
import SectionJumpNav from "@/components/disease-page/SectionJumpNav";
import ContentSections from "@/components/disease-page/ContentSections";
import PatientStoryCard from "@/components/disease-page/PatientStoryCard";
import FAQAccordion from "@/components/disease-page/FAQAccordion";
import DisclaimerBanner from "@/components/disease-page/DisclaimerBanner";
import DiseasePageFinalCTA from "@/components/disease-page/DiseasePageFinalCTA";
import { AuthorBox } from "@/components/blog/AuthorBox";
import RelatedVideosGallery from "@/components/shared/RelatedVideosGallery";
import { PhotoGallery } from "@/components/shared/PhotoGallery";
import { PSORIASIS_PAGE } from "@/lib/content/psoriasis-content";
import { buildMedicalWebPageSchema, buildFAQPageSchema } from "@/lib/schema";
import { siteConfig, DEFAULT_SHARE_IMAGE } from "@/lib/site-config";
import { getDoctorBySlug } from "@/lib/supabase/queries/doctors";
import { getRelatedVideos } from "@/lib/data/related-videos";
import { SUB_PAGE_VIDEO_TAG } from "@/lib/data/condition-video-tags";
import { getGalleryPhotos } from "@/lib/data/gallery-photos";
import { slugify, autoShortenHeading } from "@/lib/utils";

const page = PSORIASIS_PAGE;

export const metadata: Metadata = {
  title: { absolute: page.pageTitle },
  description: page.metaDescription,
  keywords: [page.focusKeyword, ...page.secondaryKeywords],
  alternates: { canonical: `${siteConfig.url}/${page.parentSlug}/${page.slug}` },
  openGraph: {
    images: [DEFAULT_SHARE_IMAGE],
    title: page.pageTitle,
    description: page.metaDescription,
    url: `${siteConfig.url}/${page.parentSlug}/${page.slug}`,
    siteName: siteConfig.name,
    locale: "en_IN",
    type: "website",
  },
};

export default async function PsoriasisPage() {
  const [doctor, relatedVideos, photos] = await Promise.all([
    getDoctorBySlug(siteConfig.doctors.physician.slug),
    getRelatedVideos([SUB_PAGE_VIDEO_TAG[page.slug]]),
    getGalleryPhotos(page.slug),
  ]);
  const medicalWebPageSchema = buildMedicalWebPageSchema({
    slug: `${page.parentSlug}/${page.slug}`,
    pageTitle: page.pageTitle,
    metaDescription: page.metaDescription,
    aboutCondition: page.aboutCondition,
    breadcrumbParent: { label: page.parentLabel, href: `/${page.parentSlug}` },
  });
  const faqPageSchema = buildFAQPageSchema(page.faqs);
  const jumpNavItems = [
    ...page.sections.map((s) => ({ id: slugify(s.heading), label: s.navLabel ?? autoShortenHeading(s.heading) })),
    ...(page.patientStory ? [{ id: "patient-story", label: "Patient Story" }] : []),
    { id: "faq", label: "FAQ" },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(medicalWebPageSchema) }}
      />
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema) }}
      />

      <DiseaseHero
        hero={page.hero}
        conditionName={page.aboutCondition.name}
        doctor={doctor}
        breadcrumbParent={{ label: page.parentLabel, href: `/${page.parentSlug}` }}
      />

      <SectionJumpNav items={jumpNavItems} />

      <div className="mx-auto max-w-4xl px-5 pt-8">
        <AuthorBox
          doctor={doctor}
          lastReviewed={getReviewDate("/skin-diseases/psoriasis-treatment-jaipur")}
          reviewedBy={`${siteConfig.doctors.founder.name}, BHMS, MD (Hom) — Founder, 35+ years of clinical practice.`}
        />
      </div>

      <ContentSections sections={page.sections} />

      <div className="mx-auto max-w-4xl space-y-1.5 px-5 pb-2">
        <p className="text-[13px] text-text-mid">
          Looking for other chronic skin conditions we treat — vitiligo, eczema, urticaria?{" "}
          <Link href={`/${page.parentSlug}`} className="font-semibold text-amber-dark hover:text-navy">
            Visit our Skin Diseases page →
          </Link>
        </p>
        <p className="text-[13px] text-text-mid">
          Questions about other skin problems?{" "}
          <Link href="/homeopathy-faq/skin-diseases" className="font-semibold text-amber-dark hover:text-navy">
            Read our Skin Diseases FAQ →
          </Link>
        </p>
      </div>

      {page.patientStory && <PatientStoryCard story={page.patientStory} />}
      <FAQAccordion faqs={page.faqs} />
      <RelatedVideosGallery videos={relatedVideos} />
      <PhotoGallery photos={photos} />
      <DisclaimerBanner text={page.disclaimer} />
      <DiseasePageFinalCTA finalCta={page.finalCta} conditionName={page.aboutCondition.name} />
    </>
  );
}
