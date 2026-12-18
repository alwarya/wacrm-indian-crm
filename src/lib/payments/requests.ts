import type { SupabaseClient } from '@supabase/supabase-js'

/**
 * "Who still owes": money the shop has asked a customer for (a UPI payment
 * link or a sent invoice) until staff mark it paid or cancel it.
 *
 * Marking paid is a human tap. A customer writing "paid" or sending a
 * payment screenshot only flags the row (`customer_says_paid_at`), because
 * a message or a picture is not proof the money arrived.
 */

export type PaymentStatus = 'pending' | 'paid' | 'cancelled'

export interface PaymentRequestRow {
  id: string
  contact_id: string | null
  conversation_id: string | null
  invoice_id: string | null
  source: 'upi_link' | 'invoice' | 'manual'
  amount: number | string
  note: string | null
  status: PaymentStatus
  customer_says_paid_at: string | null
  paid_at: string | null
  created_at: string
}

export const PAYMENT_REQUEST_COLUMNS =
  'id, contact_id, conversation_id, invoice_id, source, amount, note, status, customer_says_paid_at, paid_at, created_at'

export async function recordPaymentRequest(
  db: SupabaseClient,
  input: {
    accountId: string
    userId: string | null
    contactId: string | null
    conversationId: string | null
    amount: number
    note?: string | null
    /** The payment-link dialog lets staff send a link that's already paid. */
    alreadyPaid?: boolean
    source?: 'upi_link' | 'manual'
  },
): Promise<{ id: string } | { error: string }> {
  const amount = Math.round(Number(input.amount) * 100) / 100
  if (!Number.isFinite(amount) || amount <= 0) return { error: 'Enter an amount above zero' }
  const nowIso = new Date().toISOString()
  const { data, error } = await db
    .from('payment_requests')
    .insert({
      account_id: input.accountId,
      contact_id: input.contactId,
      conversation_id: input.conversationId,
      source: input.source ?? 'upi_link',
      amount,
      note: input.note?.trim().slice(0, 200) || null,
      status: input.alreadyPaid ? 'paid' : 'pending',
      paid_at: input.alreadyPaid ? nowIso : null,
      paid_by: input.alreadyPaid ? input.userId : null,
      created_by: input.userId,
    })
    .select('id')
    .single()
  if (error || !data) return { error: error?.message ?? 'Could not save' }
  return { id: data.id as string }
}

/** Mark paid, cancel, or undo back to pending. */
export async function setPaymentStatus(
  db: SupabaseClient,
  id: string,
  status: PaymentStatus,
  userId: string | null,
): Promise<{ error?: string }> {
  const patch =
    status === 'paid'
      ? { status, paid_at: new Date().toISOString(), paid_by: userId }
      : { status, paid_at: null, paid_by: null }
  const { error } = await db.from('payment_requests').update(patch).eq('id', id)
  return error ? { error: error.message } : {}
}

export interface OwedGroup {
  contactId: string | null
  conversationId: string | null
  totalPaise: number
  oldestAt: string
  customerSaysPaid: boolean
  requests: PaymentRequestRow[]
}

const toPaise = (v: number | string) => Math.round(Number(v) * 100)

/**
 * Group pending requests by customer, oldest debt first, so the list reads
 * "who owes, how much, since when".
 */
export function groupOutstanding(rows: PaymentRequestRow[]): {
  groups: OwedGroup[]
  totalPaise: number
} {
  const byKey = new Map<string, OwedGroup>()
  let totalPaise = 0
  for (const row of rows) {
    if (row.status !== 'pending') continue
    const paise = toPaise(row.amount)
    if (!Number.isFinite(paise) || paise <= 0) continue
    totalPaise += paise
    const key = row.contact_id ?? `row:${row.id}`
    let g = byKey.get(key)
    if (!g) {
      g = {
        contactId: row.contact_id,
        conversationId: row.conversation_id,
        totalPaise: 0,
        oldestAt: row.created_at,
        customerSaysPaid: false,
        requests: [],
      }
      byKey.set(key, g)
    }
    g.totalPaise += paise
    g.requests.push(row)
    if (row.created_at < g.oldestAt) g.oldestAt = row.created_at
    if (!g.conversationId && row.conversation_id) g.conversationId = row.conversation_id
    if (row.customer_says_paid_at) g.customerSaysPaid = true
  }
  const groups = [...byKey.values()]
  for (const g of groups) g.requests.sort((a, b) => a.created_at.localeCompare(b.created_at))
  // Customers who say they paid first (one tap to confirm), then oldest debt.
  groups.sort((a, b) => {
    if (a.customerSaysPaid !== b.customerSaysPaid) return a.customerSaysPaid ? -1 : 1
    return a.oldestAt.localeCompare(b.oldestAt)
  })
  return { groups, totalPaise }
}

/** Whole days since `iso` (0 = today). */
export function daysSince(iso: string, now: Date = new Date()): number {
  return Math.max(0, Math.floor((now.getTime() - new Date(iso).getTime()) / 86_400_000))
}
