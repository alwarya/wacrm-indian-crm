/** UPI VPA (virtual payment address) helpers, e.g. `sharma@okhdfcbank`. */

const VPA_REGEX = /^[a-zA-Z0-9._-]{2,64}@[a-zA-Z][a-zA-Z0-9.-]{1,63}$/;

/** Trims and lower-cases a VPA. Returns '' for empty input. */
export function normalizeUpiId(raw: string | null | undefined): string {
  return (raw ?? '').trim().toLowerCase();
}

export function isValidUpiId(raw: string | null | undefined): boolean {
  return VPA_REGEX.test(normalizeUpiId(raw));
}

export interface UpiLinkInput {
  upiId: string;
  payeeName: string;
  amount: number;
  note?: string;
}

/** Builds a `upi://pay` deep link. Throws when the VPA is invalid. */
export function buildUpiLink({ upiId, payeeName, amount, note }: UpiLinkInput): string {
  const vpa = normalizeUpiId(upiId);
  if (!isValidUpiId(vpa)) throw new Error('Invalid UPI ID');
  const am = Number.isFinite(amount) && amount > 0 ? amount.toFixed(2) : '1.00';
  return (
    `upi://pay?pa=${encodeURIComponent(vpa)}` +
    `&pn=${encodeURIComponent(payeeName)}` +
    `&am=${am}&cu=INR&tn=${encodeURIComponent(note || 'Payment')}`
  );
}
