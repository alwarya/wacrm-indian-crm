import { NextResponse } from 'next/server'
import { getCurrentAccount, toErrorResponse } from '@/lib/auth/account'
import { adminClientForRequest } from '@/lib/supabase/request-admin'
import { razorpayKeys, verifyCheckoutSignature } from '@/lib/billing/razorpay'
import { isPhonePeOrderId, phonepeConfig } from '@/lib/billing/phonepe'
import { settlePhonePeOrder } from '@/lib/billing/gateway'
import { getRequestT } from '@/lib/i18n/translate-request'
import { isDemoModeServer } from '@/lib/demo/server-mode'
import { enforceRateLimit, RATE_LIMITS } from '@/lib/rate-limit'

/**
 * PhonePe: the billing page posts { phonepe_order } after PhonePe sends
 * the customer back. We ask PhonePe for the order's real state (never
 * the browser) and deliver it when paid. Answers { paid }, { pending }
 * or { failed }.
 *
 * Razorpay: Checkout's success handler posts here. A valid signature proves
 * Razorpay captured payment for this order, so the order is fulfilled
 * at its stored amount. The webhook does the same independently, in
 * case the customer closes the tab first; fulfilment is once-only.
 */
export async function POST(request: Request) {
  const t = getRequestT('Api.billing')
  try {
    const { accountId } = await getCurrentAccount()
    const limited = await enforceRateLimit(`billing:${accountId}`, RATE_LIMITS.billing)
    if (limited) return limited
    // Demo visitors never have a real order to fulfil.
    if (await isDemoModeServer()) return NextResponse.json({ error: t('notConfigured') }, { status: 503 })
    const body = (await request.json().catch(() => null)) as Record<string, unknown> | null

    if (typeof body?.phonepe_order === 'string') {
      const orderId = body.phonepe_order
      const cfg = phonepeConfig()
      if (!cfg) return NextResponse.json({ error: t('notConfigured') }, { status: 503 })
      if (!isPhonePeOrderId(orderId)) return NextResponse.json({ error: t('invalidSignature') }, { status: 400 })
      const admin = await adminClientForRequest()
      const { data: payment } = await admin
        .from('payments')
        .select('account_id, status')
        .eq('razorpay_order_id', orderId)
        .maybeSingle()
      if (!payment || payment.account_id !== accountId) {
        return NextResponse.json({ error: t('invalidSignature') }, { status: 400 })
      }
      if (payment.status === 'paid') return NextResponse.json({ paid: true })
      try {
        const outcome = await settlePhonePeOrder(admin, cfg, orderId)
        return NextResponse.json({ [outcome]: true })
      } catch (err) {
        console.error('[billing] PhonePe settle failed:', orderId, err instanceof Error ? err.message : err)
        return NextResponse.json({ error: t('fulfilFailed') }, { status: 502 })
      }
    }

    const keys = razorpayKeys()
    if (!keys) return NextResponse.json({ error: t('notConfigured') }, { status: 503 })
    const orderId = typeof body?.razorpay_order_id === 'string' ? body.razorpay_order_id : ''
    const paymentId = typeof body?.razorpay_payment_id === 'string' ? body.razorpay_payment_id : ''
    const signature = typeof body?.razorpay_signature === 'string' ? body.razorpay_signature : ''
    if (!verifyCheckoutSignature(keys.keySecret, orderId, paymentId, signature)) {
      return NextResponse.json({ error: t('invalidSignature') }, { status: 400 })
    }

    const admin = await adminClientForRequest()
    const { data: payment } = await admin
      .from('payments')
      .select('account_id, amount_paise, status')
      .eq('razorpay_order_id', orderId)
      .maybeSingle()
    if (!payment || payment.account_id !== accountId) {
      return NextResponse.json({ error: t('invalidSignature') }, { status: 400 })
    }
    if (payment.status === 'paid') return NextResponse.json({ paid: true })

    const { error } = await admin.rpc('fulfil_payment', {
      p_order_id: orderId,
      p_payment_id: paymentId,
      p_amount_paise: payment.amount_paise,
    })
    if (error) {
      console.error('[billing] fulfil failed:', error.message)
      return NextResponse.json({ error: t('fulfilFailed') }, { status: 500 })
    }
    return NextResponse.json({ paid: true })
  } catch (err) {
    return toErrorResponse(err)
  }
}
