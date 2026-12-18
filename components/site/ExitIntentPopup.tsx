"use client";

import { useEffect, useRef, useState } from "react";
import { whatsappLink } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";
import { WhatsAppIcon } from "@/components/shared/icons";

const SESSION_KEY = "yhc_exit_intent_shown";

/**
 * GIOS_P5_Patient_Conversion_OS.docx Part 2, Zone 7 "Exit Intent CTA":
 * fires once when the cursor moves toward the browser chrome (desktop) —
 * shown at most once per browser tab session, dismissible, never blocks
 * the page.
 */
export default function ExitIntentPopup() {
  const [visible, setVisible] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Audit P2-11: Escape closes the popup, and focus moves to Close so
  // keyboard and screen-reader users land inside the dialog.
  useEffect(() => {
    if (!visible) return;
    closeRef.current?.focus();
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setVisible(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [visible]);

  useEffect(() => {
    if (sessionStorage.getItem(SESSION_KEY)) return;

    function handleMouseLeave(e: MouseEvent) {
      if (e.clientY > 0) return;
      setVisible(true);
      trackEvent("exit_intent_triggered");
      sessionStorage.setItem(SESSION_KEY, "1");
      document.removeEventListener("mouseleave", handleMouseLeave);
    }

    document.addEventListener("mouseleave", handleMouseLeave);
    return () => document.removeEventListener("mouseleave", handleMouseLeave);
  }, []);

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="exit-intent-title"
      className="fixed inset-0 z-[60] hidden items-center justify-center bg-navy/60 px-5 md:flex"
    >
      <div className="relative max-w-md rounded-sm bg-white p-7 shadow-xl">
        <button
          ref={closeRef}
          type="button"
          onClick={() => setVisible(false)}
          aria-label="Close"
          className="absolute right-3 top-3 text-lg text-text-light hover:text-navy"
        >
          ✕
        </button>
        <h2 id="exit-intent-title" className="font-serif text-xl text-navy">Wait — before you leave.</h2>
        <p className="mt-3 text-sm leading-relaxed text-text-mid">
          If you&apos;re unsure whether homeopathy can help your condition, WhatsApp us your
          condition and we&apos;ll reply honestly — no obligation.
        </p>
        <a
          href={whatsappLink("Hello, I was on your website and have a question about my condition.")}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => {
            trackEvent("exit_intent_converted");
            setVisible(false);
          }}
          className="mt-5 flex items-center justify-center gap-2 rounded-sm bg-amber px-6 py-3 text-center text-sm font-bold uppercase tracking-wide text-navy transition-opacity hover:opacity-90"
        >
          <WhatsAppIcon className="h-4 w-4" /> Ask Us on WhatsApp
        </a>
      </div>
    </div>
  );
}
