import { CHECKOUT, TRIAL_DAYS as TRIAL, TRIAL_CHATS, type CheckoutPlan } from '@/lib/pricing/config'

/**
 * Plan catalogue used by checkout, Billing and /pricing. The prices live
 * in src/lib/pricing/config.ts, the one file for every price. Plan ids
 * are the database ids: starter = Free, pro = Dukaan, enterprise = Badi Dukaan.
 */
export type PlanId = "starter" | "pro" | "enterprise";
/** quarterly is kept only to show older payments; it is no longer sold. */
export type BillingCycle = "monthly" | "quarterly" | "yearly";

export type Plan = CheckoutPlan & { id: PlanId }

export const PLANS: ReadonlyArray<Plan> = CHECKOUT.plans as ReadonlyArray<Plan>;

/** FolloUp charges nothing per chat. Kept at 0 so older credit maths reads as free. */
export const CREDIT_PRICE_INR: number = CHECKOUT.creditPriceInr;
/** Cycles on sale: 1 month, or 12 months paid upfront. */
export const CYCLES: ReadonlyArray<BillingCycle> = ["monthly", "yearly"];

/** Free trial chats every new account starts with (the welcome credits of migration 076). */
export const WELCOME_CREDITS = TRIAL_CHATS;
/** Length of the trial for new accounts, in days (migration 076). */
export const TRIAL_DAYS = TRIAL;
/** Below this many trial chats left the app shows a warning. */
export const LOW_CREDIT_THRESHOLD = 50;

/** Name every page shows for a plan id (Free, Dukaan, Badi Dukaan). */
export function planName(id: string | null | undefined): string {
  return PLANS.find((p) => p.id === id)?.name ?? PLANS[0].name;
}

/** Features some plans don't include. */
export type PlanFeatureKey = "broadcasts";

/**
 * Plans that include each feature. Free (starter) does not list
 * broadcasts, so after the 15-day trial a Free shop can't send them;
 * during the trial the account counts as Dukaan (pro) and can.
 */
const FEATURE_PLANS: Record<PlanFeatureKey, ReadonlyArray<PlanId>> = {
  broadcasts: ["pro", "enterprise"],
};

/** Whether the plan in force (trial counts as Dukaan) includes a feature. */
export function planAllows(plan: PlanId, feature: PlanFeatureKey): boolean {
  return FEATURE_PLANS[feature].includes(plan);
}
