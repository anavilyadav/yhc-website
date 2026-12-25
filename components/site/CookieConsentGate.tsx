"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import GoogleAnalytics from "@/components/site/GoogleAnalytics";
import { GA_MEASUREMENT_ID } from "@/lib/analytics";
import {
  OPEN_SETTINGS_EVENT,
  getConsent,
  setConsent,
  useConsent,
  withdrawGoogleAnalytics,
} from "@/lib/consent";

/**
 * Techeve audit (17 Sept 2026): GA4 should ship with a consent notice
 * given the DPDP Act 2023 and the site's health-related content — GA4
 * scripts (and the tracking cookies they set) only load after the visitor
 * actively accepts, not by default (Consent Mode "basic", owner Q79). The
 * choice is remembered in localStorage (lib/consent.ts); a private-
 * browsing/blocked-storage visitor just sees the banner again next visit.
 *
 * Withdrawal (P2 plan §D3): the footer's "Cookie settings" link reopens
 * this banner. Switching from Accept to Decline turns GA off, deletes the
 * _ga cookies and reloads the page so the gtag script is gone.
 *
 * Hidden on /admin — that's Dr Anavil's own internal tool, not a patient
 * visitor, so no consent banner (and, by extension, no GA4) there.
 */
export default function CookieConsentGate() {
  const pathname = usePathname();
  const consent = useConsent(); // null until hydrated
  const [settingsOpen, setSettingsOpen] = useState(false);
  const bannerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function open() {
      setSettingsOpen(true);
    }
    window.addEventListener(OPEN_SETTINGS_EVENT, open);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, open);
  }, []);

  // When reopened from "Cookie settings", move keyboard focus into the banner.
  useEffect(() => {
    if (settingsOpen) bannerRef.current?.querySelector<HTMLButtonElement>("button")?.focus();
  }, [settingsOpen]);

  function decide(value: "accepted" | "declined") {
    const previous = getConsent();
    setConsent(value);
    setSettingsOpen(false);
    if (value === "declined" && previous === "accepted") {
      withdrawGoogleAnalytics(GA_MEASUREMENT_ID);
      window.location.reload();
    }
  }

  const isAdmin = pathname?.startsWith("/admin");
  const showBanner = consent !== null && !isAdmin && (consent === "pending" || settingsOpen);

  return (
    <>
      {consent === "accepted" && <GoogleAnalytics />}

      {/* bottom-10 on mobile = sits just above the 40px Call/WhatsApp/Book
          sticky bar (MobileStickyBar, md:hidden) instead of covering it —
          audit P2-10. Desktop has no sticky bar, so it stays at the edge. */}
      {showBanner && (
        <div
          ref={bannerRef}
          role="region"
          aria-label="Cookie choice"
          className="fixed inset-x-0 bottom-10 z-[60] border-t md:bottom-0 border-amber/30 bg-navy px-5 py-4 text-cream shadow-[0_-4px_16px_rgba(0,0,0,0.25)] print:hidden"
        >
          <div className="mx-auto flex max-w-6xl flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[13px] leading-relaxed text-cream/85">
              We use cookies to understand how visitors use this site and improve your experience. No
              personal health information is ever tracked.{" "}
              <Link href="/privacy-policy" className="underline hover:text-amber-light">
                Read our Privacy Policy
              </Link>
              . You can change this anytime under Cookie settings.
              {consent !== "pending" && (
                <span className="mt-1 block text-cream/70">
                  Your current choice: {consent === "accepted" ? "accepted" : "declined"}.
                </span>
              )}
            </p>
            <div className="flex shrink-0 gap-2.5">
              <button
                type="button"
                onClick={() => decide("declined")}
                className="rounded-sm border border-cream/30 px-4 py-2 text-xs font-bold uppercase tracking-wide text-cream/80 transition-colors hover:border-cream/60 hover:text-cream"
              >
                Decline
              </button>
              <button
                type="button"
                onClick={() => decide("accepted")}
                className="rounded-sm bg-amber px-4 py-2 text-xs font-bold uppercase tracking-wide text-navy transition-colors hover:bg-amber-dark"
              >
                Accept
              </button>
              {consent !== "pending" && (
                <button
                  type="button"
                  onClick={() => setSettingsOpen(false)}
                  aria-label="Close cookie settings"
                  className="rounded-sm px-2 py-2 text-lg leading-none text-cream/70 transition-colors hover:text-cream"
                >
                  ×
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
