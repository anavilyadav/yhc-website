import { after, NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import type { AssessmentAnswers } from "@/lib/data/assessment";
import { forwardToGoogleSheet, sheetTimestamp } from "@/lib/google-sheet";
import { normalizePayerPhone, PAYER_PHONE_ERROR } from "@/lib/phone";

// Consent is sent with the answers (Q18 / audit MI-031) but isn't part of
// the shared AssessmentAnswers type, which is also used for the WhatsApp text.
type AssessmentBody = Partial<AssessmentAnswers> & { consent?: boolean };

export async function POST(request: Request) {
  let body: AssessmentBody;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const concern = body.concern?.trim();
  const duration = body.duration?.trim();
  const priorTreatment = body.priorTreatment?.trim();
  const impact = body.impact?.trim();
  const preference = body.preference?.trim();
  const name = body.name?.trim();
  const rawPhone = body.phone?.trim();

  if (!concern || !duration || !priorTreatment || !impact || !preference || !name || !rawPhone) {
    return NextResponse.json({ error: "All assessment answers are required." }, { status: 400 });
  }

  // Audit MI-018: the phone was saved as typed, even "12". Same check as
  // the payment forms — Indian 10-digit, or + and a country code.
  const phone = normalizePayerPhone(rawPhone);
  if (!phone) {
    return NextResponse.json({ error: PAYER_PHONE_ERROR }, { status: 400 });
  }
  if (body.consent !== true) {
    return NextResponse.json(
      { error: "Please tick the box to let us contact you about your enquiry." },
      { status: 400 }
    );
  }

  // Uses the anon client, not the service role — the "Anyone can submit
  // the root cause assessment" RLS insert policy on assessment_submissions
  // already permits this write publicly, same as contact_submissions.
  const supabase = getSupabaseServerClient();
  if (!supabase) {
    console.error(
      "Assessment submitted but Supabase is not configured (missing NEXT_PUBLIC_SUPABASE_URL/ANON_KEY)."
    );
    return NextResponse.json({ error: "We couldn't save your assessment right now." }, { status: 503 });
  }

  const { error } = await supabase.from("assessment_submissions").insert({
    concern,
    duration,
    prior_treatment: priorTreatment,
    impact,
    preference,
    name,
    phone,
    consent: true,
  });

  if (error) {
    console.error("Failed to save assessment submission:", error.message);
    return NextResponse.json({ error: "We couldn't save your assessment right now." }, { status: 500 });
  }

  // Q18: same Google Sheet as the other website forms. Best-effort and
  // after the response, so a slow or failing sheet never holds up the patient.
  after(() =>
    forwardToGoogleSheet({
      timestamp: sheetTimestamp(),
      name,
      phone,
      problem: [
        concern,
        `Since: ${duration}`,
        `Tried: ${priorTreatment}`,
        `Impact: ${impact}`,
      ].join(" — "),
      location: "",
      kind: "assessment",
      plan: preference,
      page: "/root-cause-assessment",
    })
  );

  return NextResponse.json({ ok: true }, { status: 201 });
}
