/**
 * Indian mobile numbers for the home-page lead box.
 *
 * Accepts what people actually type: "98765 43210", "+91 98765-43210",
 * "09876543210", "919876543210". Returns the 10-digit national number,
 * or null when it is not a valid Indian mobile (must start with 6-9).
 */
export function parseIndianMobile(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  if (raw.length > 32) return null;
  if (/[^\d\s()+\-.]/.test(raw)) return null;
  let digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  if (!/^[6-9]\d{9}$/.test(digits)) return null;
  // All one digit (9999999999) is never a real number.
  if (/^(\d)\1{9}$/.test(digits)) return null;
  return digits;
}

/** E.164 form, e.g. +919876543210. */
export function toE164India(national: string): string {
  return `+91${national}`;
}
