"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { analyticsReady, trackEvent } from "@/lib/analytics";
import { useConsent } from "@/lib/consent";
import { pageTypeFor } from "@/lib/page-context";

/**
 * Owner Q86 (25 Dec 2026): GA4 "scroll_75" once per page view, when the
 * visitor has scrolled to 75% of the page. Listens only after cookie
 * Accept (Q79, Consent Mode basic). GA4's own Enhanced Measurement
 * already reports 90% as "scroll". Pages that fit on one screen never
 * fire it. Parameter: page_type only (no title or condition name).
 */
export default function ScrollDepthTracker() {
  const pathname = usePathname();
  const consent = useConsent();

  useEffect(() => {
    if (consent !== "accepted") return;
    let fired = false;
    let frame = 0;

    function check() {
      frame = 0;
      if (fired || !analyticsReady()) return;
      const doc = document.documentElement;
      if (doc.scrollHeight <= window.innerHeight) return;
      if ((window.scrollY + window.innerHeight) / doc.scrollHeight < 0.75) return;
      fired = true;
      trackEvent("scroll_75", { page_type: pageTypeFor(pathname) });
      window.removeEventListener("scroll", onScroll);
    }

    function onScroll() {
      if (!frame) frame = window.requestAnimationFrame(check);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [consent, pathname]);

  return null;
}
