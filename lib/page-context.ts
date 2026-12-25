/**
 * Small, non-personal facts about the current page, worked out from its
 * path alone. Used by the GA4 click/scroll trackers (page_type, P2 plan
 * §D1) and by the WhatsApp "Ref" code (owner Q84, 25 Dec 2026).
 */

/**
 * Category pages served by app/[slug] — mirrors the slugs in
 * lib/data/disease-page-content.ts (those modules import Supabase, so it can't be
 * pulled into client code). An unknown one-segment path is treated as a
 * disease page, because app/[slug] serves those too.
 */
const CATEGORY_SLUGS = new Set([
  "skin-diseases",
  "autoimmune-diseases",
  "cancer",
  "renal-diseases",
  "genetic-diseases",
  "autism",
  "nervous-system-disease",
  "childrens-health",
  "womens-health",
  "mens-health",
  "respiratory-diseases",
  "digestive-diseases",
  "hormonal-diseases",
  "mental-health",
  "joint-bone-diseases",
  "heart-cardiac-support",
  "sexual-health",
]);

const STATIC_PAGE_TYPES: Record<string, string> = {
  about: "about",
  appointment: "appointment",
  "booking-confirmed": "appointment",
  "online-consultation": "appointment",
  "international-patients": "appointment",
  "medicine-shipping": "appointment",
  contact: "contact",
  faq: "faq",
  "homeopathy-faq": "faq",
  blog: "blog",
  cities: "city",
  "our-doctors": "doctor",
  "homeopathy-clinic-jagatpura-jaipur": "location",
  "homeopathy-doctor-jaipur": "location",
  "root-cause-assessment": "assessment",
  "patient-stories": "stories",
  "diet-lifestyle-guide": "guide",
  "privacy-policy": "legal",
  "terms-of-use": "legal",
  "medical-disclaimer": "legal",
};

function segments(pathname: string): string[] {
  return pathname.split(/[?#]/)[0].split("/").filter(Boolean);
}

export function pageTypeFor(pathname: string): string {
  const seg = segments(pathname);
  if (seg.length === 0) return "home";
  const first = seg[0];
  if (first === "admin") return "admin";
  if (STATIC_PAGE_TYPES[first]) return STATIC_PAGE_TYPES[first];
  if (CATEGORY_SLUGS.has(first)) return seg.length === 1 ? "category" : "disease";
  return seg.length === 1 ? "disease" : "other";
}

/** Short codes for the non-condition pages; staff see these in the WhatsApp message. */
const PAGE_CODES: Record<string, string> = {
  about: "ABOUT",
  appointment: "APPT",
  "booking-confirmed": "PAID",
  "online-consultation": "ONLINE",
  "international-patients": "INTL",
  "medicine-shipping": "SHIP",
  contact: "CONTACT",
  faq: "FAQ",
  "homeopathy-faq": "HFAQ",
  blog: "BLOG",
  cities: "CITY",
  "our-doctors": "DOC",
  "homeopathy-clinic-jagatpura-jaipur": "JGP",
  "homeopathy-doctor-jaipur": "JPR",
  "root-cause-assessment": "RCA",
  "patient-stories": "STORY",
  "diet-lifestyle-guide": "DIET",
  "privacy-policy": "LEGAL",
  "terms-of-use": "LEGAL",
  "medical-disclaimer": "LEGAL",
};

/** Condition codes that read better than the automatic ones. */
const CONDITION_CODES: Record<string, string> = {
  vitiligo: "VIT",
  psoriasis: "PSO",
  eczema: "ECZ",
  asthma: "AST",
  autism: "AUT",
  "down-syndrome": "DS",
  "cerebral-palsy": "CP",
  "skin-diseases": "SKIN",
  "autoimmune-diseases": "AUTOIM",
  cancer: "CANCER",
  "renal-diseases": "KIDNEY",
  "genetic-diseases": "GENETIC",
  "nervous-system-disease": "NERVE",
  "childrens-health": "CHILD",
  "womens-health": "WOMEN",
  "mens-health": "MEN",
  "respiratory-diseases": "RESP",
  "digestive-diseases": "DIGEST",
  "hormonal-diseases": "HORMONE",
  "mental-health": "MIND",
  "joint-bone-diseases": "JOINT",
  "heart-cardiac-support": "HEART",
  "sexual-health": "SH",
};

/** e.g. "vitiligo-treatment-jaipur" → "vitiligo"; "homeopathy-for-piles" → "piles". */
function conditionStem(slug: string): string {
  return slug
    .replace(/^homeopath(y|ic)-(for-|treatment-for-)?/, "")
    .replace(/-(homeopathy|homeopathic)?-?(treatment|doctor|clinic)?-?(in-)?jaipur$/, "")
    .replace(/-(treatment|homeopathy)$/, "");
}

function autoCode(stem: string): string {
  const words = stem.split("-").filter(Boolean);
  if (words.length === 0) return "PAGE";
  const code =
    words.length === 1
      ? words[0].length <= 4
        ? words[0]
        : words[0].slice(0, 3)
      : words.map((w) => w[0]).join("");
  return code.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 7) || "PAGE";
}

/**
 * Page/condition part of the Ref code: "VIT" for the vitiligo page, "HOME"
 * for "/", "BLOG" for any blog post. Derived from the path only.
 */
export function pageRefCode(pathname: string): string {
  const seg = segments(pathname);
  if (seg.length === 0) return "HOME";
  const first = seg[0];
  if (PAGE_CODES[first]) return PAGE_CODES[first];
  const last = seg[seg.length - 1];
  const stem = conditionStem(last);
  return CONDITION_CODES[last] ?? CONDITION_CODES[stem] ?? autoCode(stem);
}

/**
 * Where the visit came from, read only from the CURRENT page's utm_source
 * (nothing is remembered between pages — storing it before consent is on
 * legal hold, Q78). Only a fixed list of short codes can come out, never
 * free text from the URL; anything else is "WEB".
 */
const SOURCE_CODES: Record<string, string> = {
  gbp: "GBP",
  google_business: "GBP",
  google_business_profile: "GBP",
  gmb: "GBP",
  instagram: "IG",
  ig: "IG",
  facebook: "FB",
  fb: "FB",
  youtube: "YT",
  yt: "YT",
  justdial: "JD",
  practo: "PRACTO",
};

export function sourceRefCode(search: string): string {
  let source = "";
  try {
    source = new URLSearchParams(search).get("utm_source")?.trim().toLowerCase() ?? "";
  } catch {
    source = "";
  }
  return SOURCE_CODES[source] ?? "WEB";
}

/** "VIT-WEB", "JGP-GBP", "HOME-WEB" … */
export function refCodeFor(pathname: string, search = ""): string {
  return `${pageRefCode(pathname)}-${sourceRefCode(search)}`;
}
