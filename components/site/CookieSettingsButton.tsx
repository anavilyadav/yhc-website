"use client";

import { openCookieSettings } from "@/lib/consent";

/** Footer "Cookie settings" link: reopens the cookie banner to change or withdraw consent (P2 plan §D3). */
export default function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={openCookieSettings}
      className={className ?? "underline underline-offset-2 transition-colors hover:text-amber-light"}
    >
      Cookie settings
    </button>
  );
}
