"use client";

import { useState } from "react";
import { useConsent } from "@/lib/consent";

/**
 * Owner Q42 (25 Dec 2026, audit SEC-007): Google Maps and youtube.com
 * iframes set Google cookies, so they load only after cookie Accept.
 * Until then a light placeholder shows a button that loads just this one
 * embed for this visitor ("Load map" / "Play video" — their own click is
 * the choice), plus a plain link to open it on Google Maps / YouTube.
 * The server HTML never contains the iframe.
 */

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-[13px] font-semibold underline underline-offset-2"
    >
      {children}
    </a>
  );
}

export function ConsentMap({
  src,
  title,
  openUrl,
}: {
  src: string;
  title: string;
  /** Plain Google Maps link shown in the placeholder. */
  openUrl: string;
}) {
  const consent = useConsent();
  const [loadedHere, setLoadedHere] = useState(false);

  if (consent === "accepted" || loadedHere) {
    return <iframe src={src} title={title} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />;
  }

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2.5 px-5 py-6 text-center text-navy">
      <svg aria-hidden viewBox="0 0 24 24" className="h-8 w-8 text-amber-dark" fill="currentColor">
        <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
      </svg>
      <button
        type="button"
        onClick={() => setLoadedHere(true)}
        className="rounded-sm bg-navy px-4 py-2 text-xs font-bold uppercase tracking-wide text-cream transition-colors hover:bg-navy/85"
      >
        Load map
      </button>
      <p className="max-w-xs text-[12px] leading-snug text-text-mid">
        The map comes from Google Maps, which may set cookies.
      </p>
      <ExternalLink href={openUrl}>Open in Google Maps ↗</ExternalLink>
    </div>
  );
}

export function ConsentYouTube({
  youtubeId,
  title,
  allow,
}: {
  youtubeId: string;
  title: string;
  allow: string;
}) {
  const consent = useConsent();
  const [playHere, setPlayHere] = useState(false);

  if (consent === "accepted" || playHere) {
    return (
      <iframe
        className="h-full w-full"
        src={`https://www.youtube.com/embed/${youtubeId}${playHere ? "?autoplay=1" : ""}`}
        title={title}
        loading="lazy"
        allow={allow}
        allowFullScreen
      />
    );
  }

  return (
    <div
      className="relative flex h-full w-full flex-col items-center justify-center gap-2.5 bg-navy bg-cover bg-center px-5 text-center text-cream"
      style={{ backgroundImage: `url(https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg)` }}
    >
      <span aria-hidden className="absolute inset-0 bg-navy/70" />
      <button
        type="button"
        // No video_play event here: before consent GA isn't loaded anyway.
        onClick={() => setPlayHere(true)}
        aria-label={`Play video: ${title}`}
        className="relative flex items-center gap-2 rounded-full bg-amber px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-navy shadow-lg transition-transform hover:scale-105"
      >
        <span aria-hidden className="ml-0.5 h-0 w-0 border-y-[6px] border-l-[10px] border-y-transparent border-l-navy" />
        Play video
      </button>
      <p className="relative max-w-xs text-[12px] leading-snug text-cream/85">
        The video plays from YouTube, which may set cookies.
      </p>
      <span className="relative text-cream">
        <ExternalLink href={`https://www.youtube.com/watch?v=${youtubeId}`}>Watch on YouTube ↗</ExternalLink>
      </span>
    </div>
  );
}
