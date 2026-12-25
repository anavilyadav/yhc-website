"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/supabase/auth-server";

/**
 * Leads are archived, never erased (owner Q88): "Archive" sets
 * deleted_at = now(), "Unarchive" clears it. The DB allows authenticated
 * admins to update only the deleted_at column (migration 0036).
 */
const LEAD_TABLES = {
  contact: "contact_submissions",
  assessment: "assessment_submissions",
  whatsapp: "whatsapp_leads",
} as const;

function leadTarget(formData: FormData): { table: string; id: string } | null {
  const source = String(formData.get("source") ?? "");
  const id = String(formData.get("id") ?? "");
  if (!id || !(source in LEAD_TABLES)) return null;
  return { table: LEAD_TABLES[source as keyof typeof LEAD_TABLES], id };
}

export async function archiveLead(formData: FormData) {
  const { supabase } = await requireAdmin();
  const target = leadTarget(formData);
  if (!target) return;

  await supabase
    .from(target.table)
    .update({ deleted_at: new Date().toISOString() })
    .eq("id", target.id)
    .is("deleted_at", null);

  revalidatePath("/admin/leads");
}

export async function unarchiveLead(formData: FormData) {
  const { supabase } = await requireAdmin();
  const target = leadTarget(formData);
  if (!target) return;

  await supabase.from(target.table).update({ deleted_at: null }).eq("id", target.id);

  revalidatePath("/admin/leads");
}
