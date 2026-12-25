/**
 * Phone checks shared by the website's forms (audit P0-08 / P0-09:
 * the contact form accepted "12" as a phone number).
 * Indian numbers: 10 digits starting 6-9, with an optional +91 / 91 / 0
 * prefix. International: 8 to 15 digits (E.164 range).
 */
export function digitsOnly(value: string): string {
  return value.replace(/\D/g, "");
}

export function normalizeIndianMobile(value: string): string | null {
  let d = digitsOnly(value);
  if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
  else if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  return /^[6-9]\d{9}$/.test(d) ? d : null;
}

export function isValidInternationalPhone(value: string): boolean {
  const d = digitsOnly(value);
  return d.length >= 8 && d.length <= 15;
}

/**
 * Phone check for the payment forms (25 Dec 2026, owner Q83: save numbers
 * with the country code, not every patient is Indian). A number that
 * starts with "+" (other than +91) is treated as international; anything
 * else must be a valid Indian mobile. Returns the number in one standard
 * form ("+91XXXXXXXXXX" or "+<country><number>"), or null if invalid.
 */
export function normalizePayerPhone(value: string): string | null {
  const trimmed = value.trim();
  if (trimmed.startsWith("+") && !trimmed.replace(/\s|-/g, "").startsWith("+91")) {
    return isValidInternationalPhone(trimmed) ? `+${digitsOnly(trimmed)}` : null;
  }
  const indian = normalizeIndianMobile(trimmed);
  return indian ? `+91${indian}` : null;
}

export const PAYER_PHONE_ERROR =
  "Please enter a valid 10-digit mobile number (outside India, start with + and your country code).";
