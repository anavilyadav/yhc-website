import { after, NextResponse } from "next/server";
import { fetchRazorpayOrder, verifyRazorpaySignature } from "@/lib/razorpay";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { forwardToGoogleSheet, sheetTimestamp } from "@/lib/google-sheet";
import { addressFromNotes } from "@/lib/courier-address";

/**
 * Called right after Razorpay's checkout.js reports success. Confirms the
 * payment is genuine (signature check) before the frontend redirects to
 * the booking-confirmed page. Patient/staff notification of the payment
 * itself is handled natively by Razorpay (Dashboard → Settings →
 * Notifications, or the Razorpay app) rather than a custom alert here —
 * this route's only job is proving the payment is real.
 */
export async function POST(request: Request) {
  let body: {
    razorpay_order_id?: string;
    razorpay_payment_id?: string;
    razorpay_signature?: string;
  };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = body;

  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    return NextResponse.json({ error: "Missing payment details." }, { status: 400 });
  }

  const isValid = verifyRazorpaySignature({
    orderId: razorpay_order_id,
    paymentId: razorpay_payment_id,
    signature: razorpay_signature,
  });

  if (!isValid) {
    console.error("Razorpay signature verification failed for order", razorpay_order_id);
    return NextResponse.json({ error: "Payment could not be verified." }, { status: 400 });
  }

  // Owner Q10: a paid medicine-courier order must reach reception with its
  // delivery address (staff have no Razorpay access, Q153). Runs after the
  // response so the patient's redirect is never delayed; best-effort.
  after(() => recordPaidCourier(razorpay_order_id, razorpay_payment_id));

  return NextResponse.json({ ok: true });
}

function note(notes: unknown, key: string): string {
  if (!notes || Array.isArray(notes) || typeof notes !== "object") return "";
  const v = (notes as Record<string, unknown>)[key];
  return typeof v === "string" ? v : "";
}

async function recordPaidCourier(orderId: string, paymentId: string) {
  const order = await fetchRazorpayOrder(orderId);
  if (!order || note(order.notes, "type") !== "courier") return;

  const name = note(order.notes, "patientName").slice(0, 100);
  const phone = note(order.notes, "patientPhone").slice(0, 20);
  const address = addressFromNotes(order.notes);
  const amount = `₹${(order.amount / 100).toLocaleString("en-IN")}`;
  const problem = `COURIER PAID ${amount}. Please dispatch the medicine parcel.${
    address ? ` Deliver to: ${address}.` : " No address given — call the patient."
  } Razorpay ${paymentId}`.slice(0, 500);

  const row = {
    name,
    phone,
    problem,
    location: "Website courier payment",
    kind: phone.startsWith("+91") ? "online" : "international",
    plan_label: "Medicine courier",
    page_path: "/medicine-shipping",
    // The patient typed these details to pay for this parcel; the form says
    // they are used only for the parcel.
    consent: true,
  };

  const supabase = getSupabaseServerClient();
  if (supabase) {
    const { error } = await supabase.from("whatsapp_leads").insert(row);
    if (error) console.error("Failed to save paid-courier lead:", error.message);
  }
  await forwardToGoogleSheet({
    timestamp: sheetTimestamp(),
    name: row.name,
    phone: row.phone,
    problem: row.problem,
    location: row.location,
    kind: "courier-paid",
    plan: row.plan_label,
    page: row.page_path,
  });
}
