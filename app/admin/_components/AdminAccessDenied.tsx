import Link from "next/link";
import { signOut } from "@/app/admin/actions";
import type { AdminDenyReason } from "@/lib/supabase/auth-server";

const MESSAGES: Record<AdminDenyReason, { title: string; body: string }> = {
  "signed-out": {
    title: "Please sign in",
    body: "Your admin session has ended. Sign in again to continue.",
  },
  "not-admin": {
    title: "This account doesn't have admin access",
    body: "You're signed in, but this account isn't on the clinic's admin list. Sign out and sign in with the clinic's admin account.",
  },
  "check-unavailable": {
    title: "Admin access can't be checked right now",
    body: "The website couldn't confirm admin access with the database, so the admin pages are locked. If this is a new deploy, the database update (migration 0036) needs to be applied first. Otherwise try again in a few minutes.",
  },
  unconfigured: {
    title: "Admin is not configured",
    body: "The website's Supabase settings are missing on this deploy.",
  },
};

/**
 * Shown instead of any admin page when the visitor isn't a signed-in,
 * allow-listed admin (or the check failed). Fails closed: no admin data
 * or forms render. Sign Out is a Server Action, so it can clear the
 * session cookie (a Server Component render can't).
 */
export function AdminAccessDenied({ reason, email }: { reason: AdminDenyReason; email: string | null }) {
  const message = MESSAGES[reason];

  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-cream-bg px-5 py-16">
      <div className="w-full max-w-md rounded-xl border border-navy/10 bg-white p-8 shadow-sm">
        <h1 className="font-serif text-xl text-navy">{message.title}</h1>
        <p className="mt-3 text-sm leading-relaxed text-text-mid">{message.body}</p>
        {email && <p className="mt-3 text-xs text-text-light">Signed in as {email}</p>}
        {reason === "signed-out" ? (
          <Link
            href="/admin/login"
            className="mt-6 block w-full rounded-sm bg-amber px-4 py-2.5 text-center text-sm font-bold uppercase tracking-wide text-navy transition-opacity hover:opacity-90"
          >
            Sign In
          </Link>
        ) : (
          <form action={signOut} className="mt-6">
            <input type="hidden" name="reason" value={reason} />
            <button
              type="submit"
              className="w-full rounded-sm bg-amber px-4 py-2.5 text-sm font-bold uppercase tracking-wide text-navy transition-opacity hover:opacity-90"
            >
              Sign Out
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
