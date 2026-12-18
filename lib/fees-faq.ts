import type { PricingPlan } from "@/lib/types";

/**
 * Audit P0-02 (approved 2026-12-18): the /faq fees answer was hand-typed
 * and had gone stale ("₹5,000 for 2 months", a plan that no longer
 * exists), and Google's FAQ schema repeated it. The answer is now built
 * from the live pricing_plans table, so changing a fee in Supabase updates
 * the FAQ too. Dr Anavil: lower prices on longer plans are an
 * advance-payment discount. Written in the same Hinglish as the rest of
 * /faq.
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
    "Fee same hai — chahe in-clinic ho ya online. Plan ke poore period ki dawai isi fee mein free milti hai — alag se medicine bill nahi.",
    `New patient: ${newPatient}.`,
    `Follow-up patients: ${followUp}.`,
    hasDiscount ? "Lambe plans mein advance payment discount shamil hai." : "",
    "Latest fees aur online payment appointment page pe hai.",
  ]
    .filter(Boolean)
    .join(" ");
}
