import { CHECKOUT, type CheckoutPlan } from '@/lib/pricing/config'

/**
 * Plan catalogue used by checkout, Billing and /pricing. The prices live
 * in src/lib/pricing/config.ts (CHECKOUT), the one file for every price.
 */
export type PlanId = "starter" | "pro" | "enterprise";
export type BillingCycle = "monthly" | "quarterly" | "yearly";

export type Plan = CheckoutPlan & { id: PlanId }

export const PLANS: ReadonlyArray<Plan> = CHECKOUT.plans as ReadonlyArray<Plan>;

export const CREDIT_PRICE_INR: number = CHECKOUT.creditPriceInr;
export const CYCLES: ReadonlyArray<BillingCycle> = ["monthly", "quarterly", "yearly"];

/** Credits every new account starts with (granted by migration 076). */
export const WELCOME_CREDITS = 100;
/** Length of the Pro trial for new accounts, in days (migration 076). */
export const TRIAL_DAYS = 15;
/** Below this balance the app shows a low-credit warning. */
export const LOW_CREDIT_THRESHOLD = 50;
