// ============================================================
// Kaka's knowledge config — the ONE place for every fact Kaka may
// tell a shop owner on FolloUp's own WhatsApp number: prices, offers,
// referral terms, features and limits.
//
// Rules for editing:
//   - Kaka never states a price, discount, offer or feature that is
//     not written here. The reply guard (guardrails.ts) blocks any
//     rupee amount in an AI answer that this file does not contain.
//   - A fact that still needs the owner's confirmation is left out or
//     set to null. Kaka then says he will confirm and offers a human.
//   - Prices, the referral reward and the facts still to be confirmed
//     come from src/lib/pricing/config.ts, the one file every price in
//     the app comes from (landing, checkout, Kaka). Change them there.
// ============================================================

import { PENDING_FACTS, SITE } from '@/lib/pricing/config'

export interface KakaPlan {
  id: 'muft' | 'dukaan' | 'badi_dukaan'
  /** Name exactly as the live pricing table shows it. */
  name: string
  monthlyInr: number
  /** Yearly price in rupees; null when the plan has no yearly price. */
  yearlyInr: number | null
}

export interface KakaFeature {
  id: string
  /** One plain English line. The AI may translate it; it must not add to it. */
  fact: string
}

export interface KakaKnowledge {
  /** Bump when facts change, so old sessions can be told prices changed. */
  version: string
  persona: {
    /** Name Kaka introduces himself with, in English letters and in Devanagari. */
    name: string
    nameDevanagari: string
    brand: string
    website: string
    signupUrl: string
  }
  pricing: {
    /** Where these numbers were taken from, for whoever edits this file. */
    source: string
    plans: KakaPlan[]
    /** Whether listed prices include GST. null = not confirmed: Kaka says he'll confirm. */
    includesGst: boolean | null
    /** What each plan includes, per plan. null = not confirmed yet. */
    planInclusions: Record<KakaPlan['id'], string[] | null>
    /** WhatsApp/Meta message charges wording. null = not confirmed. */
    messageCharges: string | null
  }
  referral: {
    /** Rupees a month the referrer gets for each referred shop on a monthly plan. */
    perShopPerMonthInr: number
    /** Most a referrer gets for one referred shop on a yearly plan. */
    perShopYearlyMaxInr: number
    /** How and when it is paid. null = not confirmed. */
    payout: string | null
  }
  /** Active discounts / coupons / festival offers. Empty = none. */
  offers: Array<{ id: string; fact: string; validUntil: string | null }>
  features: KakaFeature[]
  /** Things FolloUp does NOT do or has limits on. Kaka states these plainly. */
  limits: KakaFeature[]
  whatsappSafety: KakaFeature[]
  broadcastRules: KakaFeature[]
  demo: KakaFeature[]
  onboarding: { steps: string[]; note: string }
  handoff: {
    /** When the team replies. null = not confirmed: Kaka says "soon", no hours. */
    replyHours: string | null
  }
}

export const KAKA_KNOWLEDGE: KakaKnowledge = {
  version: '2026-12-19',
  persona: {
    name: 'Kaka',
    nameDevanagari: 'काका',
    brand: 'FolloUp',
    website: 'https://folloup.in',
    signupUrl: 'https://folloup.in/signup',
  },
  pricing: {
    source: 'src/lib/pricing/config.ts (SITE): the live folloup.in pricing table.',
    plans: SITE.plans.map((p) => ({
      id: p.id,
      name: p.name,
      monthlyInr: p.monthlyInr,
      yearlyInr: p.monthlyInr === 0 ? null : p.yearlyInr,
    })),
    includesGst: PENDING_FACTS.pricesIncludeGst,
    planInclusions: PENDING_FACTS.planFeatures,
    messageCharges: PENDING_FACTS.messageCharges,
  },
  referral: {
    perShopPerMonthInr: SITE.referral.perShopPerMonthInr,
    perShopYearlyMaxInr: SITE.referral.perShopYearlyMaxInr,
    payout: PENDING_FACTS.referralPayout,
  },
  offers: [],
  features: [
    { id: 'inbox', fact: 'One shared WhatsApp inbox for the owner and staff, with roles.' },
    { id: 'ai_reply', fact: 'AI replies to customer enquiries in Hindi, Marathi, English or Hinglish, any time of day.' },
    { id: 'voice_photo', fact: 'Reads voice notes and product photos from customers and shows them as text.' },
    { id: 'followups', fact: 'Follow-up tasks and a "Start My Day" list so no enquiry or quote is forgotten.' },
    { id: 'quote_chase', fact: 'Quotes sent in chat get a follow-up date so the owner remembers to chase them.' },
    { id: 'payments', fact: 'Send a UPI payment link in chat and see a list of who still owes money. A customer saying "paid" is flagged for the owner to confirm.' },
    { id: 'invoices', fact: 'GST invoices and quotations (proforma) made from the shop\'s own product list.' },
    { id: 'catalogue', fact: 'A product and price list the AI uses to answer "how much is this?" from real prices.' },
    { id: 'broadcasts', fact: 'Send approved WhatsApp template messages to many opted-in customers at once.' },
    { id: 'pipelines', fact: 'Track each customer deal from enquiry to payment.' },
    { id: 'lead_source', fact: 'QR codes and links that show which poster or ad brought each customer.' },
    { id: 'handoff', fact: 'When the AI is not sure, it hands the chat to the owner or staff with a short summary.' },
    { id: 'languages', fact: 'The app itself works in English, Hindi and Marathi.' },
  ],
  limits: [
    { id: 'ai_not_perfect', fact: 'The AI only answers from the shop\'s own details and price list. When unsure, it passes the chat to a person.' },
    { id: 'no_unofficial', fact: 'FolloUp never uses unofficial WhatsApp tools, QR-code web login or number scraping.' },
    { id: 'meta_approval', fact: 'Template messages need Meta\'s approval before they can be sent.' },
    { id: 'window_24h', fact: 'Free replies can be sent only within 24 hours of the customer\'s last message. After that, only approved templates can be sent.' },
    { id: 'existing_number', fact: 'A shop\'s existing WhatsApp Business app number can be connected, but this needs extra steps on Meta. The team will check this for each shop.' },
  ],
  whatsappSafety: [
    { id: 'official', fact: 'FolloUp uses Meta\'s official WhatsApp Business Cloud API, the method Meta itself provides for businesses.' },
    { id: 'ban_cause', fact: 'Numbers get blocked mainly for spam: messaging people who did not agree, or many customers reporting or blocking the number.' },
    { id: 'safeguards', fact: 'FolloUp respects STOP replies automatically, adds a STOP line to marketing templates, keeps a gap between broadcasts and warns when number quality drops.' },
    { id: 'no_guarantee', fact: 'No one can promise a number will never be blocked. Following the rules keeps the risk low.' },
  ],
  broadcastRules: [
    { id: 'opt_in', fact: 'Send marketing messages only to customers who agreed to get them.' },
    { id: 'templates', fact: 'Broadcasts use templates that Meta has approved.' },
    { id: 'stop', fact: 'Anyone who replies STOP is skipped in future broadcasts automatically.' },
    { id: 'gap', fact: 'FolloUp keeps a 24-hour gap between broadcasts to the same customer.' },
  ],
  demo: [
    { id: 'how', fact: 'On this chat Kaka shows a sample customer enquiry for the owner\'s type of shop and how it would be answered.' },
    { id: 'real_account', fact: 'For a live trial on the shop\'s own number, the owner signs up and connects their WhatsApp number.' },
  ],
  onboarding: {
    steps: [
      'Business type',
      'Shop name, owner name and city',
      'WhatsApp number and language',
      'Products or services (optional)',
      'Payment reminder preference (optional)',
      'Test message and go-live checklist',
    ],
    note: 'One step at a time on the phone. Progress is saved, so the owner can stop and continue later. No documents are needed on day one.',
  },
  handoff: {
    replyHours: PENDING_FACTS.supportHours,
  },
}

/** "2 months free" is only claimed when the yearly price really is ten months. */
export function yearlyMonthsFree(plan: KakaPlan): number | null {
  if (!plan.yearlyInr || plan.monthlyInr <= 0) return null
  const months = 12 - plan.yearlyInr / plan.monthlyInr
  return Number.isInteger(months) && months > 0 ? months : null
}

/** Every rupee amount Kaka may say: plan prices, referral numbers, offer amounts. */
export function allowedRupeeAmounts(k: KakaKnowledge = KAKA_KNOWLEDGE): Set<number> {
  const out = new Set<number>()
  for (const p of k.pricing.plans) {
    out.add(p.monthlyInr)
    if (p.yearlyInr != null) out.add(p.yearlyInr)
  }
  out.add(k.referral.perShopPerMonthInr)
  out.add(k.referral.perShopYearlyMaxInr)
  for (const o of k.offers) {
    for (const m of o.fact.matchAll(/₹\s?([\d,]+)/g)) out.add(Number(m[1].replace(/,/g, '')))
  }
  return out
}

/** Indian digit grouping: 4990 -> "4,990", 125000 -> "1,25,000". */
export function formatInr(n: number): string {
  return `₹${n.toLocaleString('en-IN')}`
}
