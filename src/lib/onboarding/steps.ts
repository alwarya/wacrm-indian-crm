// The new-user setup journey (/onboarding): one step at a time, saved
// after every step so the owner can stop and continue later. Only what
// is needed to go live on day one is asked; no documents.

import { parseIndianMobile } from '@/lib/leads/indian-mobile'

export const ONBOARDING_STEPS = ['business', 'shop', 'whatsapp', 'catalogue', 'reminders', 'golive'] as const
export type OnboardingStep = (typeof ONBOARDING_STEPS)[number]

/** Steps the owner may skip and come back to. */
export const OPTIONAL_STEPS: ReadonlySet<OnboardingStep> = new Set(['catalogue', 'reminders'])

export const BUSINESS_TYPES = [
  'kirana', 'clothes', 'mobile', 'medical', 'hardware', 'salon', 'clinic', 'food', 'wholesale', 'other',
] as const
export type BusinessType = (typeof BUSINESS_TYPES)[number]

export const UI_LANGS = ['en', 'hi', 'mr'] as const
export type UiLang = (typeof UI_LANGS)[number]

/** Language Kakaji uses with the shop's customers. */
export const REPLY_LANGS = ['en', 'hi', 'hl', 'mr'] as const
export type ReplyLang = (typeof REPLY_LANGS)[number]

export const REMINDER_PREFS = ['off', 'after_3_days', 'after_7_days'] as const
export type ReminderPref = (typeof REMINDER_PREFS)[number]

export const MAX_CATALOGUE_ITEMS = 10

export interface CatalogueItem {
  name: string
  /** Rupees; null when the owner left the price empty. */
  price: number | null
}

export interface OnboardingData {
  business?: { type: BusinessType; otherText?: string | null }
  shop?: { shopName: string; ownerName: string; city: string }
  whatsapp?: { number: string; replyLang: ReplyLang }
  catalogue?: { items: CatalogueItem[] }
  reminders?: { pref: ReminderPref }
}

export interface OnboardingProgress {
  data: OnboardingData
  doneSteps: OnboardingStep[]
  skippedSteps: OnboardingStep[]
  completedAt: string | null
}

export function emptyProgress(): OnboardingProgress {
  return { data: {}, doneSteps: [], skippedSteps: [], completedAt: null }
}

export function isOnboardingStep(v: unknown): v is OnboardingStep {
  return typeof v === 'string' && (ONBOARDING_STEPS as readonly string[]).includes(v)
}

/** 1-based position, for "Step 2 of 6". */
export function stepNumber(step: OnboardingStep): number {
  return ONBOARDING_STEPS.indexOf(step) + 1
}

/** First step that is neither done nor skipped; the go-live step when all are. */
export function resumeStep(p: Pick<OnboardingProgress, 'doneSteps' | 'skippedSteps'>): OnboardingStep {
  return (
    ONBOARDING_STEPS.find((s) => !p.doneSteps.includes(s) && !p.skippedSteps.includes(s)) ?? 'golive'
  )
}

/** Error keys are looked up in the onboarding copy (errors.*). */
export type FieldErrors = Record<string, string>

export type StepValidation<T> = { ok: true; value: T } | { ok: false; errors: FieldErrors }

function text(v: unknown, max: number): string {
  return typeof v === 'string' ? v.trim().replace(/\s+/g, ' ').slice(0, max + 1) : ''
}

function looksLikeName(v: string, max: number): boolean {
  return v.length >= 2 && v.length <= max && /\p{L}/u.test(v) && !/https?:|www\.|[<>]/i.test(v)
}

/**
 * Validate one step's answers from the browser. Returns clean values to
 * save, or error keys per field. Pure, so the same rules run in the page
 * and in the API.
 */
export function validateStep(step: OnboardingStep, input: unknown): StepValidation<unknown> {
  const raw = (input && typeof input === 'object' ? input : {}) as Record<string, unknown>
  const errors: FieldErrors = {}
  switch (step) {
    case 'business': {
      const type = raw.type
      if (typeof type !== 'string' || !(BUSINESS_TYPES as readonly string[]).includes(type)) {
        return { ok: false, errors: { type: 'pickBusiness' } }
      }
      const otherText = type === 'other' ? text(raw.otherText, 40) : ''
      if (type === 'other' && !looksLikeName(otherText, 40)) return { ok: false, errors: { otherText: 'otherText' } }
      return { ok: true, value: { type, otherText: otherText || null } }
    }
    case 'shop': {
      const shopName = text(raw.shopName, 80)
      const ownerName = text(raw.ownerName, 60)
      const city = text(raw.city, 40)
      if (!looksLikeName(shopName, 80)) errors.shopName = 'shopName'
      if (!looksLikeName(ownerName, 60)) errors.ownerName = 'ownerName'
      if (!looksLikeName(city, 40)) errors.city = 'city'
      if (Object.keys(errors).length) return { ok: false, errors }
      return { ok: true, value: { shopName, ownerName, city } }
    }
    case 'whatsapp': {
      const national = parseIndianMobile(typeof raw.number === 'string' ? raw.number : '')
      if (!national) errors.number = 'number'
      const replyLang = raw.replyLang
      if (typeof replyLang !== 'string' || !(REPLY_LANGS as readonly string[]).includes(replyLang)) {
        errors.replyLang = 'replyLang'
      }
      if (Object.keys(errors).length) return { ok: false, errors }
      return { ok: true, value: { number: `+91${national}`, replyLang } }
    }
    case 'catalogue': {
      const list = Array.isArray(raw.items) ? raw.items : []
      const items: CatalogueItem[] = []
      list.slice(0, MAX_CATALOGUE_ITEMS + 1).forEach((it, i) => {
        const r = (it && typeof it === 'object' ? it : {}) as Record<string, unknown>
        const name = text(r.name, 80)
        const priceRaw = typeof r.price === 'number' ? String(r.price) : text(r.price, 12).replace(/[₹,\s]/g, '')
        if (!name && !priceRaw) return // an empty row is ignored
        if (!looksLikeName(name, 80)) errors[`items.${i}.name`] = 'itemName'
        let price: number | null = null
        if (priceRaw) {
          const n = Number(priceRaw)
          if (!Number.isFinite(n) || n < 0 || n > 10_000_000) errors[`items.${i}.price`] = 'itemPrice'
          else price = Math.round(n * 100) / 100
        }
        items.push({ name, price })
      })
      if (items.length > MAX_CATALOGUE_ITEMS) errors.items = 'tooManyItems'
      if (items.length === 0) errors.items = 'noItems'
      if (Object.keys(errors).length) return { ok: false, errors }
      return { ok: true, value: { items } }
    }
    case 'reminders': {
      const pref = raw.pref
      if (typeof pref !== 'string' || !(REMINDER_PREFS as readonly string[]).includes(pref)) {
        return { ok: false, errors: { pref: 'pickReminder' } }
      }
      return { ok: true, value: { pref } }
    }
    case 'golive':
      return { ok: true, value: {} }
  }
}

/** Apply a saved or skipped step to the progress (pure). */
export function applyStep(
  p: OnboardingProgress,
  step: OnboardingStep,
  outcome: { skipped: true } | { skipped: false; value: unknown },
): OnboardingProgress {
  const next: OnboardingProgress = {
    data: { ...p.data },
    doneSteps: p.doneSteps.filter((s) => s !== step),
    skippedSteps: p.skippedSteps.filter((s) => s !== step),
    completedAt: p.completedAt,
  }
  if (outcome.skipped) {
    next.skippedSteps.push(step)
  } else {
    if (step !== 'golive') (next.data as Record<string, unknown>)[step] = outcome.value
    next.doneSteps.push(step)
  }
  const order = (a: OnboardingStep, b: OnboardingStep) => stepNumber(a) - stepNumber(b)
  next.doneSteps.sort(order)
  next.skippedSteps.sort(order)
  return next
}

/** All required steps done (optional ones done or skipped). */
export function readyToGoLive(p: Pick<OnboardingProgress, 'doneSteps' | 'skippedSteps'>): boolean {
  return ONBOARDING_STEPS.filter((s) => s !== 'golive').every(
    (s) => p.doneSteps.includes(s) || (OPTIONAL_STEPS.has(s) && p.skippedSteps.includes(s)),
  )
}
