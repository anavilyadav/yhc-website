"use client";

import { useEffect } from "react";
import { tagWhatsAppHref } from "@/lib/whatsapp-page-tag";

/**
 * One listener for the whole public site (audit P3-04): just before any
 * WhatsApp link is followed, its pre-filled message gets the current page
 * path appended, so reception knows where the patient came from. Runs in
 * the capture phase so it rewrites the href before the browser navigates;
 * buttons that build their own message (WhatsAppIntakeButton) tag it there.
 */
export default function WhatsAppPageTagger() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const target = e.target as Element | null;
      const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      const tagged = tagWhatsAppHref(anchor.href, window.location.pathname);
      if (tagged) anchor.href = tagged;
    }
    document.addEventListener("click", onClick, true);
    document.addEventListener("auxclick", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("auxclick", onClick, true);
    };
  }, []);
  return null;
}
