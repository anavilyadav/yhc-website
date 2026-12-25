import { createServerClient } from "@supabase/ssr";
import type { SupabaseClient, User } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

/**
 * Cookie-aware Supabase client for the admin panel's Server Components and
 * Server Actions — knows who is logged in (unlike lib/supabase/server.ts's
 * clients, which never persist a session). Used only under app/admin/.
 */
export async function createAuthClient() {
  if (!supabaseUrl || !supabaseAnonKey) return null;

  const cookieStore = await cookies();

  return createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
        } catch {
          // Called from a Server Component render, not a Server Action —
          // proxy.ts (via lib/supabase/middleware.ts) already refreshes the
          // session on every request, so this is safe to ignore.
        }
      },
    },
  });
}

/**
 * Why an admin check failed. "check-unavailable" means the database's
 * is_admin() function couldn't be called — normally because migration
 * 0036_admin_allowlist_soft_delete.sql hasn't been applied yet. Every
 * failure means NO admin access (fail closed).
 */
export type AdminDenyReason = "unconfigured" | "signed-out" | "not-admin" | "check-unavailable";

export type AdminSession =
  | { ok: true; supabase: SupabaseClient; user: User }
  | { ok: false; reason: AdminDenyReason; email: string | null };

/**
 * Who is signed in, and are they on the admin allow-list
 * (public.admin_users, checked by the security-definer rpc is_admin()).
 * A signed-in account is NOT enough: only allow-listed accounts get
 * admin access. Memoised per request so the layout and page share one
 * check. Never throws or redirects — see requireAdmin() for that.
 */
export const getAdminSession = cache(async (): Promise<AdminSession> => {
  const supabase = await createAuthClient();
  if (!supabase) return { ok: false, reason: "unconfigured", email: null };

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, reason: "signed-out", email: null };

  const { data, error } = await supabase.rpc("is_admin");
  if (error) return { ok: false, reason: "check-unavailable", email: user.email ?? null };
  if (data !== true) return { ok: false, reason: "not-admin", email: user.email ?? null };

  return { ok: true, supabase, user };
});

/**
 * For the top of every admin Server Action: returns the signed-in admin's
 * client, or redirects away. Signed-out → /admin/login; signed in but not
 * an admin (or the check is unavailable) → /admin, where the layout shows
 * why and offers Sign Out. Not /admin/login for signed-in users: proxy
 * sends signed-in visitors from /admin/login back to /admin.
 */
export async function requireAdmin(): Promise<{ supabase: SupabaseClient; user: User }> {
  const session = await getAdminSession();
  if (session.ok) return { supabase: session.supabase, user: session.user };
  if (session.reason === "unconfigured") redirect("/admin/login?error=unconfigured");
  if (session.reason === "signed-out") redirect("/admin/login");
  redirect("/admin");
}
