/**
 * Browser-side Razorpay helpers shared by the appointment checkout and the
 * medicine-courier form.
 */
export interface RazorpayFailure {
  error?: { description?: string; reason?: string; code?: string };
}

export interface RazorpayInstance {
  open: () => void;
  on: (event: "payment.failed", handler: (response: RazorpayFailure) => void) => void;
}

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => RazorpayInstance;
  }
}

export function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

/**
 * Tells the clinic that a payment failed or was abandoned, once per order,
 * so reception can call the patient back. Never blocks the patient.
 */
const reported = new Set<string>();
export function reportPaymentIssue(orderId: string, stage: "failed" | "closed", reason?: string) {
  if (!orderId || reported.has(orderId)) return;
  reported.add(orderId);
  fetch("/api/razorpay/payment-issue", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ orderId, stage, reason, pagePath: window.location.pathname }),
    keepalive: true,
  }).catch(() => {});
}

export function failureReason(response: RazorpayFailure): string {
  const e = response?.error;
  return [e?.reason, e?.description].filter(Boolean).join(" — ");
}
