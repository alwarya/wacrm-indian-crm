import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/automations/admin-client'
import { verifyWebhookSignature } from '@/lib/billing/razorpay'

/**
 * Razorpay webhook (subscribe to `order.paid`). Public: authenticity
 * comes from the X-Razorpay-Signature header over the raw body. Fulfils
 * the order at the amount Razorpay reports, which must match the stored
 * one. Always 200 for events we don't act on so Razorpay stops retrying.
 */
export async function POST(request: Request) {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET?.trim() ?? ''
  const raw = await request.text()
  if (!verifyWebhookSignature(secret, raw, request.headers.get('x-razorpay-signature'))) {
    return NextResponse.json({ error: 'invalid signature' }, { status: 400 })
  }

  let event: {
    event?: string
    payload?: {
      order?: { entity?: { id?: string; amount_paid?: number } }
      payment?: { entity?: { id?: string; order_id?: string; amount?: number; status?: string } }
    }
  }
  try {
    event = JSON.parse(raw)
  } catch {
    return NextResponse.json({ error: 'invalid body' }, { status: 400 })
  }

  if (event.event !== 'order.paid') return NextResponse.json({ ignored: true })

  const order = event.payload?.order?.entity
  const payment = event.payload?.payment?.entity
  const orderId = order?.id ?? payment?.order_id
  const paymentId = payment?.id
  const amount = order?.amount_paid ?? payment?.amount
  if (!orderId || !paymentId || typeof amount !== 'number') {
    return NextResponse.json({ ignored: true })
  }

  const { error } = await supabaseAdmin().rpc('fulfil_payment', {
    p_order_id: orderId,
    p_payment_id: paymentId,
    p_amount_paise: amount,
  })
  if (error) {
    // 500 makes Razorpay retry; an amount mismatch will keep failing
    // and shows up in the logs for a human to look at.
    console.error('[billing] webhook fulfil failed:', orderId, error.message)
    return NextResponse.json({ error: 'fulfil failed' }, { status: 500 })
  }
  return NextResponse.json({ ok: true })
}
