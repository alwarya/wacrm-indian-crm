// ============================================================
// FolloUp pricing and offer facts: the ONE file every price comes from.
//
// Read by:
//   - the landing page data (src/components/landing/v2/savings.ts)
//   - the app's checkout, billing and /pricing pages (src/lib/billing/plans.ts)
//   - the referral reward (src/lib/referrals/reward.ts)
//   - Kaka's knowledge (src/lib/kaka/knowledge.ts)
//
// Today the live site (SITE) and what checkout charges (CHECKOUT) are not
// the same. Both live here so the difference is visible in one place;
// priceConflicts() lists it and the tests pin that list. When the owner
// confirms the final prices, set CHECKOUT from SITE (or the other way
// round) and the conflict list becomes empty.
//
// A fact that is not confirmed yet is null. Kaka then says he will
// confirm that one topic and offers a person. Never fill a null with a
// guess.
// ============================================================

export interface SitePlan {
  id: 'muft' | 'dukaan' | 'badi_dukaan'
  /** Name exactly as the pricing table shows it. */
  name: 'Muft' | 'Dukaan' | 'Badi Dukaan'
  monthlyInr: number
  /** 0 for the free plan. */
  yearlyInr: number
}

/** Plans and referral as the live folloup.in pricing table shows them (since 18 Dec 2026, PR #83). */
export const SITE = {
  plans: [
    { id: 'muft', name: 'Muft', monthlyInr: 0, yearlyInr: 0 },
    { id: 'dukaan', name: 'Dukaan', monthlyInr: 499, yearlyInr: 4990 },
    { id: 'badi_dukaan', name: 'Badi Dukaan', monthlyInr: 999, yearlyInr: 9990 },
  ] as const satisfies ReadonlyArray<SitePlan>,
  referral: {
    /** Rupees a month to the referrer for each referred shop on a monthly plan. */
    perShopPerMonthInr: 50,
    /** Most a referrer gets for one referred shop on a yearly plan. */
    perShopYearlyMaxInr: 600,
  },
} as const

export interface CheckoutPlan {
  id: 'starter' | 'pro' | 'enterprise'
  /** Monthly price in rupees; 0 = free. */
  monthlyInr: number
  /** Free messaging credits per YEAR (shown pro rata for each cycle). */
  freeCredits?: number
  unlimited?: boolean
  /** Team members (including the owner); undefined = no limit. */
  maxMembers?: number
}

/**
 * What the app's checkout charges TODAY. Kept as it is until the owner
 * confirms final prices, because changing it changes what customers pay.
 */
export const CHECKOUT = {
  plans: [
    { id: 'starter', monthlyInr: 0, maxMembers: 2 },
    { id: 'pro', monthlyInr: 999, freeCredits: 12000, maxMembers: 5 },
    { id: 'enterprise', monthlyInr: 1999, unlimited: true },
  ] as ReadonlyArray<CheckoutPlan>,
  /** Rupees per messaging credit. */
  creditPriceInr: 0.2,
  /** Share of a referred business's FIRST payment the referrer gets back as
   *  credits. The database grants it (referral_cashback_percent() in
   *  migration 081); keep the two equal. */
  referralCashbackPercent: 20,
} as const

/**
 * Facts still to be confirmed by the owner. Each null keeps Kaka in
 * "I'll confirm" mode for that topic only.
 */
export const PENDING_FACTS: {
  /** What each site plan includes, per plan id. */
  planFeatures: Record<SitePlan['id'], string[] | null>
  /** Whether site prices include GST. */
  pricesIncludeGst: boolean | null
  /** How WhatsApp/Meta message charges are billed, in one plain line. */
  messageCharges: string | null
  /** How and when the referral reward is paid (cash, UPI, credit; monthly…). */
  referralPayout: string | null
  /** When the team answers chats, e.g. "Mon–Sat, 10 am – 7 pm IST". */
  supportHours: string | null
} = {
  planFeatures: { muft: null, dukaan: null, badi_dukaan: null },
  pricesIncludeGst: null,
  messageCharges: null,
  referralPayout: null,
  supportHours: null,
}

/** Plain-English list of where checkout and the live site disagree. Empty = no conflict. */
export function priceConflicts(): string[] {
  const out: string[] = []
  const sitePaid = SITE.plans.filter((p) => p.monthlyInr > 0).map((p) => p.monthlyInr)
  const checkoutPaid = CHECKOUT.plans.filter((p) => p.monthlyInr > 0).map((p) => p.monthlyInr)
  if (JSON.stringify(sitePaid) !== JSON.stringify(checkoutPaid)) {
    out.push(`Monthly prices: site ${sitePaid.map((n) => `₹${n}`).join(' / ')}, checkout ${checkoutPaid.map((n) => `₹${n}`).join(' / ')}`)
  }
  const siteNames = SITE.plans.map((p) => p.id).join(',')
  const checkoutNames = CHECKOUT.plans.map((p) => p.id).join(',')
  if (siteNames !== 'muft,dukaan,badi_dukaan' || checkoutNames !== siteNames) {
    out.push(`Plan names: site Muft / Dukaan / Badi Dukaan, checkout Starter / Pro / Enterprise`)
  }
  if (CHECKOUT.creditPriceInr > 0) {
    out.push(`Per-chat charge: checkout ₹${CHECKOUT.creditPriceInr} a credit, site shows none`)
  }
  if (CHECKOUT.referralCashbackPercent > 0) {
    out.push(
      `Referral: site ₹${SITE.referral.perShopPerMonthInr} a shop a month (up to ₹${SITE.referral.perShopYearlyMaxInr} yearly), app ${CHECKOUT.referralCashbackPercent}% of the first payment as credit`,
    )
  }
  return out
}
