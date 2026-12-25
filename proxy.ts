import { NextResponse, type NextRequest } from "next/server";
import { siteConfig } from "@/lib/site-config";
import { updateSession } from "@/lib/supabase/middleware";

const productionHost = new URL(siteConfig.url).hostname;

/**
 * Vercel gives every deploy its own *.vercel.app URL in addition to the
 * production domain — including preview deploys from open PRs. Those
 * URLs serve the exact same pages/canonical tags as production, so if
 * Google finds one before DNS is pointed at yadavhomeoclinic.com, it can
 * index it as a separate, confusing entry. This blocks indexing on any
 * host other than the real production domain, with no Vercel dashboard
 * configuration required.
 *
 * Also refreshes the Supabase Auth session and gates /admin/* behind
 * login (see lib/supabase/middleware.ts) — the admin panel for the
 * videos/settings/gallery_photos tables added in this session.
 *
 * Next 16 renamed the `middleware.ts` file convention to `proxy.ts` (and
 * the exported function to `proxy`); the behaviour is unchanged. Proxy
 * always runs on the Node.js runtime, so no `runtime` export is allowed.
 */
export async function proxy(request: NextRequest) {
  const vercelAppRedirect = redirectVercelAppToProductionDomain(request);
  if (vercelAppRedirect) return vercelAppRedirect;

  // Case-sensitive on purpose: next.config.ts's redirects() matched this
  // path case-INSENSITIVELY, which meant the real /appointment page
  // (lowercase) was matching its own "/Appointment → /appointment" rule
  // and redirecting to itself in an infinite loop — a live production
  // bug on the site's actual booking/payment page. String equality here
  // only ever matches the exact capitalised legacy path.
  if (request.nextUrl.pathname === "/Appointment") {
    const url = request.nextUrl.clone();
    url.pathname = "/appointment";
    return NextResponse.redirect(url, 308);
  }

  const response = await updateSession(request);

  // Read the host from the Host header (as the redirect below does), not
  // only from nextUrl: proxy runs on Node, where nextUrl's hostname may not
  // be the public domain. A wrong value here would noindex the live site.
  if (requestHost(request) !== productionHost || request.nextUrl.pathname.startsWith("/admin")) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }

  return response;
}

/**
 * The production deployment is also reachable in full at its
 * *.vercel.app alias (e.g. yhc-website-iota.vercel.app). The noindex
 * header above keeps it out of search, but visitors and shared links
 * still land on a second copy of the site. On the PRODUCTION deployment
 * only, page requests on any *.vercel.app host are sent permanently to
 * the real domain, same path and query.
 *
 * Deliberately left alone:
 * - preview/development deployments (VERCEL_ENV !== "production"), which
 *   must keep working on their own *.vercel.app URLs;
 * - /api/* and anything that isn't GET/HEAD — Razorpay callbacks,
 *   webhooks, form posts and Server Actions may target the vercel.app
 *   host, and a redirect would drop or break them.
 */
function redirectVercelAppToProductionDomain(request: NextRequest) {
  if (process.env.VERCEL_ENV !== "production") return null;
  if (request.method !== "GET" && request.method !== "HEAD") return null;

  const { pathname, search } = request.nextUrl;
  if (pathname === "/api" || pathname.startsWith("/api/")) return null;

  if (!requestHost(request).endsWith(".vercel.app")) return null;

  // Fold the legacy /Appointment redirect into the same hop.
  // Path and query are assigned separately (not new URL(path, base)) so a
  // path like "//evil.example" can never turn into a different host.
  const target = new URL(siteConfig.url);
  target.pathname = pathname === "/Appointment" ? "/appointment" : pathname;
  target.search = search;
  return NextResponse.redirect(target, 308);
}

/** Public host of this request: Host header first, lowercased, no port. */
function requestHost(request: NextRequest) {
  return (request.headers.get("host") ?? request.nextUrl.host).toLowerCase().replace(/:\d+$/, "");
}

export const config = {
  matcher: "/((?!_next/static|_next/image|favicon.ico).*)",
};
