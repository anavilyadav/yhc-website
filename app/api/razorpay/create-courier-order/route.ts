import { NextResponse } from "next/server";
import { normalizePayerPhone, PAYER_PHONE_ERROR } from "@/lib/phone";
import { createRazorpayOrder, getRazorpayKeyId, isRazorpayConfigured } from "@/lib/razorpay";
import { isValidCourierTier } from "@/lib/courier";
import { addressToNotes, COURIER_ADDRESS_ERROR, normalizeCourierAddress } from "@/lib/courier-address";

/**
 * Standalone courier-only payment — for an online patient who already
 * booked/paid for consultation earlier and is now, on some later month,
 * requesting that month's (or a multi-month) medicine parcel be posted.
 * Separate from create-order (which is always tied to a consultation
 * plan) since a courier request isn't a consultation purchase.
 */
export async function POST(request: Request) {
  if (!isRazorpayConfigured()) {
    return NextResponse.json(
      { error: "Online payment isn't set up yet. Please WhatsApp us instead." },
      { status: 503 }
    );
  }

  let body: { amountInr?: number; patientName?: string; patientPhone?: string; deliveryAddress?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const amountInr = body.amountInr;
  const patientName = body.patientName?.trim();
  const patientPhone = normalizePayerPhone(body.patientPhone ?? "");

  if (!amountInr || !patientName || !patientPhone) {
    return NextResponse.json(
      { error: "Parcel size, name and phone are required." },
      { status: 400 }
    );
  }

  if (!patientPhone) {
    return NextResponse.json({ error: PAYER_PHONE_ERROR }, { status: 400 });
  }
  if ((patientName?.length ?? 0) > 100) {
    return NextResponse.json({ error: "Please enter a shorter name." }, { status: 400 });
  }
  const deliveryAddress = normalizeCourierAddress(body.deliveryAddress ?? "");
  if (!deliveryAddress) {
    return NextResponse.json({ error: COURIER_ADDRESS_ERROR }, { status: 400 });
  }

  // Only the fixed, published tiers are ever accepted — a tampered
  // request can't submit an arbitrary amount.
  if (!isValidCourierTier(amountInr)) {
    return NextResponse.json({ error: "Not a valid courier charge." }, { status: 400 });
  }

  try {
    const order = await createRazorpayOrder({
      amountInPaise: amountInr * 100,
      receipt: `courier-${Date.now()}`,
      notes: {
        type: "courier",
        patientName,
        patientPhone,
        // Owner Q10: the parcel's delivery address travels with the order,
        // so it reaches reception with the paid-courier alert (verify route).
        ...addressToNotes(deliveryAddress),
        // YHC-OS contract §7: tells the clinic app what the payment is for.
        yhc_for: "Medicine",
      },
    });

    return NextResponse.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: getRazorpayKeyId(),
    });
  } catch (err) {
    console.error("Razorpay courier order creation failed:", err);
    return NextResponse.json(
      { error: "We couldn't start the payment right now. Please WhatsApp us instead." },
      { status: 502 }
    );
  }
}
