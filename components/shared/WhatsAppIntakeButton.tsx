"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { whatsappLink } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";
import { trackLead } from "@/lib/conversion-events";
import { withPageTag } from "@/lib/whatsapp-page-tag";
import { WhatsAppIcon } from "@/components/shared/icons";

type Kind = "health-check" | "online" | "international";

const COPY: Record<Kind, { title: string; intro: string; locationLabel: string; opener: string }> = {
  "health-check": {
    title: "Free 5-Minute Health Check",
    intro: "Tell us a little about your case. Your message will open in WhatsApp already filled in.",
    locationLabel: "City",
    opener: "Hello, I'd like a free 5-minute health check before deciding.",
  },
  online: {
    title: "Start Your Online Consultation",
    intro: "Tell us a little about your case. Your message will open in WhatsApp already filled in.",
    locationLabel: "City / Country",
    opener: "Hello, I am interested in an online consultation at Yadav Homeo Clinic.",
  },
  international: {
    title: "Book on WhatsApp",
    intro: "Tell us a little about your case. Your message will open in WhatsApp already filled in.",
    locationLabel: "Country",
    opener: "Hello, I'm an international patient interested in a consultation.",
  },
};

/**
 * Replaces the old pre-filled WhatsApp links that arrived with literal
 * "[Condition]" / "[City]" / "[Name]" placeholders the patient had to edit
 * by hand — many didn't, so the clinic received half-empty messages. This
 * collects those three details first, then opens WhatsApp with a complete
 * message. "Skip" still lets someone who just wants to chat open WhatsApp
 * directly, so the form never blocks contact.
 *
 * The details are also saved as a lead (Supabase + Google Sheet, via
 * /api/leads) before WhatsApp opens, so a patient who never presses send
 * in WhatsApp isn't lost — that save is fire-and-forget and never delays
 * or blocks opening WhatsApp. Analytics only ever gets the entry point,
 * never what the patient typed. Skip opens WhatsApp without saving.
 */
export function WhatsAppIntakeButton({
  kind,
  className,
  children,
  planLabel,
}: {
  kind: Kind;
  className?: string;
  children: ReactNode;
  /** Optional plan context (international plans), e.g. `"Annual Plan" ($199)`. */
  planLabel?: string;
}) {
  const copy = COPY[kind];
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [problem, setProblem] = useState("");
  const [location, setLocation] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  function openWhatsApp(message: string) {
    trackEvent("whatsapp_click", { entry_point: `intake_${kind}` });
    window.open(whatsappLink(withPageTag(message, window.location.pathname, window.location.search)), "_blank", "noopener,noreferrer");
    setOpen(false);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const opener = planLabel
      ? `Hello, I'm an international patient interested in the ${planLabel} plan.`
      : copy.opener;
    // Fire-and-forget: keepalive lets the request finish even as the tab
    // moves to WhatsApp, and window.open below must stay synchronous in
    // this click handler or popup blockers swallow it.
    fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({
        name: name.trim(),
        phone: phone.trim(),
        problem: problem.trim(),
        location: location.trim(),
        kind,
        planLabel,
        pagePath: window.location.pathname,
        consent,
        website: honeypot,
      }),
    })
      .then((res) => {
        // generate_lead only once the server has saved it (201); the API
        // also answers 201 to a filled honeypot, so skip those.
        if (res.status === 201 && !honeypot) {
          trackLead(kind === "health-check" ? "intake_health_check" : `intake_${kind}`);
        }
      })
      .catch(() => {});
    openWhatsApp(
      `${opener}\n\nName: ${name.trim()}\nProblem: ${problem.trim()}\n${copy.locationLabel}: ${location.trim()}`
    );
  }

  const inputClass =
    "mt-1 w-full rounded-sm border border-navy/20 bg-white px-3 py-2.5 text-[15px] text-navy focus:border-amber focus:outline-none focus:ring-2 focus:ring-amber/30";

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        {children}
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={`intake-title-${kind}`}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-navy/60 px-5 py-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div className="relative max-h-full w-full max-w-md overflow-y-auto rounded-sm bg-white p-6 shadow-xl sm:p-7">
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="absolute right-3 top-3 text-lg text-text-light hover:text-navy"
            >
              ✕
            </button>
            <h2 id={`intake-title-${kind}`} className="font-serif text-xl text-navy">
              {copy.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-text-mid">{copy.intro}</p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <label className="block text-sm font-semibold text-navy">
                Your name
                <input
                  type="text"
                  required
                  autoFocus
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={inputClass}
                />
              </label>
              <label className="block text-sm font-semibold text-navy">
                Your WhatsApp number
                <input
                  type="tel"
                  required
                  inputMode="tel"
                  autoComplete="tel"
                  minLength={8}
                  maxLength={20}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. 98xxxxxxxx"
                  className={inputClass}
                />
              </label>
              <label className="block text-sm font-semibold text-navy">
                What is the problem?
                <input
                  type="text"
                  required
                  value={problem}
                  onChange={(e) => setProblem(e.target.value)}
                  placeholder="e.g. PCOS, vitiligo, child with autism"
                  className={inputClass}
                />
              </label>
              <label className="block text-sm font-semibold text-navy">
                {copy.locationLabel}
                <input
                  type="text"
                  required
                  autoComplete="address-level2"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className={inputClass}
                />
              </label>

              <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label>
                  Website
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </label>
              </div>

              <label className="flex items-start gap-2 text-xs leading-snug text-text-mid">
                <input
                  type="checkbox"
                  required
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-amber"
                />
                <span>
                  I agree that Yadav Homeo Clinic may contact me on this number about my enquiry.{" "}
                  <Link href="/privacy-policy" target="_blank" className="underline hover:text-navy">
                    Privacy Policy
                  </Link>
                </span>
              </label>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-sm bg-amber px-6 py-3 text-sm font-bold uppercase tracking-wide text-navy transition-opacity hover:opacity-90"
              >
                <WhatsAppIcon className="h-4 w-4" /> Continue to WhatsApp
              </button>
            </form>

            <button
              type="button"
              onClick={() => openWhatsApp(copy.opener)}
              className="mt-3 w-full text-center text-xs text-text-light underline hover:text-navy"
            >
              Skip — just open WhatsApp
            </button>
            <p className="mt-3 text-center text-[11px] leading-snug text-text-light">
              Your details go to Yadav Homeo Clinic only, to reply to your enquiry.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
