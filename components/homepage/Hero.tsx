import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import VideoEmbed from "@/components/shared/VideoEmbed";

// Website audit P0-15 (2026-12-18): the hero used to end with a trust-point
// strip (35+ years, 1 lakh+, 5,000+, 2 clinics) that repeated the StatsBar
// cards directly below it. The strip is gone; the cards stay, and the
// hero now shows the real Google rating instead (P3-05).

export default function Hero() {
  return (
    <section className="bg-cream px-5 py-10 md:py-24">
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="hero-text font-serif text-2xl leading-snug text-navy sm:text-3xl md:text-5xl md:leading-tight">
          We Take On the Cases Others Turn Away — Chronic, Complex, Long-Standing Illness Since
          1991
        </h1>

        <VideoEmbed
          youtubeId={siteConfig.videos.homepageIntro ?? undefined}
          title="Homepage welcome video — a short (1-2 min) intro from Dr Anavil or Dr T P Yadav: who the clinic is for, what makes classical homeopathy different, and an invitation to book a consultation."
        />

        <p className="clinic-intro mx-auto mt-4 max-w-2xl text-base leading-relaxed text-text-mid md:mt-6 md:text-lg">
          Yadav Homeo Clinic has practised classical homeopathy in Jaipur since 1991 — founded by
          Dr T P Yadav, and led today by Dr T P Yadav and Dr Anavil Yadav. We specialise in chronic, genetic, autoimmune, and rare diseases — the
          conditions that mainstream medicine often calls &lsquo;incurable&rsquo;.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/appointment"
            className="w-full rounded-sm bg-amber px-8 py-3 text-center text-sm font-bold uppercase tracking-wide text-navy transition-opacity hover:opacity-90 sm:w-auto"
          >
            Book Your Consultation →
          </Link>
          <Link
            href="/about"
            className="w-full rounded-sm border-2 border-navy px-8 py-3 text-center text-sm font-bold uppercase tracking-wide text-navy transition-colors hover:bg-navy hover:text-cream sm:w-auto"
          >
            Learn About Our Treatments
          </Link>
        </div>

        <p className="mt-4 text-sm font-semibold text-amber-dark">
          Your case is taken in detail by our clinical team and personally reviewed by Dr T P
          Yadav or Dr Anavil Yadav, who give every prescription — a family practice, not a chain.
        </p>

        {siteConfig.social.googleBusinessProfile && (
          <p className="mt-6 text-sm font-medium text-text-mid">
            <a
              href={siteConfig.social.googleBusinessProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 underline-offset-2 hover:text-navy hover:underline"
            >
              <span className="text-amber-dark" aria-hidden>★</span>
              <span>
                <strong className="text-navy">{siteConfig.googleRating.value}</strong> on Google ·{" "}
                {siteConfig.googleRating.count} patient reviews
              </span>
            </a>
          </p>
        )}
      </div>
    </section>
  );
}
