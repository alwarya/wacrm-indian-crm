import { createHmac, timingSafeEqual } from 'node:crypto'

// Razorpay Standard Checkout, server side. Docs:
// https://razorpay.com/docs/payments/payment-gateway/web-integration/standard/
//
// Keys come from the environment (Vercel project settings), never the client:
//   RAZORPAY_KEY_ID        rzp_test_… / rzp_live_… (also sent to Checkout)
//   RAZORPAY_KEY_SECRET    signs orders and payment signatures
//   RAZORPAY_WEBHOOK_SECRET the secret typed into Razorpay's webhook settings

const API = 'https://api.razorpay.com/v1'

export interface RazorpayKeys {
  keyId: string
  keySecret: string
}

/** The configured keys, or null when online payment isn't set up. */
export function razorpayKeys(): RazorpayKeys | null {
  const keyId = process.env.RAZORPAY_KEY_ID?.trim()
  const keySecret = process.env.RAZORPAY_KEY_SECRET?.trim()
  return keyId && keySecret ? { keyId, keySecret } : null
}

export interface RazorpayOrder {
  id: string
  amount: number
  currency: string
  status: string
}

export async function createRazorpayOrder(
  keys: RazorpayKeys,
  input: { amountPaise: number; receipt: string; notes: Record<string, string> },
): Promise<RazorpayOrder> {
  const res = await fetch(`${API}/orders`, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${Buffer.from(`${keys.keyId}:${keys.keySecret}`).toString('base64')}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      amount: input.amountPaise,
      currency: 'INR',
      receipt: input.receipt.slice(0, 40),
      notes: input.notes,
    }),
  })
  const body = (await res.json().catch(() => null)) as
    | (RazorpayOrder & { error?: { description?: string } })
    | null
  if (!res.ok || !body?.id) {
    throw new Error(`Razorpay order failed (${res.status}): ${body?.error?.description ?? 'no details'}`)
  }
  return body
}

function hmacHex(secret: string, payload: string): string {
  return createHmac('sha256', secret).update(payload).digest('hex')
}

function safeEqualHex(a: string, b: string): boolean {
  const x = Buffer.from(a, 'utf8')
  const y = Buffer.from(b, 'utf8')
  return x.length === y.length && timingSafeEqual(x, y)
}

/** Checkout's success callback: signature = HMAC_SHA256(order_id|payment_id, key_secret). */
export function verifyCheckoutSignature(
  keySecret: string,
  orderId: string,
  paymentId: string,
  signature: string,
): boolean {
  if (!orderId || !paymentId || !signature) return false
  return safeEqualHex(hmacHex(keySecret, `${orderId}|${paymentId}`), signature)
}

/** Webhooks: X-Razorpay-Signature = HMAC_SHA256(raw body, webhook secret). */
export function verifyWebhookSignature(webhookSecret: string, rawBody: string, signature: string | null): boolean {
  if (!webhookSecret || !signature) return false
  return safeEqualHex(hmacHex(webhookSecret, rawBody), signature)
}
