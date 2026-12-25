import Link from "next/link";
import type { PricingPlan } from "@/lib/types";

function formatPrice(price: number | null): string {
  if (price === null) return "";
  return `₹${price.toLocaleString("en-IN")}`;
}

/**
 * New-patient (first consultation) plans, by code: the current
 * new_patient_<n>m tiers, plus the original seed codes in_clinic_first /
 * online_first in case an older row is ever re-activated.
 */
function isNewPatientPlan(plan: PricingPlan): boolean {
  return plan.code.startsWith("new_patient") || plan.code.endsWith("_first");
}

function planMonths(plan: PricingPlan): number | null {
  const match = plan.code.match(/_(\d+)m$/);
  return match ? Number(match[1]) : null;
}

/**
 * Real pricing shown right on the condition page, not just on /appointment
 * — Trust & Sales Playbook: cost should never cost a visitor an extra click.
 * Always the live cheapest active new-patient plan, sourced from the same
 * data as the appointment page's own pricing section — never a separate
 * hardcoded figure.
 *
 * MI-041 (25 Dec 2026): this used to show the cheapest plan of all, which
 * is the ₹2,500 follow-up month, so a new patient read a price they could
 * not book. A new patient's first month is ₹3,500 (₹1,000 registration and
 * case-taking + ₹2,500 consultation with that month's medicine); follow-ups
 * are not shown here. If no new-patient plan is active, the teaser hides
 * rather than show a follow-up price.
 */
export default function PriceTeaser({ plans }: { plans: PricingPlan[] }) {
  const newPatient = plans.filter(
    (p) => p.isActive !== false && p.priceInr !== null && isNewPatientPlan(p)
  );
  if (newPatient.length === 0) return null;

  const cheapest = newPatient.reduce((min, p) => (p.priceInr! < min.priceInr! ? p : min));
  const lead =
    planMonths(cheapest) === 1
      ? `New patients: first month from ${formatPrice(cheapest.priceInr)}`
      : `New patients: from ${formatPrice(cheapest.priceInr)}`;

  return (
    <section className="bg-white px-5 py-6">
      <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-4 rounded-lg border border-border-amber bg-cream-bg px-6 py-5 shadow-sm sm:flex-row">
        <p className="text-center text-sm text-navy sm:text-left">
          <span className="font-bold">{lead} (consultation + medicines)</span>{" "}
          — same fee online or in-clinic. No hidden costs.
        </p>
        <Link
          href="#fees"
          className="whitespace-nowrap rounded-sm bg-amber px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-navy transition-opacity hover:opacity-90 print:hidden"
        >
          See Full Pricing →
        </Link>
      </div>
    </section>
  );
}
