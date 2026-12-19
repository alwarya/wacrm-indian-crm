import { SITE } from "@/lib/pricing/config";

/**
 * Savings calculator on the landing page's pricing section.
 * Compares only the monthly markup: Meta's own conversation charge is the
 * same with every provider, so it is left out on both sides.
 */
export const CHAT_STEPS = [500, 1000, 2500, 5000, 10000] as const;
export const DEFAULT_CHATS = 1000;

/** Typical other WhatsApp CRM: ₹2,499 a month plus ₹0.35 per chat. */
export const OTHER_BASE_INR = 2499;
export const OTHER_PAISE_PER_CHAT = 35;
/** FolloUp Dukaan plan: ₹499 a month + GST, nothing per chat. GST is left out on both sides. */
export const FOLLOUP_FLAT_INR: number = SITE.plans[1].monthlyInr;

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

/** Share of the other CRM's bill that FolloUp saves, rounded: 5,000 chats -> 88. */
export function savingPercent(chats: number): number {
  const s = savingsFor(chats);
  return Math.round((s.monthly / s.other) * 100);
}

/** Plan prices shown in the pricing table (before GST), from src/lib/pricing/config.ts. Yearly = 12 x monthly. */
export const PLANS = SITE.plans.map((p) => ({ name: p.name, monthly: p.monthlyInr, yearly: p.yearlyInr }));

/** Referral: ₹50 flat per shop on its first paid monthly payment, up to ₹600 when it pays yearly. */
export const REFERRAL_PER_SHOP_INR: number = SITE.referral.perShopInr;
/** @deprecated The referral is no longer monthly; kept for init.ts. Same as REFERRAL_PER_SHOP_INR. */
export const REFERRAL_MONTHLY_INR: number = REFERRAL_PER_SHOP_INR;
export const REFERRAL_YEARLY_MAX_INR: number = SITE.referral.perShopYearlyMaxInr;
export const REFERRAL_SHOP_STEPS = [1, 5, 10, 20] as const;
export const DEFAULT_REFERRAL_SHOPS = 10;

/** What a referrer earns in total for `shops` shops on monthly plans (₹50 once each). Name kept for init.ts. */
export function referralMonthly(shops: number): number {
  return shops * REFERRAL_PER_SHOP_INR;
}
