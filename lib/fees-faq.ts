import type { PricingPlan } from "@/lib/types";
import { COURIER_TIER_TEXT } from "@/lib/courier";

/**
 * Audit P0-02 (approved 2026-12-18): the /faq fees answer was hand-typed
 * and had gone stale ("₹5,000 for 2 months", a plan that no longer
 * exists), and Google's FAQ schema repeated it. The answer is now built
 * from the live pricing_plans table, so changing a fee in Supabase updates
 * the FAQ too. Dr Anavil: lower prices on longer plans are an
 * advance-payment discount. English since 25 Dec 2026 (Q31), with the
 * courier charge stated (Q46/Q64).
 */
const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

function planMonths(plan: PricingPlan): number | null {
  const fromCode = plan.code.match(/_(\d+)m$/);
  if (fromCode) return Number(fromCode[1]);
  const fromTitle = plan.title.match(/(\d+)\s*Month/i);
  return fromTitle ? Number(fromTitle[1]) : null;
}

function describe(plans: PricingPlan[]): string {
  return plans
    .map((p) => ({ p, m: planMonths(p) }))
    .filter((x): x is { p: PricingPlan; m: number } => x.m !== null && x.p.priceInr != null)
    .sort((a, b) => a.m - b.m)
    .map(({ p, m }) => `${inr(p.priceInr as number)} (${m} ${m === 1 ? "month" : "months"})`)
    .join(", ");
}

export function buildFeesFaqAnswer(plans: PricingPlan[], fallback: string): string {
  const newPatient = describe(plans.filter((p) => p.code.startsWith("new_patient_")));
  const followUp = describe(plans.filter((p) => p.code.startsWith("followup_")));
  if (!newPatient || !followUp) return fallback;
  const hasDiscount = plans.some((p) => p.originalPriceInr && p.priceInr && p.originalPriceInr > p.priceInr);
  return [
    "The fee is the same in-clinic or online. Medicines for the whole plan period are included free in this fee, with no separate medicine bill.",
    `New patients: ${newPatient}.`,
    `Follow-up patients: ${followUp}.`,
    hasDiscount ? "Longer plans include an advance-payment discount." : "",
    `For online patients in India, a courier charge is added when we post the medicine (${COURIER_TIER_TEXT}). International patients currently receive a prescription only.`,
    "The latest fees and online payment are on the appointment page.",
  ]
    .filter(Boolean)
    .join(" ");
}
