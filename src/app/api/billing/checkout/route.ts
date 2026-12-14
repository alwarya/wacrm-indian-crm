import { NextResponse } from 'next/server'
import { requireRole, toErrorResponse } from '@/lib/auth/account'
import { adminClientForRequest } from '@/lib/supabase/request-admin'
import { parseItem, priceItem } from '@/lib/billing/catalogue'
import { createRazorpayOrder, razorpayKeys } from '@/lib/billing/razorpay'
import { isSupabaseConfigured } from '@/lib/demo/mode'
import { isDemoModeServer } from '@/lib/demo/server-mode'
import { getRequestT } from '@/lib/i18n/translate-request'
import { enforceRateLimit, RATE_LIMITS } from '@/lib/rate-limit'

/**
 * Starts a payment: prices the requested plan or credit pack on the
 * server, creates the Razorpay order and records it as `created`.
 * Returns what Razorpay Checkout needs to open. Admins and owners only.
 */
export async function POST(request: Request) {
  const t = getRequestT('Api.billing')
  try {
    const { accountId, userId, account } = await requireRole('admin')
    const limited = await enforceRateLimit(`billing:${accountId}`, RATE_LIMITS.billing)
    if (limited) return limited
    const keys = razorpayKeys()
    // Demo visitors (cookie or env) must never create real Razorpay orders.
    if (!keys || !isSupabaseConfigured() || (await isDemoModeServer())) {
      return NextResponse.json({ error: t('notConfigured') }, { status: 503 })
    }

    const item = parseItem(await request.json().catch(() => null))
    const priced = item ? priceItem(item) : null
    if (!item || !priced) return NextResponse.json({ error: t('invalidItem') }, { status: 400 })

    let order
    try {
      order = await createRazorpayOrder(keys, {
        amountPaise: priced.amountPaise,
        receipt: `folloup_${accountId.slice(0, 8)}_${Date.now()}`,
        notes: {
          account_id: accountId,
          kind: item.kind,
          ...(priced.planId ? { plan: priced.planId, months: String(priced.termMonths) } : {}),
          ...(priced.credits ? { credits: String(priced.credits) } : {}),
        },
      })
    } catch (err) {
      console.error('[billing] order create failed:', err instanceof Error ? err.message : err)
      return NextResponse.json({ error: t('orderFailed') }, { status: 502 })
    }

    const { error } = await (await adminClientForRequest()).from('payments').insert({
      account_id: accountId,
      user_id: userId,
      kind: item.kind,
      plan_id: priced.planId,
      term_months: priced.termMonths,
      credits: priced.credits,
      amount_paise: priced.amountPaise,
      razorpay_order_id: order.id,
      status: 'created',
    })
    if (error) {
      console.error('[billing] payment row insert failed:', error.message)
      return NextResponse.json({ error: t('orderFailed') }, { status: 500 })
    }

    return NextResponse.json({
      keyId: keys.keyId,
      orderId: order.id,
      amountPaise: priced.amountPaise,
      currency: 'INR',
      businessName: (account?.name as string | undefined) ?? null,
    })
  } catch (err) {
    return toErrorResponse(err)
  }
}
