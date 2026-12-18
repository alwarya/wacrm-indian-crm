import type { SupabaseClient } from '@supabase/supabase-js'
import { parseDeferral } from './deferral'

// ============================================================
// What a customer's reply means for the shop's follow-ups.
//
// Called by the WhatsApp webhook for every inbound message (after voice
// notes are transcribed and photos described). Two things, both quiet
// bookkeeping that never messages the customer and never moves a deal
// stage:
//
//   - "not now, March" on a chased quote moves that quote's follow-up
//     (and the deal's next follow-up date) to March.
//   - "payment done" or a payment screenshot from someone who owes the
//     shop flags their pending payment "customer says paid", so staff
//     can confirm it with one tap. Never marked paid automatically.
// ============================================================

/** A customer saying they've paid (English, Hinglish, Hindi). */
const PAID_TEXT =
  /\b(paid|payment\s+(done|sent|kar\s*diya|kardiya|ho\s*gaya|hogaya|kiya)|pay\s+(kar\s*diya|kardiya|ho\s*gaya)|bhej\s*diya|bhejdiya|transfer(red)?\s+(done|kar\s*diya)|upi\s+done|done\s+payment|utr|transaction\s+id|txn\s+id)\b|पेमेंट\s*(कर\s*दिया|हो\s*गया|भेज\s*दिया)|भुगतान\s*(कर\s*दिया|हो\s*गया)|पैसे\s*भेज\s*दिए/i

/** "how much is to be paid?" mentions paying without having paid. */
const NOT_YET_PAID =
  /\b(to be paid|will be paid|will pay|have to pay|need to pay|not paid|unpaid|kitna|how much)\b/i

/** "Did you get my payment?" style questions still count; "can I pay
 *  by gpay?" does not, because it has no "paid/done" word. */
const PAY_APP = /\b(upi|gpay|google\s*pay|phonepe|phone\s*pe|paytm|bhim|bank\s+transfer|imps|neft)\b/i
const RECEIPT_WORDS =
  /\b(payment|paid|transaction|transfer|utr|ref(erence)?\s*(no|number|id))\b/i
const SUCCESS_WORDS = /\b(success(ful(ly)?)?|completed|paid|sent|debited|credited)\b|₹\s?\d|\brs\.?\s?\d|\binr\s?\d/i

export function looksLikePaymentClaim(
  text: string | null | undefined,
  imageDescription?: string | null,
): boolean {
  if (text && PAID_TEXT.test(text) && !NOT_YET_PAID.test(text)) return true
  if (imageDescription) {
    const d = imageDescription
    // A described screenshot of a payment app's success screen.
    if ((PAY_APP.test(d) || RECEIPT_WORDS.test(d)) && SUCCESS_WORDS.test(d)) return true
  }
  return false
}

interface SignalArgs {
  db: SupabaseClient
  accountId: string
  contactId: string
  /** What the customer said: typed text, caption, or voice transcript. */
  text: string | null
  /** Vision description of a photo they sent, if any. */
  imageDescription?: string | null
  now?: Date
}

export interface SignalOutcome {
  /** New follow-up date for the chased quote, when the reply moved it. */
  rescheduledTo: string | null
  /** Pending payments flagged "customer says paid". */
  paymentsFlagged: number
}

/**
 * Move an open quote follow-up when the customer asked to be contacted
 * later. Returns the new date (ISO) or null.
 */
export async function rescheduleQuoteFollowUp(args: SignalArgs): Promise<string | null> {
  const { db, accountId, contactId, text } = args
  const now = args.now ?? new Date()
  const date = parseDeferral(text, now)
  if (!date) return null

  const { data: tasks, error } = await db
    .from('follow_up_tasks')
    .select('id, deal_id')
    .eq('account_id', accountId)
    .eq('contact_id', contactId)
    .eq('status', 'open')
    .not('invoice_id', 'is', null)
  if (error) {
    // Most likely migration 084 isn't applied yet.
    console.warn('[follow-ups] quote follow-up lookup failed:', error.message)
    return null
  }
  const rows = (tasks ?? []) as { id: string; deal_id: string | null }[]
  if (rows.length === 0) return null

  const iso = date.toISOString()
  const { error: updateError } = await db
    .from('follow_up_tasks')
    .update({ due_at: iso })
    .in(
      'id',
      rows.map((r) => r.id),
    )
  if (updateError) {
    console.warn('[follow-ups] moving quote follow-up failed:', updateError.message)
    return null
  }

  // Keep the deal card's "next follow-up" in step. Stage is left alone:
  // a "later" is not a lost deal.
  const dealIds = [...new Set(rows.map((r) => r.deal_id).filter((id): id is string => !!id))]
  if (dealIds.length > 0) {
    const { error: dealError } = await db
      .from('deals')
      .update({ next_followup_at: iso })
      .in('id', dealIds)
      .eq('status', 'open')
    if (dealError) console.warn('[follow-ups] deal follow-up date not updated:', dealError.message)
  }
  return iso
}

/**
 * Flag this contact's pending payments when they say they've paid.
 * Returns how many were flagged.
 */
export async function flagPaymentClaim(args: SignalArgs): Promise<number> {
  const { db, accountId, contactId, text, imageDescription } = args
  if (!looksLikePaymentClaim(text, imageDescription)) return 0
  const now = args.now ?? new Date()

  const { data, error } = await db
    .from('payment_requests')
    .update({ customer_says_paid_at: now.toISOString() })
    .eq('account_id', accountId)
    .eq('contact_id', contactId)
    .eq('status', 'pending')
    .is('customer_says_paid_at', null)
    .select('id')
  if (error) {
    console.warn('[payments] flagging customer-says-paid failed:', error.message)
    return 0
  }
  return (data ?? []).length
}

/** Both of the above. Never throws. */
export async function applyCustomerReplySignals(args: SignalArgs): Promise<SignalOutcome> {
  let rescheduledTo: string | null = null
  let paymentsFlagged = 0
  try {
    rescheduledTo = await rescheduleQuoteFollowUp(args)
  } catch (err) {
    console.warn('[follow-ups] reply check failed:', err instanceof Error ? err.message : err)
  }
  try {
    paymentsFlagged = await flagPaymentClaim(args)
  } catch (err) {
    console.warn('[payments] reply check failed:', err instanceof Error ? err.message : err)
  }
  return { rescheduledTo, paymentsFlagged }
}
