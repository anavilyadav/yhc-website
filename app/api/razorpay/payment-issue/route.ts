import { NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { forwardToGoogleSheet, sheetTimestamp } from "@/lib/google-sheet";
import { fetchRazorpayOrder, isRazorpayConfigured } from "@/lib/razorpay";
import { addressFromNotes } from "@/lib/courier-address";

/**
 * Payment-failure alert (Phase 2 Step 1, 25 Dec 2026; owner Q142/Q75).
 * Razorpay's records showed 3 payment attempts ever, all UPI timeouts, and
 * the clinic heard about none of them. When checkout reports a failed
 * payment, or the patient closes the payment window without paying, the
 * browser calls this route with the Razorpay order id. The route reads the
 * order back from Razorpay (so only a real order created by this site can
 * raise an alert, and the name/phone/plan come from Razorpay, not the
 * browser), then saves the patient as a lead in Supabase and the Google
 * Sheet, so reception can call them back.
 */
const ORDER_ID = /^order_[A-Za-z0-9]{8,30}$/;

function note(notes: unknown, key: string): string {
  if (!notes || Array.isArray(notes) || typeof notes !== "object") return "";
  const v = (notes as Record<string, unknown>)[key];
  return typeof v === "string" ? v : "";
}

export async function POST(request: Request) {
  let body: { orderId?: string; stage?: string; reason?: string; pagePath?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const orderId = body.orderId?.trim() ?? "";
  const stage = body.stage === "failed" ? "failed" : "closed";
  if (!ORDER_ID.test(orderId) || !isRazorpayConfigured()) {
    return NextResponse.json({ error: "Invalid order." }, { status: 400 });
  }

  const order = await fetchRazorpayOrder(orderId);
  if (!order) return NextResponse.json({ error: "Order not found." }, { status: 404 });
  // Paid (or a later retry succeeded): nothing for reception to chase.
  if (order.status === "paid") return NextResponse.json({ ok: true });

  const name = note(order.notes, "patientName").slice(0, 100);
  const phone = note(order.notes, "patientPhone").slice(0, 20);
  if (!name || phone.length < 8) return NextResponse.json({ error: "Order has no contact." }, { status: 400 });

  const type = note(order.notes, "type");
  const plan =
    type === "courier"
      ? "Medicine courier"
      : `${note(order.notes, "plan") || "Plan"}${type === "registration_only" ? " (registration only)" : ""}`;
  const amount = `₹${(order.amount / 100).toLocaleString("en-IN")}`;
  const reason = (body.reason ?? "").replace(/\s+/g, " ").trim().slice(0, 150);
  const address = type === "courier" ? addressFromNotes(order.notes) : "";
  const problem = `PAYMENT ${stage === "failed" ? "FAILED" : "NOT COMPLETED (window closed)"}: ${plan} ${amount}${
    reason ? ` (${reason})` : ""
  }. Please call back.${address ? ` Address: ${address}.` : ""} Razorpay ${orderId}`.slice(0, 500);
  const pagePath = (body.pagePath ?? "").startsWith("/") ? body.pagePath!.slice(0, 200) : null;

  const row = {
    name,
    phone,
    problem,
    location: "Website checkout",
    kind: phone.startsWith("+91") ? "online" : "international",
    plan_label: plan.slice(0, 100),
    page_path: pagePath,
    // The patient typed their name and phone to pay; this saves them only
    // to call back about this payment (notice shown in the payment form).
    consent: true,
  };

  const supabase = getSupabaseServerClient();
  let saved = false;
  if (supabase) {
    const { error } = await supabase.from("whatsapp_leads").insert(row);
    if (error) console.error("Failed to save payment-issue lead:", error.message);
    else saved = true;
  }
  const savedToSheet = await forwardToGoogleSheet({
    timestamp: sheetTimestamp(),
    name: row.name,
    phone: row.phone,
    problem: row.problem,
    location: row.location,
    kind: "payment-issue",
    plan: row.plan_label,
    page: row.page_path ?? "",
  });

  if (!saved && !savedToSheet) {
    console.error("Payment issue for", orderId, "could not be saved anywhere.");
    return NextResponse.json({ error: "Could not save." }, { status: 500 });
  }
  return NextResponse.json({ ok: true }, { status: 201 });
}
