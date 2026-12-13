/**
 * Plan catalogue shown on the Billing page. These are the prices from the
 * WACRM design spec; payments are not wired up yet, so every paid CTA on
 * the page is disabled ("Coming soon"). Change prices here only.
 */
export type PlanId = "starter" | "pro" | "enterprise";
export type BillingCycle = "monthly" | "quarterly" | "yearly";

export interface Plan {
  id: PlanId;
  /** Monthly price in rupees; 0 = free. */
  monthlyInr: number;
  /** Free messaging credits per YEAR (shown pro rata for each cycle). */
  freeCredits?: number;
  unlimited?: boolean;
}

export const PLANS: ReadonlyArray<Plan> = [
  { id: "starter", monthlyInr: 0 },
  { id: "pro", monthlyInr: 917, freeCredits: 12000 },
  { id: "enterprise", monthlyInr: 1999, unlimited: true },
];

export const CREDIT_PRICE_INR = 0.2;
export const CYCLES: ReadonlyArray<BillingCycle> = ["monthly", "quarterly", "yearly"];
