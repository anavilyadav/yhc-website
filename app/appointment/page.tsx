import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig, DEFAULT_SHARE_IMAGE } from "@/lib/site-config";
import { WhatsAppIntakeButton } from "@/components/shared/WhatsAppIntakeButton";
import { getAppointmentFaqs, getPricingPlans } from "@/lib/data/appointment";
import { getPageVideos } from "@/lib/data/videos";
import { getGalleryPhotos } from "@/lib/data/gallery-photos";
import { getDoctors } from "@/lib/supabase/queries/doctors";
import { PageVideo } from "@/components/shared/PageVideo";
import { PhotoGallery } from "@/components/shared/PhotoGallery";
import { FreeHealthCheck } from "@/components/shared/FreeHealthCheck";
import { ConsultationOptions } from "@/components/appointment/ConsultationOptions";
import { OnlineProcessSteps } from "@/components/appointment/OnlineProcessSteps";
import { PricingSection } from "@/components/appointment/PricingSection";
import { PreparationChecklist } from "@/components/appointment/PreparationChecklist";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import { JsonLd } from "@/components/shared/JsonLd";
import { MapPinIcon, GlobeIcon, CheckIcon } from "@/components/shared/icons";
import SectionJumpNav from "@/components/disease-page/SectionJumpNav";
import styles from "./appointment.module.css";
import { buildBreadcrumbSchema } from "@/lib/schema";

const jumpNavItems = [
  { id: "choose-consultation", label: "Choose Type" },
  { id: "online-process", label: "Online Process" },
  { id: "fees", label: "Fees" },
  { id: "preparation", label: "Preparation" },
  { id: "faq", label: "FAQ" },
];

// Content is Supabase-backed (pricing, FAQs) — ISR keeps the page static-fast
// while picking up edits the doctor makes in Supabase within 60 seconds.
export const revalidate = 60;

export const metadata: Metadata = {
  title: { absolute: "Book Homeopathy Consultation in Jaipur | Online & In-Clinic" },
  description:
    "Book with Dr T P Yadav & Dr Anavil Yadav at Yadav Homeo Clinic — in-clinic in Jaipur, strictly by appointment, or online across India & abroad. Medicines included.",
  alternates: {
    canonical: "/appointment",
  },
  openGraph: {
    images: [DEFAULT_SHARE_IMAGE],
    title: "Book Homeopathy Consultation in Jaipur | Yadav Homeo Clinic",
    description:
      "In-clinic at Jaipur or online from anywhere in India & abroad. Call +91-8949427254.",
    url: `${siteConfig.url}/appointment`,
  },
};

export default async function AppointmentPage() {
  const [pricingPlans, faqs, doctors, videos, photos] = await Promise.all([
    getPricingPlans(),
    getAppointmentFaqs(),
    getDoctors(),
    getPageVideos("appointment"),
    getGalleryPhotos("appointment"),
  ]);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{ name: "Appointment", path: "/appointment" }])} />
      <JsonLd data={faqSchema} />

      <section className={styles.hero}>
        <div className="container">
          <h1>Your Healing Begins With One Conversation</h1>
          <p className={styles.heroSub}>
            Whether you are sitting in Jaipur or anywhere in the world —
            booking a consultation at Yadav Homeo Clinic is simple. Choose
            the option that suits you best and our team will take care of
            the rest.
          </p>
          <div className={styles.heroButtons}>
            <a href="#choose-consultation" className={`${styles.heroBtn} ${styles.heroBtnPrimary}`}>
              <MapPinIcon className="h-4 w-4" /> Book In-Clinic Appointment — Jaipur
            </a>
            <WhatsAppIntakeButton
              kind="online"
              className={`${styles.heroBtn} ${styles.heroBtnSecondary}`}
            >
              <GlobeIcon className="h-4 w-4" /> Start Online Consultation — Pan India &amp; International
            </WhatsAppIntakeButton>
          </div>
        </div>
      </section>

      <SectionJumpNav items={jumpNavItems} />

      <PageVideo videos={videos} />
      <PhotoGallery photos={photos} />

      <ConsultationOptions />

      <div className="bg-white px-5 pb-12">
        <FreeHealthCheck />
      </div>

      <OnlineProcessSteps />
      <PricingSection plans={pricingPlans} doctors={doctors} />

      <div className="bg-white px-5 pb-12">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-3 rounded-lg border-2 border-green/30 bg-green/5 px-6 py-6 text-center shadow-sm">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-green/15 text-green">
            <CheckIcon className="h-5 w-5" />
          </span>
          <p className="text-sm leading-relaxed text-navy">
            <span className="font-bold">Our honesty commitment:</span> if after a fair trial of
            treatment — typically 6 to 8 months — we are not seeing the response we expected, we
            will tell you clearly and suggest appropriate next steps. We do not keep patients on
            treatment indefinitely without meaningful progress.
          </p>
        </div>
      </div>

      <div className="bg-white px-5 pb-12">
        <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-3 rounded-lg border border-border-amber bg-cream-bg px-6 py-5 text-center shadow-sm sm:flex-row sm:text-left">
          <p className="text-sm text-navy">
            <span className="font-bold">Consulting from outside India?</span> We have separate
            pricing and a shipping process for international patients.
          </p>
          <Link
            href="/international-patients"
            className="whitespace-nowrap rounded-sm border-2 border-navy px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-navy transition-colors hover:bg-navy hover:text-cream"
          >
            International Patients →
          </Link>
        </div>
      </div>

      <div className="bg-white px-5 pb-12">
        <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-3 rounded-lg border border-border-amber bg-cream-bg px-6 py-5 text-center shadow-sm sm:flex-row sm:text-left">
          <p className="text-sm text-navy">
            <span className="font-bold">Already a patient and just need more medicine posted?</span>{" "}
            Pay the courier charge alone — no new consultation needed.
          </p>
          <Link
            href="/medicine-shipping"
            className="whitespace-nowrap rounded-sm border-2 border-navy px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-navy transition-colors hover:bg-navy hover:text-cream"
          >
            Pay for Medicine Shipping →
          </Link>
        </div>
      </div>

      <PreparationChecklist />

      <section className={styles.section} id="faq">
        <div className="container">
          <div className={styles.sectionHeading}>
            <h2>Frequently Asked Questions</h2>
          </div>
          <FaqAccordion items={faqs} />
        </div>
      </section>
    </>
  );
}
