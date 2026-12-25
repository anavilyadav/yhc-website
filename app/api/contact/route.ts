import { NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import type { ContactSubmission } from "@/lib/types";
import { forwardToGoogleSheet, sheetTimestamp } from "@/lib/google-sheet";
import { isValidInternationalPhone, normalizeIndianMobile } from "@/lib/phone";

const VALID_CONSULTATION_TYPES: ContactSubmission["consultationType"][] = [
  "In-Clinic — Jaipur",
  "Online — India",
  "Online — International",
];

// Audit P0-08 (approved 2026-12-18): the form accepted any phone value,
// had no consent tick and never reached the Google Sheet. The extra
// fields below aren't in ContactSubmission — consent is enforced here
// (the form can't be sent without it) and saved in the row's consent
// column (migration 0035, Q18 / audit MI-031); the honeypot is only used
// to drop bots.
type ContactBody = Partial<ContactSubmission> & { consent?: boolean; website?: string };

export async function POST(request: Request) {
  let body: ContactBody;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const fullName = body.fullName?.trim();
  const phone = body.phone?.trim();
  const cityCountry = body.cityCountry?.trim();
  const condition = body.condition?.trim();
  const consultationType = body.consultationType;

  if (!fullName || !phone || !cityCountry || !condition) {
    return NextResponse.json(
      { error: "Name, phone, city/country, and condition are required." },
      { status: 400 }
    );
  }

  if (body.website) return NextResponse.json({ ok: true }, { status: 201 });

  if (
    !consultationType ||
    !VALID_CONSULTATION_TYPES.includes(consultationType as ContactSubmission["consultationType"])
  ) {
    return NextResponse.json(
      { error: "Please select a valid consultation type." },
      { status: 400 }
    );
  }

  const isInternational = consultationType === "Online — International";
  const indian = normalizeIndianMobile(phone);
  if (isInternational ? !isValidInternationalPhone(phone) : !indian) {
    return NextResponse.json(
      {
        error: isInternational
          ? "Please enter a valid phone number with your country code."
          : "Please enter a valid 10-digit mobile number.",
      },
      { status: 400 }
    );
  }
  if (body.consent !== true) {
    return NextResponse.json(
      { error: "Please tick the box to let us contact you about your enquiry." },
      { status: 400 }
    );
  }
  if (
    fullName.length > 100 ||
    cityCountry.length > 100 ||
    condition.length > 300 ||
    (body.email?.length ?? 0) > 200 ||
    (body.message?.length ?? 0) > 2000
  ) {
    return NextResponse.json({ error: "One of the fields is too long." }, { status: 400 });
  }
  const phoneToSave = isInternational ? phone.slice(0, 20) : `+91 ${indian}`;

  // Uses the anon client, not the service role — the "Anyone can submit
  // the contact form" RLS insert policy on contact_submissions already
  // permits this write publicly, so no privileged key is needed here.
  const supabase = getSupabaseServerClient();
  if (!supabase) {
    console.error(
      "Contact form submitted but Supabase is not configured (missing NEXT_PUBLIC_SUPABASE_URL/ANON_KEY)."
    );
    return NextResponse.json(
      { error: "We couldn't save your message right now. Please WhatsApp us instead." },
      { status: 503 }
    );
  }

  const { error } = await supabase.from("contact_submissions").insert({
    full_name: fullName,
    phone: phoneToSave,
    email: body.email ?? null,
    city_country: cityCountry,
    consultation_type: consultationType,
    condition,
    heard_from: body.heardFrom ?? null,
    message: body.message ?? null,
    consent: true,
  });

  if (error) console.error("Failed to save contact submission:", error.message);

  // Same Google Sheet as the WhatsApp details form, so the reception team
  // sees every website lead in one place.
  const savedToSheet = await forwardToGoogleSheet({
    timestamp: sheetTimestamp(),
    name: fullName,
    phone: phoneToSave,
    problem: [condition, body.message?.trim()].filter(Boolean).join(" — "),
    location: cityCountry,
    kind: "contact-form",
    plan: consultationType,
    page: "/contact",
  });

  // Either store is enough to not lose the enquiry.
  if (error && !savedToSheet) {
    return NextResponse.json(
      { error: "We couldn't save your message right now. Please WhatsApp us instead." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
