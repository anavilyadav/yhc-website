/**
 * Domestic courier/shipping charge for online-consultation patients whose
 * medicine is posted to them — confirmed directly by Dr Anavil (chat,
 * 2026-09-15). Consultation fees stay identical online vs in-clinic (that
 * promise is unchanged); this is a separate, real logistics cost that only
 * applies when medicine is actually shipped, scaled by how many months'
 * worth of medicine is in the parcel (heavier parcel, more months, higher
 * courier cost).
 *
 * 25 Dec 2026 (owner Q61/Q64): the rates now match what the WhatsApp AI
 * quotes — 1–2 months Rs 200, 3–4 months Rs 400, 5–6 months Rs 600.
 * There is no fixed price for more than 6 months yet (Shiprocket trial
 * pending), so those parcels are priced by reception on WhatsApp.
 *
 * In-clinic patients collect medicine in person (no charge). Jaipur-local
 * online patients who'd rather arrange their own fast local delivery
 * (Uber/Porter/Swiggy Genie etc.) can do that themselves and skip this
 * charge entirely — it only applies when the clinic itself posts the
 * parcel.
 */

export const COURIER_TIERS: { months: string; maxMonths: number; amountInr: 200 | 400 | 600 }[] = [
  { months: "1–2 months", maxMonths: 2, amountInr: 200 },
  { months: "3–4 months", maxMonths: 4, amountInr: 400 },
  { months: "5–6 months", maxMonths: 6, amountInr: 600 },
];

/** Same rates as one line of text, for FAQs. */
export const COURIER_TIER_TEXT = "1–2 months ₹200, 3–4 months ₹400, 5–6 months ₹600; for a longer course, please ask us";

const FIXED_COURIER_TIERS_INR = [200, 400, 600] as const;

export type CourierTierInr = (typeof FIXED_COURIER_TIERS_INR)[number];

export function isValidCourierTier(amountInr: number): amountInr is CourierTierInr {
  return (FIXED_COURIER_TIERS_INR as readonly number[]).includes(amountInr);
}

/**
 * Reads the month count out of a pricing plan code (e.g. "new_patient_6m"
 * -> 6) and returns the matching courier charge. Returns null for a code
 * that doesn't carry a month count, and for plans longer than 6 months
 * (no fixed courier price yet; reception quotes it on WhatsApp).
 */
export function getCourierFeeForPlanCode(code: string): number | null {
  const match = code.match(/_(\d+)m$/);
  if (!match) return null;
  const months = parseInt(match[1], 10);
  const tier = COURIER_TIERS.find((t) => months <= t.maxMonths);
  return tier ? tier.amountInr : null;
}
