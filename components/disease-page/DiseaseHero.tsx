"use client";

import Image from "next/image";
import Link from "next/link";
import { siteConfig, whatsappLink } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";
import type { Doctor } from "@/lib/supabase/queries/doctors";
import type { DiseasePageHero } from "@/lib/types";
import VideoEmbed from "@/components/shared/VideoEmbed";
import { CheckIcon } from "@/components/shared/icons";
import { DoctorPhotoFallback } from "@/components/shared/DoctorPhotoFallback";

export default function DiseaseHero({
  hero,
  conditionName,
  doctor = null,
  breadcrumbParent = { label: "Conditions We Treat", href: "/#conditions" },
  ctaLabel = "Book Your Consultation",
  whatsappMessage,
}: {
  hero: DiseasePageHero;
  conditionName: string;
  doctor?: Doctor | null;
  breadcrumbParent?: { label: string; href: string };
  /** Optional per-page button label; defaults to the shared "Book Your Consultation". */
  ctaLabel?: string;
  /** Optional per-page WhatsApp pre-fill; defaults to the condition-name message. */
  whatsappMessage?: string;
}) {
  const waMessage = whatsappMessage ?? `Hello, I would like to book a consultation for ${conditionName}.`;
  const doctorName = doctor?.full_name ?? siteConfig.doctors.physician.name;
  const doctorPhoto = doctor?.photo_url ?? null;

  return (
    <section className="bg-cream px-5 py-14 md:py-20">
      <div className="mx-auto max-w-4xl text-center">
        <nav
          aria-label="Breadcrumb"
          className="-mt-3.5 mb-1.5 flex flex-wrap items-center justify-center text-xs text-text-mid"
        >
          <Link href="/" className="inline-flex min-h-11 items-center hover:text-amber-dark">
            Home
          </Link>
          <span className="mx-1.5">/</span>
          <Link href={breadcrumbParent.href} className="inline-flex min-h-11 items-center hover:text-amber-dark">
            {breadcrumbParent.label}
          </Link>
          <span className="mx-1.5">/</span>
          <span className="text-navy">{conditionName}</span>
        </nav>

        {/*
          Doctor thumbnail above the fold — GIOS_P5 Zone 1 spec ("small
          circular photo of Dr. Anavil with name and qualification").
          Shows a visible camera icon (never a stock photo, never initials
          text) until a real photo exists in Supabase — per Dr Anavil's
          instruction (2026-09-12), empty media slots must be visibly
          marked, not hidden. The "Read Reviews on Google" link goes to
          the real, verifiable GBP profile rather than a fabricated star
          rating — there is no live-embedded review count on this site yet
          (that needs an Elfsight-style widget connected to the GBP
          account, not done), so a real number should never be invented
          here.
        */}
        <div className="mb-5 flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-3">
          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-navy/10">
            {doctorPhoto ? (
              <Image src={doctorPhoto} alt={doctorName} fill sizes="44px" className="object-cover" />
            ) : (
              <DoctorPhotoFallback name={doctorName} size="sm" />
            )}
          </div>
          <p className="text-sm font-semibold text-navy">
            {doctorName} <span className="font-normal text-text-mid">· BHMS</span>
          </p>
          {siteConfig.social.googleBusinessProfile && (
            <>
              <span className="hidden text-text-light sm:inline">·</span>
              <a
                href={siteConfig.social.googleBusinessProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="-my-3 py-3 text-sm font-semibold text-amber-dark underline underline-offset-2 hover:text-navy"
              >
                Read Patient Reviews on Google
              </a>
            </>
          )}
        </div>

        <h1 className="font-serif text-2xl leading-snug text-navy md:text-4xl md:leading-tight">
          {hero.headline}
        </h1>

        <VideoEmbed
          youtubeId={hero.youtubeId}
          title={`Hero intro video for ${conditionName} — a short (1-2 min) welcome from Dr Anavil introducing this page's topic, why patients come to Yadav Homeo Clinic for it, and what to expect.`}
        />

        <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-relaxed text-text-mid md:text-base">
          {hero.subheadline}
        </p>

        {hero.trustLine && (
          <p className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-sm font-medium text-text-mid">
            {hero.trustLine.split("|").map((item) => (
              <span key={item} className="inline-flex items-center gap-1.5">
                <CheckIcon className="h-3.5 w-3.5 shrink-0 text-green" /> {item.trim()}
              </span>
            ))}
          </p>
        )}

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row print:hidden">
          <Link
            href="/appointment"
            onClick={() => trackEvent("book_click", { entry_point: "disease_hero", condition: conditionName })}
            className="w-full rounded-sm bg-amber px-8 py-3 text-sm font-bold uppercase tracking-wide text-navy transition-opacity hover:opacity-90 sm:w-auto"
          >
            {ctaLabel} →
          </Link>
          <a
            href={whatsappLink(waMessage)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("whatsapp_click", { entry_point: "disease_hero", condition: conditionName })}
            className="w-full rounded-sm border-2 border-navy px-8 py-3 text-center text-sm font-bold uppercase tracking-wide text-navy transition-colors hover:bg-navy hover:text-cream sm:w-auto"
          >
            WhatsApp Us
          </a>
        </div>
        <p className="mt-4 text-xs text-text-light print:hidden">
          Not in Jaipur?{" "}
          <Link
            href="/online-consultation"
            className="-my-3.5 inline-block py-3.5 font-semibold text-amber-dark hover:text-navy"
          >
            Start an online consultation →
          </Link>
        </p>
      </div>
    </section>
  );
}
