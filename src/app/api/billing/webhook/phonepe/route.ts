import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/automations/admin-client'
import { settlePhonePeOrder } from '@/lib/billing/gateway'
import { isPhonePeOrderId, phonepeConfig, verifyPhonePeWebhookAuth } from '@/lib/billing/phonepe'

/**
 * PhonePe webhook (dashboard: Developer Settings > Webhooks, "SHA" type,
 * events checkout.order.completed and checkout.order.failed). Public:
 * the Authorization header must equal SHA256(username:password).
 *
 * The body only tells us which order changed. We then ask PhonePe's
 * Order Status API for the real state and amount before delivering, so
 * a leaked webhook password alone can't mark an order paid.
 * Always 2xx for events we don't act on so PhonePe stops retrying.
 */
export async function POST(request: Request) {
  const ok = verifyPhonePeWebhookAuth(
    process.env.PHONEPE_WEBHOOK_USERNAME?.trim(),
    process.env.PHONEPE_WEBHOOK_PASSWORD?.trim(),
    request.headers.get('authorization'),
  )
  if (!ok) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })

  const cfg = phonepeConfig()
  if (!cfg) return NextResponse.json({ ignored: true })

  let event: { event?: string; payload?: { merchantOrderId?: string } }
  try {
    event = JSON.parse(await request.text())
  } catch {
    return NextResponse.json({ error: 'invalid body' }, { status: 400 })
  }

  if (event.event !== 'checkout.order.completed' && event.event !== 'checkout.order.failed') {
    return NextResponse.json({ ignored: true })
  }
  const orderId = event.payload?.merchantOrderId
  if (!orderId || !isPhonePeOrderId(orderId)) return NextResponse.json({ ignored: true })

  try {
    const outcome = await settlePhonePeOrder(supabaseAdmin(), cfg, orderId)
    return NextResponse.json({ ok: true, outcome })
  } catch (err) {
    // 500 makes PhonePe retry; an amount mismatch keeps failing and
    // shows in the logs for a human to look at.
    console.error('[billing] PhonePe webhook failed:', orderId, err instanceof Error ? err.message : err)
    return NextResponse.json({ error: 'fulfil failed' }, { status: 500 })
  }
}
