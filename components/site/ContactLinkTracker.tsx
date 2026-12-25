"use client";

import { useEffect } from "react";
import { isWhatsAppHost, tagWhatsAppHref } from "@/lib/whatsapp-page-tag";
import { getContactEventSeq, trackEvent } from "@/lib/analytics";
import { pageTypeFor } from "@/lib/page-context";
import { siteConfig } from "@/lib/site-config";

type Kind = "whatsapp" | "phone";

const MAIN_DIGITS = siteConfig.phone.e164.replace(/\D/g, "").slice(-10);
const JAGATPURA_DIGITS = "9057070705"; // lib/data/contact.ts, Jagatpura branch

function branchFor(digits: string): string {
  const last10 = digits.slice(-10);
  if (last10 === MAIN_DIGITS) return "main";
  if (last10 === JAGATPURA_DIGITS) return "jagatpura";
  return "other";
}

function classify(a: HTMLAnchorElement): { kind: Kind; branch: string } | null {
  const raw = a.getAttribute("href") ?? "";
  if (raw.startsWith("tel:")) return { kind: "phone", branch: branchFor(raw.replace(/\D/g, "")) };
  let url: URL;
  try {
    url = new URL(a.href);
  } catch {
    return null;
  }
  if (!isWhatsAppHost(url.hostname)) return null;
  const digits = (url.hostname === "wa.me" ? url.pathname : url.searchParams.get("phone") ?? "").replace(/\D/g, "");
  return { kind: "whatsapp", branch: branchFor(digits) };
}

/**
 * One listener for the whole public site (P2 plan §D2; replaces
 * WhatsAppPageTagger, audit P3-04):
 *
 * 1. Just before a WhatsApp link is followed, its pre-filled message gets
 *    the page path and Ref code appended (lib/whatsapp-page-tag.ts). Runs
 *    in the capture phase so the href is rewritten before the browser
 *    navigates. WhatsAppIntakeButton builds its own message and tags it.
 * 2. Every wa.me / api.whatsapp.com / tel: click sends whatsapp_click /
 *    phone_click to GA4 (only once the visitor has accepted cookies —
 *    trackEvent no-ops otherwise). Links whose component already fires its
 *    own event in onClick (Header, sticky bar, floating button, disease
 *    hero/final CTA) are detected and skipped, so nothing is counted twice
 *    and those events keep their existing parameters.
 *
 * Optional markup: data-entry-point / data-cta-position on the link or any
 * ancestor; otherwise entry_point falls back to header / footer / in_page.
 */
export default function ContactLinkTracker() {
  useEffect(() => {
    let pending: { anchor: HTMLAnchorElement; kind: Kind; branch: string; seq: number } | null = null;

    function flush() {
      if (!pending) return;
      const p = pending;
      pending = null;
      // A component's own onClick already sent the event for this click.
      if (getContactEventSeq() !== p.seq) return;
      const host = p.anchor.closest<HTMLElement>("[data-entry-point]");
      const inHeader = !!p.anchor.closest("header");
      const inFooter = !!p.anchor.closest("footer");
      trackEvent(p.kind === "whatsapp" ? "whatsapp_click" : "phone_click", {
        entry_point: host?.dataset.entryPoint ?? (inHeader ? "header" : inFooter ? "footer" : "in_page"),
        cta_position:
          p.anchor.closest<HTMLElement>("[data-cta-position]")?.dataset.ctaPosition ??
          (inHeader || inFooter ? "chrome" : "unknown"),
        page_type: pageTypeFor(window.location.pathname),
        branch: p.branch,
      });
    }

    function onCapture(e: MouseEvent) {
      // auxclick: only the middle button opens a link.
      if (e.type === "auxclick" && e.button !== 1) return;
      const anchor = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      const info = classify(anchor);
      if (!info) return;

      if (info.kind === "whatsapp") {
        const tagged = tagWhatsAppHref(anchor.href, window.location.pathname, window.location.search);
        if (tagged) anchor.href = tagged;
      }
      // Right-click / long-press: tag the link (for "copy link" / "open in
      // new tab") but it isn't a click on WhatsApp, so don't track it.
      if (e.type === "contextmenu") return;

      flush();
      pending = { anchor, ...info, seq: getContactEventSeq() };
      // Normally settled by onBubbleEnd below, after React's onClick ran;
      // the timeout covers a handler that stopped propagation.
      window.setTimeout(flush, 0);
    }

    // Window bubble phase runs after React's own (document-level) handlers.
    function onBubbleEnd() {
      flush();
    }

    document.addEventListener("click", onCapture, true);
    document.addEventListener("auxclick", onCapture, true);
    document.addEventListener("contextmenu", onCapture, true);
    window.addEventListener("click", onBubbleEnd);
    window.addEventListener("auxclick", onBubbleEnd);
    return () => {
      document.removeEventListener("click", onCapture, true);
      document.removeEventListener("auxclick", onCapture, true);
      document.removeEventListener("contextmenu", onCapture, true);
      window.removeEventListener("click", onBubbleEnd);
      window.removeEventListener("auxclick", onBubbleEnd);
    };
  }, []);
  return null;
}
