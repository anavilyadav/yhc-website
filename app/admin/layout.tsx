import Link from "next/link";
import type { Metadata } from "next";
import { getAdminSession } from "@/lib/supabase/auth-server";
import { signOut } from "@/app/admin/actions";
import { AdminAccessDenied } from "@/app/admin/_components/AdminAccessDenied";

export const metadata: Metadata = {
  title: "Admin | Yadav Homeo Clinic",
  robots: { index: false, follow: false },
};

const navLinks = [
  { label: "Dashboard", href: "/admin" },
  { label: "Leads", href: "/admin/leads" },
  { label: "Related Videos", href: "/admin/videos" },
  { label: "Photo Gallery", href: "/admin/photos" },
  { label: "Social Links", href: "/admin/settings" },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getAdminSession();

  // Signed-out visitors only ever reach the login page here — proxy.ts
  // (lib/supabase/middleware.ts) already redirects any other /admin/*
  // request to /admin/login before this layout runs. No nav chrome on
  // that page.
  if (!session.ok && (session.reason === "signed-out" || session.reason === "unconfigured")) {
    return <div className="min-h-screen bg-cream-bg">{children}</div>;
  }

  // Signed in, but not on the admin allow-list (or the check failed):
  // fail closed — no nav, no page content, just the reason and Sign Out.
  // Not a redirect to /admin/login: proxy sends signed-in users from
  // there back to /admin, which would loop.
  if (!session.ok) {
    return (
      <div className="min-h-screen bg-cream-bg">
        <AdminAccessDenied reason={session.reason} email={session.email} />
      </div>
    );
  }

  const { user } = session;

  return (
    <div className="min-h-screen bg-cream-bg">
      <header className="border-b border-navy/10 bg-navy">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3">
          <nav className="flex flex-wrap items-center gap-5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-cream/70 transition-colors hover:text-amber-light"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <span className="hidden text-xs text-cream/50 sm:inline">{user.email}</span>
            <form action={signOut}>
              <button
                type="submit"
                className="rounded-sm border border-amber/30 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-cream/80 hover:text-amber-light"
              >
                Sign Out
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-10">{children}</main>
    </div>
  );
}
