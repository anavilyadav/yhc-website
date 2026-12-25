"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { failureReason, loadRazorpayScript, reportPaymentIssue } from "@/lib/razorpay-client";
import {
  trackBeginCheckout,
  trackCheckoutClosed,
  trackPaymentFailed,
  trackPurchase,
  type CheckoutContext,
} from "@/lib/conversion-events";
import { normalizePayerPhone, PAYER_PHONE_ERROR } from "@/lib/phone";
import { COURIER_TIERS, type CourierTierInr } from "@/lib/courier";
import { whatsappLink } from "@/lib/site-config";
import { COURIER_ADDRESS_ERROR, COURIER_ADDRESS_MAX, normalizeCourierAddress } from "@/lib/courier-address";

const TIERS = COURIER_TIERS;

export function CourierPaymentForm() {
  const router = useRouter();
  const [selected, setSelected] = useState<CourierTierInr | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handlePay() {
    if (!selected) {
      setError("Please choose how many months' medicine is in this parcel.");
      return;
    }
    if (!name.trim() || !phone.trim()) {
      setError("Please enter your name and phone number.");
      return;
    }
    if (!normalizePayerPhone(phone)) {
      setError(PAYER_PHONE_ERROR);
      return;
    }
    if (!normalizeCourierAddress(address)) {
      setError(COURIER_ADDRESS_ERROR);
      return;
    }
    setError(null);
    setProcessing(true);

    const scriptLoaded = await loadRazorpayScript();
    if (!scriptLoaded || !window.Razorpay) {
      setError("Couldn't load the payment window. Please WhatsApp us instead.");
      setProcessing(false);
      return;
    }

    try {
      const orderRes = await fetch("/api/razorpay/create-courier-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amountInr: selected,
          patientName: name,
          patientPhone: phone,
          deliveryAddress: address,
        }),
      });
      const order = await orderRes.json();

      if (!orderRes.ok) {
        throw new Error(order?.error ?? "Something went wrong.");
      }

      // GA4 ecommerce details from the server's order (amount in paise).
      const valueInr = Number(order.amount) / 100;
      const tier = TIERS.find((t) => t.amountInr === selected);
      const checkout: CheckoutContext = {
        orderId: order.orderId,
        paymentType: "courier",
        valueInr,
        currency: order.currency ?? "INR",
        items: [
          {
            item_id: `courier_${selected}`,
            item_name: tier ? `Medicine courier — ${tier.months}` : "Medicine courier",
            price: valueInr,
            quantity: 1,
          },
        ],
      };

      let failed = false;
      const razorpay = new window.Razorpay({
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        order_id: order.orderId,
        name: "Yadav Homeo Clinic",
        description: `Medicine courier — ${selected}`,
        prefill: { name, contact: phone },
        theme: { color: "#1a2a41" },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          const verifyRes = await fetch("/api/razorpay/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(response),
          });
          if (verifyRes.ok) {
            trackPurchase(checkout);
            router.push(`/booking-confirmed?plan=${encodeURIComponent("Medicine Courier")}`);
          } else {
            setError("Payment succeeded but couldn't be verified. Please WhatsApp us your payment ID.");
            setProcessing(false);
          }
        },
        modal: {
          ondismiss: () => {
            if (!failed) {
              reportPaymentIssue(order.orderId, "closed");
              trackCheckoutClosed(checkout);
            }
            setError("The payment didn't go through. Please try again, or WhatsApp us and we'll help.");
            setProcessing(false);
          },
        },
      });
      razorpay.on("payment.failed", (response) => {
        failed = true;
        reportPaymentIssue(order.orderId, "failed", failureReason(response));
        trackPaymentFailed(checkout, response?.error?.reason);
      });
      razorpay.open();
      trackBeginCheckout(checkout);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please WhatsApp us instead.");
      setProcessing(false);
    }
  }

  return (
    <div className="rounded-xl border border-border-amber bg-white p-6 shadow-sm">
      <p className="text-sm font-semibold text-navy">How much medicine is in this parcel?</p>
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {TIERS.map((tier) => (
          <button
            key={tier.amountInr}
            type="button"
            onClick={() => setSelected(tier.amountInr)}
            className={`rounded-sm border px-3 py-2.5 text-sm font-semibold transition-colors ${
              selected === tier.amountInr
                ? "border-amber bg-amber text-navy"
                : "border-navy/20 text-navy hover:border-amber"
            }`}
          >
            {tier.months}
            <br />
            <span className="text-xs font-normal">₹{tier.amountInr.toLocaleString("en-IN")}</span>
          </button>
        ))}
        <a
          href={whatsappLink("Hello, I need a courier charge for more than 6 months of medicine.")}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-sm border border-navy/20 px-3 py-2.5 text-center text-sm font-semibold text-navy transition-colors hover:border-amber"
        >
          More than 6 months
          <br />
          <span className="text-xs font-normal">Ask us on WhatsApp</span>
        </a>
      </div>
      <p className="mt-2 text-[12px] text-text-light">
        The courier charge depends on how many months&apos; medicine is in the parcel.
      </p>

      <div className="mt-5 space-y-2">
        <input
          type="text"
          placeholder="Your full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-sm border border-navy/20 px-3 py-2 text-sm focus:border-amber focus:outline-none"
        />
        <input
          type="tel"
          placeholder="Phone number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full rounded-sm border border-navy/20 px-3 py-2 text-sm focus:border-amber focus:outline-none"
        />
        <textarea
          placeholder="Delivery address with 6-digit PIN code (house, street, area, city, state)"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          maxLength={COURIER_ADDRESS_MAX}
          rows={3}
          className="w-full rounded-sm border border-navy/20 px-3 py-2 text-sm focus:border-amber focus:outline-none"
        />
        <p className="text-[12px] text-text-light">
          We use your name, number and address only for this parcel, and to call you if the
          payment doesn&apos;t go through.
        </p>
      </div>

      {error && <p className="mt-2 text-[13px] text-red-700">{error}</p>}

      <button
        type="button"
        onClick={handlePay}
        disabled={processing}
        className="mt-4 w-full rounded-sm bg-amber px-4 py-2.5 text-sm font-bold uppercase tracking-wide text-navy transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {processing
          ? "Opening payment window…"
          : selected
            ? `Pay ₹${selected.toLocaleString("en-IN")} Online →`
            : "Pay Online →"}
      </button>
    </div>
  );
}
