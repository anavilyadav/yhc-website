import Link from "next/link";
import type { SupabaseClient } from "@supabase/supabase-js";
import { getAdminSession } from "@/lib/supabase/auth-server";
import { whatsappLinkTo } from "@/lib/site-config";
import { AdminAccessDenied } from "@/app/admin/_components/AdminAccessDenied";
import { archiveLead, unarchiveLead } from "./actions";

interface ContactRow {
  id: string;
  full_name: string;
  phone: string;
  email: string | null;
  city_country: string;
  consultation_type: string;
  condition: string;
  heard_from: string | null;
  message: string | null;
  created_at: string;
  deleted_at: string | null;
}

interface AssessmentRow {
  id: string;
  concern: string;
  duration: string;
  prior_treatment: string;
  impact: string;
  preference: string;
  name: string;
  phone: string;
  created_at: string;
  deleted_at: string | null;
}

interface WhatsappLeadRow {
  id: string;
  name: string;
  phone: string;
  problem: string;
  location: string;
  kind: string;
  plan_label: string | null;
  page_path: string | null;
  created_at: string;
  deleted_at: string | null;
}

type Lead =
  | { source: "contact"; createdAt: string; row: ContactRow }
  | { source: "assessment"; createdAt: string; row: AssessmentRow }
  | { source: "whatsapp"; createdAt: string; row: WhatsappLeadRow };

const SOURCE_LABEL: Record<Lead["source"], string> = {
  contact: "Contact Form",
  assessment: "Root Cause Assessment",
  whatsapp: "WhatsApp Form",
};

const KIND_LABEL: Record<string, string> = {
  "health-check": "Free health check",
  online: "Online consultation",
  international: "International patient",
};

// Archived = deleted_at set (soft delete, owner Q88). The default view
// shows only active leads; ?archived=1 shows only archived ones.
async function getLeads(supabase: SupabaseClient, archived: boolean): Promise<Lead[]> {
  let contactQuery = supabase
    .from("contact_submissions")
    .select(
      "id, full_name, phone, email, city_country, consultation_type, condition, heard_from, message, created_at, deleted_at"
    );
  let assessmentQuery = supabase
    .from("assessment_submissions")
    .select("id, concern, duration, prior_treatment, impact, preference, name, phone, created_at, deleted_at");
  let whatsappQuery = supabase
    .from("whatsapp_leads")
    .select("id, name, phone, problem, location, kind, plan_label, page_path, created_at, deleted_at");

  if (archived) {
    contactQuery = contactQuery.not("deleted_at", "is", null);
    assessmentQuery = assessmentQuery.not("deleted_at", "is", null);
    whatsappQuery = whatsappQuery.not("deleted_at", "is", null);
  } else {
    contactQuery = contactQuery.is("deleted_at", null);
    assessmentQuery = assessmentQuery.is("deleted_at", null);
    whatsappQuery = whatsappQuery.is("deleted_at", null);
  }

  const [contactRes, assessmentRes, whatsappRes] = await Promise.all([
    contactQuery.order("created_at", { ascending: false }),
    assessmentQuery.order("created_at", { ascending: false }),
    whatsappQuery.order("created_at", { ascending: false }),
  ]);

  const contactLeads: Lead[] = (contactRes.data ?? []).map((row) => ({
    source: "contact",
    createdAt: row.created_at,
    row,
  }));
  const assessmentLeads: Lead[] = (assessmentRes.data ?? []).map((row) => ({
    source: "assessment",
    createdAt: row.created_at,
    row,
  }));

  const whatsappLeads: Lead[] = (whatsappRes.data ?? []).map((row) => ({
    source: "whatsapp",
    createdAt: row.created_at,
    row,
  }));

  return [...contactLeads, ...assessmentLeads, ...whatsappLeads].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

// wa.me needs a bare country-code-prefixed number — patients type their
// phone every which way, so this strips formatting and assumes India
// (matches every other WhatsApp default on this site) for a bare 10-digit
// number, which is what almost every submission looks like in practice.
function whatsappHrefFor(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  const withCountryCode = digits.length === 10 ? `91${digits}` : digits;
  return whatsappLinkTo(withCountryCode, "Hello, this is Yadav Homeo Clinic — following up on your enquiry.");
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export default async function AdminLeadsPage({
  searchParams,
}: {
  searchParams: Promise<{ archived?: string }>;
}) {
  const session = await getAdminSession();
  if (!session.ok) return <AdminAccessDenied reason={session.reason} email={session.email} />;

  const { archived: archivedParam } = await searchParams;
  const archived = archivedParam === "1";
  const leads = await getLeads(session.supabase, archived);

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h1 className="font-serif text-2xl text-navy">{archived ? "Archived Leads" : "Leads"}</h1>
        <Link
          href={archived ? "/admin/leads" : "/admin/leads?archived=1"}
          className="text-xs font-bold uppercase tracking-wide text-navy underline-offset-2 hover:underline"
        >
          {archived ? "Back to active leads" : "Show archived"}
        </Link>
      </div>
      <p className="mt-1 text-sm text-text-mid">
        {archived
          ? "Leads you archived, newest first. Unarchive one to move it back to the main list. Nothing here is erased."
          : "Everyone who submitted the Contact form, completed the Root Cause Assessment, or filled the WhatsApp form, newest first — including anyone who never sent the WhatsApp message. Archive a lead to hide it from this list; it is kept and can be unarchived."}
      </p>

      <div className="mt-8 space-y-4">
        {leads.length === 0 && (
          <p className="text-sm text-text-mid">{archived ? "No archived leads." : "No leads yet."}</p>
        )}

        {leads.map((lead) => (
          <div
            key={`${lead.source}-${lead.row.id}`}
            className="rounded-xl border border-navy/10 bg-white p-5 shadow-sm"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <span
                  className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide ${
                    lead.source === "contact"
                      ? "bg-navy/10 text-navy"
                      : lead.source === "whatsapp"
                        ? "bg-green/15 text-green"
                        : "bg-amber/20 text-amber-dark"
                  }`}
                >
                  {SOURCE_LABEL[lead.source]}
                </span>
                <h2 className="mt-1.5 font-serif text-lg text-navy">
                  {lead.source === "contact" ? lead.row.full_name : lead.row.name}
                </h2>
                <p className="text-xs text-text-light">
                  {formatDate(lead.createdAt)}
                  {lead.row.deleted_at && <> · Archived {formatDate(lead.row.deleted_at)}</>}
                </p>
              </div>
              <div className="flex gap-2">
                <a
                  href={whatsappHrefFor(lead.row.phone)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-sm bg-amber px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-navy hover:opacity-90"
                >
                  WhatsApp {lead.row.phone}
                </a>
                <form action={archived ? unarchiveLead : archiveLead}>
                  <input type="hidden" name="source" value={lead.source} />
                  <input type="hidden" name="id" value={lead.row.id} />
                  {archived ? (
                    <button
                      type="submit"
                      className="rounded-sm border border-navy/30 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-navy hover:bg-navy/5"
                    >
                      Unarchive
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="rounded-sm border border-red-300 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-red-600 hover:bg-red-50"
                    >
                      Archive
                    </button>
                  )}
                </form>
              </div>
            </div>

            {lead.source === "contact" ? (
              <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
                <Field label="Condition" value={lead.row.condition} />
                <Field label="Consultation Type" value={lead.row.consultation_type} />
                <Field label="City / Country" value={lead.row.city_country} />
                {lead.row.email && <Field label="Email" value={lead.row.email} />}
                {lead.row.heard_from && <Field label="Heard From" value={lead.row.heard_from} />}
                {lead.row.message && (
                  <div className="sm:col-span-2">
                    <dt className="text-xs font-semibold uppercase tracking-wide text-text-mid">Message</dt>
                    <dd className="mt-0.5 text-navy">{lead.row.message}</dd>
                  </div>
                )}
              </dl>
            ) : lead.source === "whatsapp" ? (
              <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
                <Field label="Problem" value={lead.row.problem} />
                <Field label="City / Country" value={lead.row.location} />
                <Field label="Enquiry Type" value={KIND_LABEL[lead.row.kind] ?? lead.row.kind} />
                {lead.row.plan_label && <Field label="Plan" value={lead.row.plan_label} />}
                {lead.row.page_path && <Field label="From Page" value={lead.row.page_path} />}
              </dl>
            ) : (
              <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
                <Field label="Concern" value={lead.row.concern} />
                <Field label="Duration" value={lead.row.duration} />
                <Field label="Previous Treatment" value={lead.row.prior_treatment} />
                <Field label="Impact" value={lead.row.impact} />
                <Field label="Preference" value={lead.row.preference} />
              </dl>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs font-semibold uppercase tracking-wide text-text-mid">{label}</dt>
      <dd className="mt-0.5 text-navy">{value}</dd>
    </div>
  );
}
