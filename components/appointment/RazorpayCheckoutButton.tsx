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
import type { PricingPlan } from "@/lib/types";
import { getCourierFeeForPlanCode } from "@/lib/courier";
import { whatsappLink } from "@/lib/site-config";
import styles from "@/app/appointment/appointment.module.css";

const REGISTRATION_FEE_INR = 1000;

type PaymentMode = "full" | "registration";

export function RazorpayCheckoutButton({ plan }: { plan: PricingPlan }) {
  const router = useRouter();
  const [step, setStep] = useState<"idle" | "form" | "processing">("idle");
  const [mode, setMode] = useState<PaymentMode>("full");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [includeCourier, setIncludeCourier] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // Set when Razorpay reports a failed payment or the window is closed
  // unpaid; shows the retry / WhatsApp help box (owner Q142).
  const [paymentIssue, setPaymentIssue] = useState(false);

  // Consultation fee is identical online or in-clinic — courier is a
  // separate, real shipping cost that only applies when medicine is
  // actually posted, so it's offered here as an optional add-on rather
  // than baked into the plan price itself.
  const courierFee = getCourierFeeForPlanCode(plan.code);
  const totalInr = (plan.priceInr ?? 0) + (includeCourier ? courierFee ?? 0 : 0);

  // In-clinic Option B — New Patient only (Follow-Up plans have no
  // registration component to pay separately from the rest of the fee).
  const canPayRegistrationOnly = plan.code.startsWith("new_patient");

  function openForm(nextMode: PaymentMode) {
    setMode(nextMode);
    setError(null);
    setStep("form");
  }

  async function handlePay() {
    if (!name.trim() || !phone.trim()) {
      setError("Please enter your name and phone number.");
      return;
    }
    if (!normalizePayerPhone(phone)) {
      setError(PAYER_PHONE_ERROR);
      return;
    }
    setError(null);
    setPaymentIssue(false);
    setStep("processing");

    const scriptLoaded = await loadRazorpayScript();
    if (!scriptLoaded || !window.Razorpay) {
      setError("Couldn't load the payment window. Please WhatsApp us instead.");
      setStep("form");
      return;
    }

    try {
      const endpoint =
        mode === "registration"
          ? "/api/razorpay/create-registration-order"
          : "/api/razorpay/create-order";
      const orderRes = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          planCode: plan.code,
          patientName: name,
          patientPhone: phone,
          ...(mode === "full" ? { includeCourier } : {}),
        }),
      });
      const order = await orderRes.json();

      if (!orderRes.ok) {
        throw new Error(order?.error ?? "Something went wrong.");
      }

      const description =
        mode === "registration" ? `${order.planTitle} — Registration Only` : order.planTitle;

      // GA4 ecommerce details, taken from the server's order (amount is in
      // paise). Plan code and title only — nothing the patient typed.
      const valueInr = Number(order.amount) / 100;
      const courierInr = mode === "full" && typeof order.courierFee === "number" ? order.courierFee : 0;
      const checkout: CheckoutContext = {
        orderId: order.orderId,
        paymentType: mode,
        valueInr,
        currency: order.currency ?? "INR",
        items: [
          { item_id: plan.code, item_name: description, price: valueInr - courierInr, quantity: 1 },
          ...(courierInr
            ? [{ item_id: "medicine_courier", item_name: "Medicine courier", price: courierInr, quantity: 1 }]
            : []),
        ],
      };

      let dismissHandler = () => setStep("form");
      const razorpay = new window.Razorpay({
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        order_id: order.orderId,
        name: "Yadav Homeo Clinic",
        description,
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
            router.push(`/booking-confirmed?plan=${encodeURIComponent(description)}`);
          } else {
            setError("Payment succeeded but couldn't be verified. Please WhatsApp us your payment ID.");
            setStep("form");
          }
        },
        modal: {
          ondismiss: () => dismissHandler(),
        },
      });
      let failed = false;
      razorpay.on("payment.failed", (response) => {
        failed = true;
        reportPaymentIssue(order.orderId, "failed", failureReason(response));
        trackPaymentFailed(checkout, response?.error?.reason);
      });
      razorpay.open();
      trackBeginCheckout(checkout);
      dismissHandler = () => {
        if (!failed) {
          reportPaymentIssue(order.orderId, "closed");
          trackCheckoutClosed(checkout);
        }
        setPaymentIssue(true);
        setStep("form");
      };
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please WhatsApp us instead.");
      setStep("form");
    }
  }

  if (step === "idle") {
    return (
      <div>
        <button type="button" className={styles.cardCta} onClick={() => openForm("full")}>
          Pay ₹{plan.priceInr?.toLocaleString("en-IN")} Online →
        </button>
        {canPayRegistrationOnly && (
          <button
            type="button"
            className={styles.linkButton}
            onClick={() => openForm("registration")}
          >
            Or pay ₹{REGISTRATION_FEE_INR.toLocaleString("en-IN")} registration only — rest at
            the clinic →
          </button>
        )}
      </div>
    );
  }

  return (
    <div>
      {mode === "registration" && (
        <p className={styles.courierCheckbox}>
          Pay ₹{REGISTRATION_FEE_INR.toLocaleString("en-IN")} now to register — the rest of your
          package fee is settled at the clinic after your consultation, by cash or online,
          whichever suits you.
        </p>
      )}
      <input
        type="text"
        placeholder="Your full name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className={styles.payInput}
      />
      <input
        type="tel"
        placeholder="Phone number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        className={styles.payInput}
      />
      <p className={styles.payNotice}>
        Outside India? Start with + and your country code. We use your name and number only to
        confirm this booking, and to call you if the payment doesn&apos;t go through.
      </p>
      {mode === "full" && courierFee === null && /_(\d+)m$/.test(plan.code) && (
        <p className={styles.courierCheckbox}>
          Consulting online? For more than 6 months of medicine, reception will tell you the
          courier charge on WhatsApp.
        </p>
      )}
      {mode === "full" && courierFee !== null && (
        <label className={styles.courierCheckbox}>
          <input
            type="checkbox"
            checked={includeCourier}
            onChange={(e) => setIncludeCourier(e.target.checked)}
          />
          Consulting online? Ship my medicine to me (+₹{courierFee.toLocaleString("en-IN")}{" "}
          courier — skip this if you&apos;ll collect in-clinic, or if you&apos;re in Jaipur and
          want to arrange your own fast local delivery)
        </label>
      )}
      {error && <p className={styles.payError}>{error}</p>}
      {paymentIssue && !error && (
        <div className={styles.payIssue}>
          <p>
            The payment didn&apos;t go through. You can try again, or WhatsApp us and our
            reception will help you complete your booking.
          </p>
          <a
            href={whatsappLink(`Hello, my online payment for ${plan.title} didn't go through. Please help me book.`)}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp reception →
          </a>
        </div>
      )}
      <button
        type="button"
        className={styles.cardCta}
        onClick={handlePay}
        disabled={step === "processing"}
      >
        {step === "processing"
          ? "Opening payment window…"
          : mode === "registration"
            ? `Proceed to Pay ₹${REGISTRATION_FEE_INR.toLocaleString("en-IN")} →`
            : `Proceed to Pay ₹${totalInr.toLocaleString("en-IN")} →`}
      </button>
      {canPayRegistrationOnly && step === "form" && (
        <button
          type="button"
          className={styles.linkButton}
          onClick={() => openForm(mode === "full" ? "registration" : "full")}
        >
          {mode === "full"
            ? `Or pay ₹${REGISTRATION_FEE_INR.toLocaleString("en-IN")} registration only instead →`
            : "Or pay the full amount instead →"}
        </button>
      )}
    </div>
  );
}
