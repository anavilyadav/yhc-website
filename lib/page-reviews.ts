/**
 * Real "Last reviewed" dates (owner Q30, 25 Dec 2026). Pages used to show
 * today's date on every visit, which is a false freshness claim. Now a
 * page shows a review date only when Dr T P Yadav and Dr Anavil Yadav
 * have actually read it and signed it off. Add a line here when they do:
 *
 *   "/skin-diseases": "2027-01-12",
 *
 * Key = the page's path. Value = the review date (YYYY-MM-DD). A page
 * with no entry shows no date. Later this can move to the admin panel
 * (owner Q44) as a "Mark as reviewed today" button.
 */
export const PAGE_REVIEW_DATES: Record<string, string> = {};

export function getReviewDate(path: string): string | null {
  const iso = PAGE_REVIEW_DATES[path];
  if (!iso) return null;
  const date = new Date(`${iso}T00:00:00+05:30`);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "Asia/Kolkata",
  });
}
