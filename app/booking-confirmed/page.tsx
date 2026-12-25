import type { Metadata } from "next";
import Link from "next/link";
import { PageVideo } from "@/components/shared/PageVideo";
import { PhotoGallery } from "@/components/shared/PhotoGallery";
import { getPageVideos } from "@/lib/data/videos";
import { getGalleryPhotos } from "@/lib/data/gallery-photos";
import { siteConfig, whatsappLink } from "@/lib/site-config";
import { WhatsAppIcon, CheckIcon } from "@/components/shared/icons";

// Deliberately not linked from any nav, footer, or sitemap — reachable
// only via a successful Razorpay redirect. noindex since it's not a
// real content page. Matches the "soft gate" pattern from the sitemap
// master doc's Razorpay section.
export const metadata: Metadata = {
  title: { absolute: `Payment Received — ${siteConfig.name}` },
  robots: { index: false, follow: false },
};

export default async function BookingConfirmedPage({
  searchParams,
}: {
  searchParams: Promise<{ plan?: string }>;
}) {
  const { plan } = await searchParams;
  const [videos, photos] = await Promise.all([
    getPageVideos("booking-confirmed"),
    getGalleryPhotos("booking-confirmed"),
  ]);

  return (
    <>
    <section className="bg-cream px-5 py-16 text-center md:py-24">
      <div className="mx-auto max-w-xl">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green text-white">
          <CheckIcon className="h-8 w-8" />
        </div>
        <h1 className="font-serif text-2xl text-navy md:text-3xl">Payment Received — Thank You</h1>
        {plan && (
          <p className="mt-3 text-base text-text-mid">
            Your payment for <strong className="text-navy">{plan}</strong> is confirmed.
          </p>
        )}

        <div className="mt-8 rounded-xl border border-border-amber bg-white p-6 text-left shadow-sm">
          <h2 className="font-serif text-lg text-navy">What Happens Next</h2>
          <ol className="mt-4 space-y-3 text-[15px] leading-relaxed text-text-mid">
            <li>
              <strong className="text-navy">1. Reception calls you —</strong> to fix your
              consultation slot, within 7 days of payment. You can WhatsApp your reports and
              photographs to{" "}
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-dark hover:text-navy">
                +91-8949427254
              </a>{" "}
              now.
            </li>
            <li>
              <strong className="text-navy">2. Case history —</strong> a doctor from our clinical
              team takes your detailed history (45 minutes to 1 hour).
            </li>
            <li>
              <strong className="text-navy">3. Prescription —</strong> Dr T P Yadav or Dr Anavil
              Yadav reviews your case and prescribes. For online patients, the doctor joins your
              call personally.
            </li>
            <li>
              <strong className="text-navy">4. Medicines —</strong> clinic patients receive them at
              the clinic. Within India, online patients&apos; medicines are couriered and usually
              reach you within 7–10 working days after the consultation. Outside India, you
              receive a prescription.
            </li>
          </ol>
        </div>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={whatsappLink("Hello, I just completed my payment and wanted to share my details.")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-sm bg-amber px-7 py-3 text-sm font-bold uppercase tracking-wide text-navy transition-opacity hover:opacity-90 sm:w-auto"
          >
            <WhatsAppIcon className="h-4 w-4" /> WhatsApp Us Your Details
          </a>
          <Link
            href="/"
            className="w-full rounded-sm border-2 border-navy px-7 py-3 text-center text-sm font-bold uppercase tracking-wide text-navy transition-colors hover:bg-navy hover:text-cream sm:w-auto"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </section>
    <PageVideo videos={videos} />
    <PhotoGallery photos={photos} />
    </>
  );
}
