/**
 * Forwards one lead row to the clinic's Google Sheet via the Apps Script
 * web app (GOOGLE_SHEET_WEBHOOK_URL). Shared by the WhatsApp details form
 * (/api/leads) and the contact form (/api/contact) so every website lead
 * lands in the same sheet. Returns true only when the script answers "ok"
 * (it replies 200 even for a wrong secret, so the body is what counts).
 */
export async function forwardToGoogleSheet(row: Record<string, string>): Promise<boolean> {
  const url = process.env.GOOGLE_SHEET_WEBHOOK_URL;
  if (!url) return false;

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ ...row, secret: process.env.GOOGLE_SHEET_WEBHOOK_SECRET ?? "" }),
      signal: AbortSignal.timeout(5000),
      redirect: "follow",
    });
    return res.ok && (await res.text()).trim() === "ok";
  } catch (error) {
    console.error("Google Sheet forward failed:", error instanceof Error ? error.message : error);
    return false;
  }
}

export function sheetTimestamp(): string {
  return new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
}
