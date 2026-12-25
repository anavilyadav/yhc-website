import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

/**
 * Origin of the clinic's own Supabase project, taken from the env so the
 * project ref isn't hard-coded. Browsers only ever load gallery photos
 * from it (<img> in PhotoEmbed.tsx); no client code talks to Supabase
 * directly — every query runs on the server — so it is NOT in
 * connect-src.
 */
function supabaseOrigin(): string | null {
  try {
    return process.env.NEXT_PUBLIC_SUPABASE_URL ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).origin : null;
  } catch {
    return null;
  }
}

/**
 * Content-Security-Policy, built from a grep of every external origin the
 * site actually loads (P2_SECURITY_AND_TRACKING_PLAN.md §A4, 25 Dec):
 * - GA4 gtag (GoogleAnalytics.tsx): googletagmanager.com script, beacons
 *   to *.google-analytics.com / *.analytics.google.com (region1 etc.).
 * - Razorpay Checkout (lib/razorpay-client.ts): checkout.js script and
 *   its iframe. Razorpay publishes no official host list, so the hosts
 *   here are NOT VERIFIED — a TEST-mode payment must be walked with
 *   DevTools open before this is ever enforced.
 * - Google Maps embeds (ClinicLocationCard.tsx) → frame www.google.com.
 * - YouTube embeds (VideoEmbed, RelatedVideosGallery, PageVideo) and
 *   thumbnails from img.youtube.com / i.ytimg.com.
 * - Fonts come from next/font (self-hosted at build), so font-src 'self'.
 *
 * No nonces: they force dynamic rendering and switch off the ISR this
 * site relies on, so script-src needs 'unsafe-inline' for Next's inline
 * flight scripts and the GA init <Script>. JSON-LD blocks are data and
 * are unaffected.
 *
 * Sent as Content-Security-Policy-REPORT-ONLY: browsers log violations
 * to the console but block nothing. There is no report-uri on purpose
 * (no storage for reports yet). `upgrade-insecure-requests` is left out
 * because browsers ignore it in Report-Only mode; add it when enforcing.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com https://checkout.razorpay.com`,
  "style-src 'self' 'unsafe-inline'",
  [
    "img-src 'self' data: blob:",
    "https://img.youtube.com https://i.ytimg.com",
    "https://*.google-analytics.com https://*.googletagmanager.com",
    "https://*.razorpay.com",
    supabaseOrigin(),
  ]
    .filter(Boolean)
    .join(" "),
  "font-src 'self'",
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://api.razorpay.com https://lumberjack.razorpay.com",
  "frame-src https://www.google.com https://www.youtube-nocookie.com https://www.youtube.com https://api.razorpay.com https://checkout.razorpay.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  // Report-Only until a clean console on every page type (incl. a Razorpay
  // TEST payment, a Maps iframe, a YouTube embed and GA after consent);
  // then rename the key to "Content-Security-Policy" to enforce.
  { key: "Content-Security-Policy-Report-Only", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Nothing legitimately frames this site; X-Frame-Options enforces that
  // today, while frame-ancestors above is only reported.
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // No page uses camera, microphone or geolocation (grep, 25 Dec).
  // payment=() is deliberately NOT set: the Razorpay iframe may use the
  // Payment Request API.
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  // Two years. No includeSubDomains/preload until every subdomain of
  // yadavhomeoclinic.com is confirmed to serve HTTPS.
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
];

const nextConfig: NextConfig = {
  // Don't advertise "X-Powered-By: Next.js".
  poweredByHeader: false,
  // Explicit, not just Next's default — every canonical, sitemap entry,
  // JSON-LD url/@id and internal link in this codebase is written without
  // a trailing slash, so this must stay false or every one of those goes
  // back to redirecting against itself.
  trailingSlash: false,
  images: {
    // Patient-story video thumbnails pulled directly from YouTube's own
    // CDN (img.youtube.com/vi/{id}/hqdefault.jpg) for the video gallery.
    remotePatterns: [{ protocol: "https", hostname: "img.youtube.com" }],
    // Techeve audit (17 Sept 2026): serve AVIF first, falling back to
    // WebP, for every image the built-in optimizer touches (next/image
    // picks whichever the requesting browser supports via Accept header).
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      {
        // The July sitemap doc planned a standalone /gallery/ page that
        // was never built (PROJECT_TITAN_MASTER_REFERENCE.md, Section
        // 3.2, open question). /patient-stories already has a full photo
        // + video gallery (VideoGallery component), so rather than split
        // the same content across two URLs, /gallery/ is treated as an
        // alias — closes the "genuinely missing page" gap without a
        // duplicate, thinner page competing with it for the same intent.
        source: "/gallery",
        destination: "/patient-stories",
        permanent: false,
      },
      // The /Appointment (capitalised) redirect used to live here, but
      // next.config.ts's redirects() matches case-INSENSITIVELY — it was
      // also matching the real, lowercase /appointment and redirecting it
      // to itself in an infinite loop. Moved to proxy.ts (formerly middleware.ts), which does
      // an exact case-sensitive string comparison instead.
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Plan §A4: admin pages show lead names and phone numbers — never let
      // a browser or shared proxy cache them.
      { source: "/admin/:path*", headers: [{ key: "Cache-Control", value: "private, no-store" }] },
      { source: "/admin", headers: [{ key: "Cache-Control", value: "private, no-store" }] },
    ];
  },
};

export default nextConfig;
