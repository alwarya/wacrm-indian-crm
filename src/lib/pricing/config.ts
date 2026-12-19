// ============================================================
// FolloUp pricing and offer facts: the ONE file every price comes from.
//
// Read by:
//   - the landing page data (src/components/landing/v2/savings.ts)
//   - the app's checkout, billing and /pricing pages (src/lib/billing/*)
//   - the referral page (src/app/(dashboard)/invite, src/lib/referrals)
//   - Kaka's knowledge (src/lib/kaka/knowledge.ts)
//
// Source: the owner's final facts of 19 Dec 2026. Site prices won; the
// old checkout prices (₹999 / ₹1,999), the 20 paise a chat charge and
// the 20% referral credit are gone. Nothing here may be added to
// without the owner's word.
//
// A feature with live: false is promised on the owner's list but not
// working in the product yet. Kaka never promises it; he says he will
// confirm. The UI shows it only where the owner's plan list is shown.
// ============================================================

/** Text in the three languages the pricing is shown in. hi and mr fall back to en. */
export interface Text3 {
  en: string
  hi: string
  mr: string
}

export interface PlanFeature {
  text: Text3
  /**
   * False when the product does not do this yet. Kaka must not promise
   * it until the owner confirms it is live.
   */
  live: boolean
}

export type SitePlanId = 'free' | 'dukaan' | 'badi_dukaan'
/** Plan ids stored in the database (accounts.plan_id, payments.plan_id). */
export type CheckoutPlanId = 'starter' | 'pro' | 'enterprise'

export interface SitePlan {
  id: SitePlanId
  /** The id the database and checkout use for this plan. */
  checkoutId: CheckoutPlanId
  /** Name exactly as every page shows it. */
  name: 'Free' | 'Dukaan' | 'Badi Dukaan'
  /** Rupees a month before GST; 0 for Free. */
  monthlyInr: number
  /** Rupees for 12 months paid upfront, before GST: 12 x monthly, no discount. */
  yearlyInr: number
  forWho: Text3
  features: ReadonlyArray<PlanFeature>
}

const f = (en: string, hi: string, mr: string, live = true): PlanFeature => ({ text: { en, hi, mr }, live })

/** Trial length for new accounts, in days (migration 076 starts it). */
export const TRIAL_DAYS = 15
/** Customer chats a trial includes. The app counts them as the 100 welcome credits (migration 076). */
export const TRIAL_CHATS = 100

/** Staff logins besides the owner, per plan (owner, 19 Dec 2026). Free has no number yet. */
export const STAFF_LOGINS = { dukaan: 5, badi_dukaan: 10 } as const

/** Plans, exactly as the owner set them on 19 Dec 2026. */
export const SITE = {
  plans: [
    {
      id: 'free',
      checkoutId: 'starter',
      name: 'Free',
      monthlyInr: 0,
      yearlyInr: 0,
      forWho: {
        en: '15 days free trial. No card required. For demo and trial only.',
        hi: '15 दिन का फ़्री ट्रायल। कार्ड नहीं चाहिए। सिर्फ़ डेमो और ट्रायल के लिए।',
        mr: '15 दिवसांची मोफत ट्रायल. कार्ड लागत नाही. फक्त डेमो आणि ट्रायलसाठी.',
      },
      features: [
        f('1 WhatsApp number', '1 WhatsApp नंबर', '1 WhatsApp नंबर'),
        f('Kaka auto replies', 'काका के ऑटो जवाब', 'काकांची ऑटो उत्तरे'),
        f('Customer enquiry handling', 'ग्राहकों की पूछताछ का जवाब', 'ग्राहकांच्या चौकशीला उत्तर'),
        f('Basic catalogue', 'बेसिक कैटलॉग', 'बेसिक कॅटलॉग'),
        f('Follow-up reminders', 'फ़ॉलो-अप रिमाइंडर', 'फॉलो-अप रिमाइंडर'),
        f('Payment reminders', 'पेमेंट रिमाइंडर', 'पेमेंट रिमाइंडर', false),
        f('Up to 100 customer chats in trial', 'ट्रायल में 100 ग्राहक चैट तक', 'ट्रायलमध्ये 100 ग्राहक चॅटपर्यंत'),
      ],
    },
    {
      id: 'dukaan',
      checkoutId: 'pro',
      name: 'Dukaan',
      monthlyInr: 499,
      yearlyInr: 499 * 12,
      forWho: {
        en: 'For single shop owners.',
        hi: 'एक दुकान वालों के लिए।',
        mr: 'एका दुकानाच्या मालकांसाठी.',
      },
      features: [
        f('1 WhatsApp number', '1 WhatsApp नंबर', '1 WhatsApp नंबर'),
        f('Kaka answers customer enquiries day and night', 'काका दिन-रात ग्राहकों की पूछताछ का जवाब देते हैं', 'काका दिवस-रात्र ग्राहकांच्या चौकशीला उत्तर देतात'),
        f('Follow-up reminders', 'फ़ॉलो-अप रिमाइंडर', 'फॉलो-अप रिमाइंडर'),
        f('Polite payment reminders', 'विनम्र पेमेंट रिमाइंडर', 'नम्र पेमेंट रिमाइंडर', false),
        f('Catalogue and order enquiries', 'कैटलॉग और ऑर्डर की पूछताछ', 'कॅटलॉग आणि ऑर्डरची चौकशी'),
        f('Customer list up to 2,000 contacts', '2,000 ग्राहकों तक की लिस्ट', '2,000 ग्राहकांपर्यंत यादी'),
        f('Up to 5 staff logins', '5 स्टाफ़ लॉगिन तक', '5 स्टाफ लॉगिनपर्यंत'),
        f('Broadcast to opted-in customers only', 'सिर्फ़ हाँ कहने वाले ग्राहकों को ब्रॉडकास्ट', 'फक्त होकार दिलेल्या ग्राहकांना ब्रॉडकास्ट'),
        f('Basic reports', 'बेसिक रिपोर्ट', 'बेसिक रिपोर्ट', false),
        f('Self setup with Kaka guidance', 'काका की मदद से ख़ुद सेटअप', 'काकांच्या मदतीने स्वतः सेटअप'),
      ],
    },
    {
      id: 'badi_dukaan',
      checkoutId: 'enterprise',
      name: 'Badi Dukaan',
      monthlyInr: 999,
      yearlyInr: 999 * 12,
      forWho: {
        en: 'For bigger shops, schools, clinics and businesses with more customers.',
        hi: 'बड़ी दुकानों, स्कूलों, क्लिनिकों और ज़्यादा ग्राहकों वाले बिज़नेस के लिए।',
        mr: 'मोठी दुकाने, शाळा, क्लिनिक आणि जास्त ग्राहक असलेल्या व्यवसायांसाठी.',
      },
      features: [
        f('Everything in Dukaan', 'Dukaan की हर सुविधा', 'Dukaan मधील सर्व सुविधा'),
        f('Customer list up to 10,000 contacts', '10,000 ग्राहकों तक की लिस्ट', '10,000 ग्राहकांपर्यंत यादी'),
        f('Up to 10 staff logins', '10 स्टाफ़ लॉगिन तक', '10 स्टाफ लॉगिनपर्यंत'),
        f('Priority support', 'प्राथमिकता से सपोर्ट', 'प्राधान्याने सपोर्ट'),
        f('Free setup help from our team', 'हमारी टीम से फ़्री सेटअप मदद', 'आमच्या टीमकडून मोफत सेटअप मदत'),
        f('Advanced follow-up and payment reminder flows', 'एडवांस फ़ॉलो-अप और पेमेंट रिमाइंडर फ़्लो', 'प्रगत फॉलो-अप आणि पेमेंट रिमाइंडर फ्लो', false),
        f('Better reports', 'बेहतर रिपोर्ट', 'चांगले रिपोर्ट', false),
      ],
    },
  ] as const satisfies ReadonlyArray<SitePlan>,
  referral: {
    /** Rupees, once, when a referred shop makes its first paid monthly payment. */
    perShopInr: 50,
    /** Most a referrer gets for one referred shop that pays yearly upfront. */
    perShopYearlyMaxInr: 600,
    /** Day of the next month the payout goes to the referrer's bank account or UPI. */
    payoutDayOfMonth: 7,
    /** Below this the balance carries forward to the next month. */
    minPayoutInr: 200,
  },
} as const

/** GST: prices never include it. */
export const GST = {
  /** Prices on every page are before GST. */
  included: false,
  /**
   * Rate checkout adds when GST is charged. NOT in the owner's facts:
   * 18% is the usual rate for software services and needs her CA's
   * confirmation. Checkout charges it only once FolloUp's own GSTIN is
   * set (BUSINESS.gstin); until then it shows GST as not charged.
   */
  ratePercent: 18,
} as const

/** WhatsApp message charges, in one place. */
export const MESSAGE_CHARGES = {
  /** FolloUp charges nothing per chat. */
  perChatInr: 0,
  /** Kaka's replies inside the 24 hour customer window are part of the plan. */
  repliesInWindowIncluded: true,
  /** Meta's template or marketing message charges, if any, are extra at cost, with no FolloUp markup. */
  metaChargesAtCost: true,
  /**
   * The owner wants Meta's charge shown before a broadcast is sent. The
   * product does not show it yet, so Kaka doesn't promise that part.
   */
  metaChargeShownBeforeSendingLive: false,
} as const

/** Support hours. */
export const SUPPORT = {
  kakaHours: { en: '24 x 7 on WhatsApp', hi: 'WhatsApp पर 24 x 7', mr: 'WhatsApp वर 24 x 7' } satisfies Text3,
  humanHours: {
    en: 'Monday to Saturday, 10 AM to 7 PM IST',
    hi: 'सोमवार से शनिवार, सुबह 10 से शाम 7 बजे (IST)',
    mr: 'सोमवार ते शनिवार, सकाळी 10 ते संध्याकाळी 7 (IST)',
  } satisfies Text3,
  sunday: {
    en: 'On Sunday you can leave a WhatsApp message; a person replies on the next working day.',
    hi: 'रविवार को WhatsApp पर मैसेज छोड़ दीजिए; अगले कामकाजी दिन टीम जवाब देगी।',
    mr: 'रविवारी WhatsApp वर मेसेज ठेवा; पुढच्या कामाच्या दिवशी टीम उत्तर देईल.',
  } satisfies Text3,
} as const

/**
 * After the 15-day trial (owner's answer, 19 Dec 2026): the Free plan stays
 * open with Free's own features; Dukaan and Badi Dukaan features lock.
 * In the app that means broadcasts lock (planAllows in billing/plans.ts),
 * and Kaka's auto replies keep running until the 100 trial chats are used.
 */
export const AFTER_TRIAL: Text3 = {
  en: 'After the 15-day trial the Free plan stays open: the inbox, catalogue, follow-up reminders and Kaka\'s auto replies keep working until the 100 trial chats are used; then auto replies pause and you can still reply by hand. Broadcasts and other Dukaan or Badi Dukaan features need a paid plan.',
  hi: '15 दिन के ट्रायल के बाद Free प्लान चालू रहता है: इनबॉक्स, कैटलॉग, फ़ॉलो-अप रिमाइंडर और काका के ऑटो जवाब 100 ट्रायल चैट पूरे होने तक चलते हैं; उसके बाद ऑटो जवाब रुक जाते हैं और आप ख़ुद जवाब दे सकते हैं। ब्रॉडकास्ट और Dukaan या Badi Dukaan की दूसरी सुविधाओं के लिए पेड प्लान चाहिए।',
  mr: '15 दिवसांच्या ट्रायलनंतर Free प्लॅन चालू राहतो: इनबॉक्स, कॅटलॉग, फॉलो-अप रिमाइंडर आणि काकांची ऑटो उत्तरे 100 ट्रायल चॅट संपेपर्यंत चालतात; त्यानंतर ऑटो उत्तरे थांबतात आणि तुम्ही स्वतः उत्तर देऊ शकता. ब्रॉडकास्ट आणि Dukaan किंवा Badi Dukaan च्या इतर सुविधांसाठी पेड प्लॅन लागतो.',
}

/** Other terms the owner set. */
export const TERMS = {
  setupFeeInr: 0,
  /** Cancel any time; access runs to the end of the period already paid for. */
  cancelAnytime: true,
  /** Plans are prepaid: 1 month, or 12 months upfront. */
  cycles: ['monthly', 'yearly'] as const,
} as const

/**
 * Referral rules that are on the owner's list but not working in the
 * product yet. Until they are, Kaka only says he will confirm the
 * referral payout, and the referral page says payouts start soon.
 */
export const REFERRAL_LIVE = {
  /** Cash to bank or UPI on the 7th, with the ₹200 minimum and carry forward. */
  cashPayout: false,
  /** Taking the reward back when the referred payment is refunded. */
  reversalOnRefund: false,
} as const

export interface CheckoutPlan {
  id: CheckoutPlanId
  /** The site plan this checkout plan sells. */
  siteId: SitePlanId
  name: SitePlan['name']
  /** Rupees a month before GST; 0 = free. */
  monthlyInr: number
  /**
   * Team members (including the owner) the app lets the account invite;
   * undefined = no limit. Owner + STAFF_LOGINS staff: Dukaan 6, Badi
   * Dukaan 11. Free keeps the app's earlier 2 until the owner gives a
   * number; Kaka doesn't quote it.
   */
  maxMembers?: number
}

/** What checkout sells, read straight from SITE so the two can't drift. */
export const CHECKOUT = {
  plans: SITE.plans.map((p) => ({
    id: p.checkoutId,
    siteId: p.id,
    name: p.name,
    monthlyInr: p.monthlyInr,
    maxMembers: p.checkoutId === 'starter' ? 2 : 1 + STAFF_LOGINS[p.id === 'badi_dukaan' ? 'badi_dukaan' : 'dukaan'],
  })) as ReadonlyArray<CheckoutPlan>,
  /** No per-chat charge. */
  creditPriceInr: 0,
  /** No referral credit; the referral is cash (SITE.referral). */
  referralCashbackPercent: 0,
} as const

/** A site plan by either of its ids. */
export function sitePlan(id: SitePlanId | CheckoutPlanId): SitePlan {
  return SITE.plans.find((p) => p.id === id || p.checkoutId === id) ?? SITE.plans[0]
}

/** Text in a locale, falling back to English. */
export function text3(t: Text3, locale: string): string {
  return locale === 'hi' || locale === 'mr' ? t[locale] : t.en
}

/** Where checkout and the site disagree. Empty means none. */
export function priceConflicts(): string[] {
  const out: string[] = []
  for (const s of SITE.plans) {
    const c = CHECKOUT.plans.find((p) => p.siteId === s.id)
    if (!c) out.push(`Checkout has no ${s.name} plan`)
    else if (c.monthlyInr !== s.monthlyInr) out.push(`${s.name}: site ₹${s.monthlyInr}, checkout ₹${c.monthlyInr}`)
    if (s.yearlyInr !== s.monthlyInr * 12) out.push(`${s.name}: yearly is not 12 months' price`)
  }
  if (CHECKOUT.creditPriceInr !== MESSAGE_CHARGES.perChatInr) out.push('Per-chat charge in checkout')
  if (CHECKOUT.referralCashbackPercent !== 0) out.push('Referral credit in checkout')
  return out
}
