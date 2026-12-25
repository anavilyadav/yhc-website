// GA4 conversion events — event plan §D1 of
// P2_SECURITY_AND_TRACKING_PLAN.md (owner Q38: tracking is P0).
//
// Everything goes through trackEvent(), which no-ops until the visitor has
// clicked Accept and the GA4 script has loaded (Consent Mode basic), so
// nothing here can fire before consent.
//
// No personal data ever goes into these events: no name, phone, email,
// address or health problem, and no condition name (Q40 is open). Plan
// codes and plan titles ("New Patient — 3 Months") are fine.
import { analyticsReady, trackEvent, type AnalyticsItem } from "@/lib/analytics";
import { pageTypeFor } from "@/lib/page-context";

export type LeadType =
  | "contact"
  | "assessment"
  | "intake_online"
  | "intake_health_check"
  | "intake_international";

/** `generate_lead` — call only after the server has confirmed the save (2xx). */
export function trackLead(leadType: LeadType): void {
  if (typeof window === "undefined") return;
  trackEvent("generate_lead", {
    lead_type: leadType,
    page_type: pageTypeFor(window.location.pathname),
  });
}

export type PaymentType = "full" | "registration" | "courier";

export interface CheckoutContext {
  /** Razorpay order id (order_…). Not personal data. */
  orderId: string;
  paymentType: PaymentType;
  /** Amount of the Razorpay order in rupees (order.amount / 100). */
  valueInr: number;
  currency: string;
  items: AnalyticsItem[];
}

function ecommerceParams(ctx: CheckoutContext) {
  return {
    currency: ctx.currency || "INR",
    value: ctx.valueInr,
    payment_type: ctx.paymentType,
    items: ctx.items,
  };
}

/** `begin_checkout` — call right after the Razorpay window is opened. */
export function trackBeginCheckout(ctx: CheckoutContext): void {
  trackEvent("begin_checkout", ecommerceParams(ctx));
}

// Razorpay can report payment.failed more than once for the same order
// (the patient retries inside the window), so the custom failure events
// are counted once per order per page view, like reportPaymentIssue().
const sentIssues = new Set<string>();

function planCodeOf(ctx: CheckoutContext): string {
  return ctx.items[0]?.item_id ?? "";
}

/** `payment_failed` (custom) — next to reportPaymentIssue(…, "failed"). */
export function trackPaymentFailed(ctx: CheckoutContext, reason?: string): void {
  const key = `failed:${ctx.orderId}`;
  if (!ctx.orderId || sentIssues.has(key)) return;
  sentIssues.add(key);
  const params: Record<string, string | number> = {
    payment_type: ctx.paymentType,
    plan_code: planCodeOf(ctx),
    currency: ctx.currency || "INR",
    value: ctx.valueInr,
  };
  // Razorpay's error.reason is a fixed code such as "payment_cancelled" —
  // only that shape is passed on, never the free-text description.
  if (reason && /^[a-z_]{1,60}$/.test(reason)) params.failure_reason = reason;
  trackEvent("payment_failed", params);
}

/** `checkout_closed` (custom) — window closed without paying. */
export function trackCheckoutClosed(ctx: CheckoutContext): void {
  const key = `closed:${ctx.orderId}`;
  if (!ctx.orderId || sentIssues.has(key)) return;
  sentIssues.add(key);
  trackEvent("checkout_closed", {
    payment_type: ctx.paymentType,
    plan_code: planCodeOf(ctx),
    currency: ctx.currency || "INR",
    value: ctx.valueInr,
  });
}

const PURCHASE_KEY_PREFIX = "yhc_ga_purchase_";
const sentPurchases = new Set<string>();

/**
 * `purchase` — call only after /api/razorpay/verify has returned OK.
 * Sent at most once per order: an in-memory set covers this page view and
 * sessionStorage covers a reload or back/forward in the same tab. The guard
 * is only set when GA is actually loaded, so a visitor who hadn't accepted
 * cookies leaves no marker behind.
 */
export function trackPurchase(ctx: CheckoutContext): void {
  if (typeof window === "undefined" || !ctx.orderId) return;
  if (!analyticsReady()) return;
  if (sentPurchases.has(ctx.orderId)) return;
  const storageKey = PURCHASE_KEY_PREFIX + ctx.orderId;
  try {
    if (window.sessionStorage.getItem(storageKey)) return;
    window.sessionStorage.setItem(storageKey, "1");
  } catch {
    // Storage blocked (private mode etc.) — the in-memory set still guards.
  }
  sentPurchases.add(ctx.orderId);
  trackEvent("purchase", { transaction_id: ctx.orderId, ...ecommerceParams(ctx) });
}
