import { SHOW_MEDIA_PLACEHOLDERS } from "@/lib/feature-flags";

/**
 * Stand-in for a doctor's photo until a real one is uploaded to Supabase.
 * Website audit P0-03 (Dr Anavil, 2026-12-18): "Photo needed" boxes and
 * tooltips were showing on the live site — hide them for now. When
 * SHOW_MEDIA_PLACEHOLDERS is false this renders a clean initials monogram
 * (no "photo needed" text or tooltip); flip the flag to bring the
 * "Photo Needed" prompt back.
 */
export function initialsFor(name: string) {
  const parts = name
    .replace(/^dr\.?\s+/i, "")
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "";
  const first = parts[0][0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] ?? "" : "";
  return (first + last).toUpperCase();
}

export function DoctorPhotoFallback({
  name,
  size,
  detailed = false,
}: {
  name: string;
  /** Tailwind text size for the initials, matched to the avatar size. */
  size: "sm" | "md" | "lg" | "xl";
  /** The large profile slot: shows the prompt text when placeholders are on. */
  detailed?: boolean;
}) {
  if (SHOW_MEDIA_PLACEHOLDERS) {
    return (
      <div
        className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-navy/10 to-amber/10 px-4 text-center"
        title="Photo needed"
      >
        <span className={detailed ? "text-3xl" : "text-lg"} aria-hidden>📷</span>
        {detailed && (
          <>
            <span className="text-[11px] font-bold uppercase tracking-wide text-amber-dark">Photo Needed</span>
            <span className="text-xs text-navy/70">A real photo of {name}</span>
          </>
        )}
      </div>
    );
  }

  const textSize = { sm: "text-sm", md: "text-base", lg: "text-3xl", xl: "text-6xl" }[size];
  return (
    <div
      className="flex h-full w-full items-center justify-center bg-gradient-to-br from-navy to-navy/80"
      role="img"
      aria-label={name}
    >
      <span className={`font-serif font-semibold tracking-wide text-amber ${textSize}`} aria-hidden>
        {initialsFor(name)}
      </span>
    </div>
  );
}
