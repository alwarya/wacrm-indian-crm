import { NextResponse } from 'next/server'
import { requireRole, toErrorResponse } from '@/lib/auth/account'
import { adminClientForRequest } from '@/lib/supabase/request-admin'
import { orderLabel, parseItem, priceItem } from '@/lib/billing/catalogue'
import { createRazorpayOrder, razorpayKeys } from '@/lib/billing/razorpay'
import { createPhonePePayment, newMerchantOrderId, phonepeConfig } from '@/lib/billing/phonepe'
import { isSupabaseConfigured } from '@/lib/demo/mode'
import { isDemoModeServer } from '@/lib/demo/server-mode'
import { getRequestT } from '@/lib/i18n/translate-request'
import { enforceRateLimit, RATE_LIMITS } from '@/lib/rate-limit'

/**
 * Starts a payment: prices the requested plan on the server (plan price
 * plus GST when FolloUp charges GST), creates the gateway order and records it as `created`.
 * PhonePe (when configured) returns a checkout URL to send the browser
 * to; Razorpay returns what its Checkout popup needs. Admins and owners only.
 */
export async function POST(request: Request) {
  const t = getRequestT('Api.billing')
  try {
    const { accountId, userId, account } = await requireRole('admin')
    const limited = await enforceRateLimit(`billing:${accountId}`, RATE_LIMITS.billing)
    if (limited) return limited
    const phonepe = phonepeConfig()
    const keys = phonepe ? null : razorpayKeys()
    // Demo visitors (cookie or env) must never create real gateway orders.
    if ((!phonepe && !keys) || !isSupabaseConfigured() || (await isDemoModeServer())) {
      return NextResponse.json({ error: t('notConfigured') }, { status: 503 })
    }

    const item = parseItem(await request.json().catch(() => null))
    const priced = item ? priceItem(item) : null
    if (!item || !priced) return NextResponse.json({ error: t('invalidItem') }, { status: 400 })

    const row = {
      account_id: accountId,
      user_id: userId,
      kind: item.kind,
      plan_id: priced.planId,
      term_months: priced.termMonths,
      credits: priced.credits,
      amount_paise: priced.amountPaise,
      status: 'created',
    }

    if (phonepe) {
      const merchantOrderId = newMerchantOrderId(accountId)
      // Record the order before PhonePe knows it, so a fast webhook
      // always finds the row. An abandoned row stays 'created' forever.
      const { error } = await (await adminClientForRequest())
        .from('payments')
        .insert({ ...row, razorpay_order_id: merchantOrderId })
      if (error) {
        console.error('[billing] payment row insert failed:', error.message)
        return NextResponse.json({ error: t('orderFailed') }, { status: 500 })
      }
      // Back to the same deployment the customer started on (previews too).
      const back = new URL('/billing', request.url)
      back.searchParams.set('phonepe_order', merchantOrderId)
      try {
        const pay = await createPhonePePayment(phonepe, {
          merchantOrderId,
          amountPaise: priced.amountPaise,
          redirectUrl: back.toString(),
          message: orderLabel(priced),
          metaInfo: {
            udf1: accountId,
            udf2: item.kind,
            udf3: priced.planId ? `${priced.planId}:${priced.termMonths}` : String(priced.credits),
          },
        })
        return NextResponse.json({ gateway: 'phonepe', redirectUrl: pay.redirectUrl, orderId: merchantOrderId })
      } catch (err) {
        console.error('[billing] PhonePe pay failed:', err instanceof Error ? err.message : err)
        return NextResponse.json({ error: t('orderFailed') }, { status: 502 })
      }
    }
    if (!keys) return NextResponse.json({ error: t('notConfigured') }, { status: 503 })

    let order
    try {
      order = await createRazorpayOrder(keys, {
        amountPaise: priced.amountPaise,
        receipt: `folloup_${accountId.slice(0, 8)}_${Date.now()}`,
        notes: {
          account_id: accountId,
          kind: item.kind,
          ...(priced.planId ? { plan: priced.planId, months: String(priced.termMonths) } : {}),
          base_paise: String(priced.basePaise),
          gst_paise: String(priced.gstPaise),
          ...(priced.credits ? { credits: String(priced.credits) } : {}),
        },
      })
    } catch (err) {
      console.error('[billing] order create failed:', err instanceof Error ? err.message : err)
      return NextResponse.json({ error: t('orderFailed') }, { status: 502 })
    }

    const { error } = await (await adminClientForRequest())
      .from('payments')
      .insert({ ...row, razorpay_order_id: order.id })
    if (error) {
      console.error('[billing] payment row insert failed:', error.message)
      return NextResponse.json({ error: t('orderFailed') }, { status: 500 })
    }

    return NextResponse.json({
      gateway: 'razorpay',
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
