import { getSupabaseServerClient } from "@/lib/supabase/server";
import type { FaqItem, PricingPlan } from "@/lib/types";

// Keeps display order driven by each plan's own sortOrder field, so
// editing sortOrder always changes what's shown — the array's own
// literal order never has to be kept in sync by hand.
function sortByOrder(plans: PricingPlan[]): PricingPlan[] {
  return [...plans].sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
}

/**
 * Fallback pricing used until the `pricing_plans` table is seeded in
 * Supabase (see supabase/migrations/0002_appointment_contact.sql) or
 * whenever Supabase env vars aren't configured (e.g. local dev).
 *
 * Real package pricing confirmed directly by Dr Anavil (chat, 2026-08-29,
 * revised to "Plan B" duration tiers 2026-09-15). Price is identical
 * whether the consultation is in-clinic or online — so plans are no
 * longer split by mode, only by patient type (new vs follow-up) and
 * package length. `mode` is kept only because the PricingPlan type
 * still requires it; it is not shown or used anywhere.
 *
 * New Patient — month 1 = ₹1,000 one-time registration + ₹2,500
 * consultation = ₹3,500 (includes 1 month of medicine). Every month
 * after that is ₹2,500 (consultation + that month's medicine), so
 * "pay separately" for N months = ₹1,000 + N×₹2,500. Follow-Up
 * (existing patients, no registration) is a flat ₹2,500/month.
 *
 * Plan B durations are 1/3/6/9/12 months, each priced below the
 * "pay separately" total by an increasing discount (0% -> ~13%) —
 * `originalPriceInr` carries that pay-separately reference so the UI
 * can show a "Save ₹X (Y%)" line (see PricingSection.tsx). The 2-month
 * tier was retired in this revision.
 *
 * Cards are ordered longest-to-shortest within each group (anchor
 * pricing — Trust & Sales Playbook, ch.5): showing the 12-month package
 * first makes the 1-month price read as the "light" option by
 * comparison, instead of being the first, most-expensive-feeling number
 * a visitor sees.
 */
const FALLBACK_PRICING: PricingPlan[] = [
  {
    id: "fallback-new-patient-1m",
    code: "new_patient_1m",
    title: "New Patient — 1 Month",
    mode: "in_clinic",
    priceInr: 3500,
    inclusions: [
      "₹1,000 one-time registration + ₹2,500 consultation",
      "45–60 minute case history by our clinical team; prescription by Dr T P Yadav or Dr Anavil Yadav",
      "Full case history and constitutional analysis",
      "1 month of medicine included",
      "Same price online or in-clinic",
    ],
    isActive: true,
    sortOrder: 5,
  },
  {
    id: "fallback-new-patient-3m",
    code: "new_patient_3m",
    title: "New Patient — 3 Months",
    mode: "in_clinic",
    priceInr: 8000,
    originalPriceInr: 8500,
    inclusions: [
      "Includes one-time registration",
      "First consultation + 2 follow-ups",
      "3 months of medicine included",
      "Same price online or in-clinic",
    ],
    isActive: true,
    sortOrder: 4,
  },
  {
    id: "fallback-new-patient-6m",
    code: "new_patient_6m",
    title: "New Patient — 6 Months",
    mode: "in_clinic",
    priceInr: 14700,
    originalPriceInr: 16000,
    inclusions: [
      "Includes one-time registration",
      "First consultation + 5 follow-ups",
      "6 months of medicine included",
      "Same price online or in-clinic",
    ],
    isActive: true,
    sortOrder: 3,
  },
  {
    id: "fallback-new-patient-9m",
    code: "new_patient_9m",
    title: "New Patient — 9 Months",
    mode: "in_clinic",
    priceInr: 20900,
    originalPriceInr: 23500,
    inclusions: [
      "Includes one-time registration",
      "First consultation + 8 follow-ups",
      "9 months of medicine included",
      "Same price online or in-clinic",
    ],
    isActive: true,
    sortOrder: 2,
  },
  {
    id: "fallback-new-patient-12m",
    code: "new_patient_12m",
    title: "New Patient — 12 Months",
    mode: "in_clinic",
    priceInr: 27000,
    originalPriceInr: 31000,
    badge: "Best Value for Chronic Cases",
    inclusions: [
      "Includes one-time registration",
      "First consultation + 11 follow-ups",
      "12 months of medicine included",
      "Same price online or in-clinic",
      "Advance payment required",
    ],
    isActive: true,
    sortOrder: 1,
  },
  {
    id: "fallback-followup-1m",
    code: "followup_1m",
    title: "Follow-Up — 1 Month",
    mode: "in_clinic",
    priceInr: 2500,
    inclusions: [
      "Review of progress since last visit",
      "Prescription adjustment as needed",
      "1 month of medicine included",
      "Telephonic support between visits",
    ],
    isActive: true,
    sortOrder: 10,
  },
  {
    id: "fallback-followup-3m",
    code: "followup_3m",
    title: "Follow-Up — 3 Months",
    mode: "in_clinic",
    priceInr: 7100,
    originalPriceInr: 7500,
    inclusions: [
      "3 follow-up consultations",
      "Prescription adjustment as needed",
      "3 months of medicine included",
      "Telephonic support between visits",
    ],
    isActive: true,
    sortOrder: 9,
  },
  {
    id: "fallback-followup-6m",
    code: "followup_6m",
    title: "Follow-Up — 6 Months",
    mode: "in_clinic",
    priceInr: 13800,
    originalPriceInr: 15000,
    inclusions: [
      "6 follow-up consultations",
      "Prescription adjustment as needed",
      "6 months of medicine included",
      "Telephonic support between visits",
    ],
    isActive: true,
    sortOrder: 8,
  },
  {
    id: "fallback-followup-9m",
    code: "followup_9m",
    title: "Follow-Up — 9 Months",
    mode: "in_clinic",
    priceInr: 20000,
    originalPriceInr: 22500,
    inclusions: [
      "9 follow-up consultations",
      "Prescription adjustment as needed",
      "9 months of medicine included",
      "Telephonic support between visits",
    ],
    isActive: true,
    sortOrder: 7,
  },
  {
    id: "fallback-followup-12m",
    code: "followup_12m",
    title: "Follow-Up — 12 Months",
    mode: "in_clinic",
    priceInr: 26000,
    originalPriceInr: 30000,
    badge: "Best Value",
    inclusions: [
      "12 follow-up consultations",
      "Prescription adjustment as needed",
      "12 months of medicine included",
      "Telephonic support between visits",
      "Advance payment required",
    ],
    isActive: true,
    sortOrder: 6,
  },
];

const FALLBACK_FAQS: FaqItem[] = [
  {
    id: "faq-1",
    sortOrder: 1,
    question: "How long does the first consultation take?",
    answer:
      "Plan for about 45 minutes to 1 hour, sometimes longer for complex cases. A detailed history is the base of a good homeopathic prescription, so please keep this time free and keep your old reports and a list of your current medicines ready.",
  },
  {
    id: "faq-2",
    sortOrder: 2,
    question: "Who takes my case history, and who prescribes?",
    answer:
      "Your detailed case history is taken by a homeopathic doctor from our clinical team. Your case is then discussed with Dr T P Yadav or Dr Anavil Yadav, who decide and give your prescription. In every online consultation, Dr T P Yadav or Dr Anavil Yadav also joins your call personally. Every case is overseen by one of the two senior doctors.",
  },
  {
    id: "faq-3",
    sortOrder: 3,
    question: "How do I book an appointment?",
    answer:
      "All consultations are strictly by appointment, with no walk-ins. Call or WhatsApp our reception on +91-8949427254 and they will fix your time. Bajaj Nagar clinic: Monday to Saturday, 11 AM to 8 PM (closed on Sunday). Jagatpura clinic: Sunday only, 11 AM to 2 PM. Online consultations are booked the same way.",
  },
  {
    id: "faq-4",
    sortOrder: 4,
    question: "What do I pay, and when?",
    answer:
      "Clinic patients pay ₹1,000 first for registration and case-taking. After that you can pay the ₹2,500 consultation together with it, so there is nothing to pay at the clinic; or pay in advance for as many months of treatment as you want (advance plans carry a discount); or pay at the clinic, in cash or online, after your consultation. Online patients pay ₹3,700 in advance (₹3,500 for the first month plus ₹200 courier), and the case starts after payment; you can also choose a longer course. Medicines for your plan period are included in the plan fee. Courier charges within India: 1–2 months of medicine ₹200, 3–4 months ₹400, 5–6 months ₹600; for a longer course, please ask us.",
  },
  {
    id: "faq-5",
    sortOrder: 5,
    question: "When do I get my prescription and medicines?",
    answer:
      "Clinic patients receive their prescription and medicines at the end of the consultation. For online patients, reception gives you a consultation slot within 7 days of payment, and your medicines usually reach you within 7–10 working days after the consultation.",
  },
  {
    id: "faq-6",
    sortOrder: 6,
    question: "I am not in Jaipur. How does online consultation work?",
    answer:
      "1) Pay ₹3,700 online, or the amount for a longer course. 2) Reception fixes your call slot within 7 days. 3) A doctor from our clinical team takes your detailed history on a call, and you share your reports and photos on WhatsApp. 4) Dr T P Yadav or Dr Anavil Yadav joins your call, reviews your case and prescribes. 5) Medicines for your plan period are couriered to you within India (courier charges as above). Follow-ups are online. Patients outside India currently receive a prescription; please confirm with our staff whether courier is possible to your country, because every country has its own rules.",
  },
  {
    id: "faq-7",
    sortOrder: 7,
    question: "Can I consult for my child if I am not in Jaipur?",
    answer:
      "Yes. Parents join the call and give the child's history. Please keep the child's reports, and any school or therapist reports, ready to share on WhatsApp. The doctor may ask to see the child on a video call.",
  },
  {
    id: "faq-8",
    sortOrder: 8,
    question: "Do I need to stop my allopathic medicines?",
    answer:
      "No. Never stop or reduce any prescribed medicine on your own. Homeopathic treatment can be taken alongside your current medicines. Any change to those medicines must be decided by the doctor who prescribed them.",
  },
  {
    id: "faq-9",
    sortOrder: 9,
    question: "Is homeopathy safe during pregnancy and for small children?",
    answer:
      "Homeopathic medicines are gentle and are given to pregnant women and to children, including infants. Please always tell us if you are pregnant, planning a pregnancy or breastfeeding, and mention every medicine you take, so the doctor can prescribe with the right care.",
  },
  {
    id: "faq-10",
    sortOrder: 10,
    question: "How often are follow-ups?",
    answer:
      "For most long-standing conditions, every 4 to 6 weeks. At each follow-up the doctor reviews your progress and adjusts the medicine. Between follow-ups you can WhatsApp us if something important changes.",
  },
  {
    id: "faq-11",
    sortOrder: 11,
    question: "How long before I see results?",
    answer:
      "Recent and acute complaints often settle within days. Long-standing conditions take longer: many patients notice change in 3 to 4 months, and steady improvement usually builds over 6 to 12 months. Every case is different, and the doctor gives you an honest expectation after your first consultation.",
  },
  {
    id: "faq-12",
    sortOrder: 12,
    question: "What if the treatment does not work for me?",
    answer:
      "We tell you honestly. If, after a fair trial of about 6 to 8 months, we are not seeing the response we expected, we will say so clearly, suggest the next steps and refer you where needed. We do not keep patients on treatment without meaningful progress.",
  },
  {
    id: "faq-13",
    sortOrder: 13,
    question: "What is your refund and rescheduling policy?",
    answer:
      "Refund: if we cannot give you a consultation slot within 7 days of your payment, you get a full refund. Once your case-taking has started, payments are not refundable. Rescheduling: please tell us at least 24 hours in advance by call or WhatsApp, and reception will give you the next available slot. If you miss an appointment without telling us, reception will give you a new appointment as per the next availability.",
  },
];

/**
 * Pricing lives in Supabase so Dr Anavil can change any fee, run a
 * seasonal discount (fill original_price_inr + a lower price_inr + a
 * badge like "Festive Offer"), add a new package, or hide a plan —
 * all from the Supabase table editor, no code change or redeploy needed.
 * Falls back to FALLBACK_PRICING (identical to the confirmed seed) only
 * when Supabase isn't configured yet or the table is empty.
 */
export async function getPricingPlans(): Promise<PricingPlan[]> {
  const supabase = getSupabaseServerClient();
  if (!supabase) return sortByOrder(FALLBACK_PRICING);

  const { data, error } = await supabase
    .from("pricing_plans")
    .select(
      "id, code, title, mode, price_inr, original_price_inr, badge, inclusions, is_active, sort_order"
    )
    .eq("is_active", true)
    .order("sort_order");

  if (error || !data || data.length === 0) return sortByOrder(FALLBACK_PRICING);

  return data.map((row) => ({
    id: row.id,
    code: row.code,
    title: row.title,
    mode: row.mode,
    priceInr: row.price_inr,
    originalPriceInr: row.original_price_inr,
    badge: row.badge,
    inclusions: row.inclusions ?? [],
    isActive: row.is_active,
    sortOrder: row.sort_order,
  }));
}

/**
 * Same as getPricingPlans but looked up by a single plan code, used by
 * the Razorpay order-creation route — the checkout amount always comes
 * from this server-side lookup, never from a number the client submits,
 * so a tampered request can't pay less than the real live price.
 */
export async function getPricingPlanByCode(code: string): Promise<PricingPlan | null> {
  const plans = await getPricingPlans();
  return plans.find((plan) => plan.code === code) ?? null;
}

export async function getAppointmentFaqs(): Promise<FaqItem[]> {
  const supabase = getSupabaseServerClient();
  if (!supabase) return FALLBACK_FAQS;

  const { data, error } = await supabase
    .from("faqs")
    .select("id, question, answer, sort_order")
    .eq("page", "appointment")
    .order("sort_order");

  if (error || !data || data.length === 0) return FALLBACK_FAQS;

  return data.map((row) => ({
    id: row.id,
    question: row.question,
    answer: row.answer,
    sortOrder: row.sort_order,
  }));
}
