/**
 * Delivery address for the standalone medicine-courier payment (owner Q10).
 * Shared by the form (client) and create-courier-order (server) so both
 * apply the same rule. Courier is India-only (patients abroad receive a
 * prescription), so a 6-digit PIN code is required.
 */
export const COURIER_ADDRESS_MAX = 300;
export const COURIER_ADDRESS_ERROR =
  "Please enter your full delivery address, including the 6-digit PIN code.";

/** Returns the cleaned address, or null if it is too short, too long or has no PIN code. */
export function normalizeCourierAddress(value: string): string | null {
  const address = value.replace(/\s+/g, " ").trim();
  if (address.length < 15 || address.length > COURIER_ADDRESS_MAX) return null;
  if (!/(^|\D)\d{6}(\D|$)/.test(address)) return null;
  return address;
}

/** Razorpay notes allow at most 256 characters per value, so long addresses are split in two. */
export function addressToNotes(address: string): Record<string, string> {
  return address.length <= 250
    ? { address_1: address }
    : { address_1: address.slice(0, 250), address_2: address.slice(250) };
}

export function addressFromNotes(notes: unknown): string {
  if (!notes || Array.isArray(notes) || typeof notes !== "object") return "";
  const n = notes as Record<string, unknown>;
  const a = typeof n.address_1 === "string" ? n.address_1 : "";
  const b = typeof n.address_2 === "string" ? n.address_2 : "";
  return (a + b).trim();
}
