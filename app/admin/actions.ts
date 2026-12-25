"use server";

import { redirect } from "next/navigation";
import { createAuthClient } from "@/lib/supabase/auth-server";

/**
 * Login errors are passed to /admin/login as fixed codes, never as raw
 * Supabase messages — the login page shows fixed text for each code
 * (app/admin/login/page.tsx), so nothing attacker-typed can appear there.
 */
export async function signIn(formData: FormData) {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  const supabase = await createAuthClient();
  if (!supabase) redirect("/admin/login?error=unconfigured");

  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) redirect("/admin/login?error=invalid");

  // A correct password isn't enough: the account must be on the admin
  // allow-list (public.admin_users). Fail closed if the check itself errors
  // (e.g. migration 0036 not applied yet) and don't keep the session.
  const { data: isAdmin, error: checkError } = await supabase.rpc("is_admin");
  if (checkError || isAdmin !== true) {
    await supabase.auth.signOut();
    redirect(`/admin/login?error=${checkError ? "check-unavailable" : "not-admin"}`);
  }

  redirect("/admin");
}

const SIGN_OUT_REASONS = new Set(["not-admin", "check-unavailable"]);

export async function signOut(formData?: FormData) {
  const supabase = await createAuthClient();
  if (supabase) await supabase.auth.signOut();

  const reason = String(formData?.get("reason") ?? "");
  redirect(SIGN_OUT_REASONS.has(reason) ? `/admin/login?error=${reason}` : "/admin/login");
}
