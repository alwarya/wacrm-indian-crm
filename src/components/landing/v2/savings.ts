/**
 * Savings calculator on the landing page's pricing section.
 * Compares only the monthly markup: Meta's own conversation charge is the
 * same with every provider, so it is left out on both sides.
 */
export const CHAT_STEPS = [500, 1000, 2500, 5000, 10000] as const;
export const DEFAULT_CHATS = 5000;

/** Typical other WhatsApp CRM: ₹2,499 a month plus ₹0.35 per chat. */
export const OTHER_BASE_INR = 2499;
export const OTHER_PAISE_PER_CHAT = 35;
/** FolloUp Dukaan plan: ₹499 a month flat, nothing per chat. */
export const FOLLOUP_FLAT_INR = 499;

export type Savings = { other: number; folloup: number; monthly: number; yearly: number };

export function savingsFor(chats: number): Savings {
  const other = Math.round(OTHER_BASE_INR + (chats * OTHER_PAISE_PER_CHAT) / 100);
  const folloup = FOLLOUP_FLAT_INR;
  const monthly = other - folloup;
  return { other, folloup, monthly, yearly: monthly * 12 };
}

/** Indian digit grouping with a rupee sign: 45000 -> "₹45,000". */
export function inr(n: number): string {
  return "₹" + n.toLocaleString("en-IN");
}
