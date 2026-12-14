'use client'

import type { PurchasableItem } from './catalogue'

// Opens Razorpay Standard Checkout for one item and settles once the
// customer pays, closes the window, or something fails.

const SCRIPT_SRC = 'https://checkout.razorpay.com/v1/checkout.js'

interface RazorpaySuccess {
  razorpay_order_id: string
  razorpay_payment_id: string
  razorpay_signature: string
}

interface RazorpayInstance {
  open(): void
  on(event: 'payment.failed', cb: (res: unknown) => void): void
}

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => RazorpayInstance
  }
}

let scriptPromise: Promise<void> | null = null

function loadScript(): Promise<void> {
  if (typeof window !== 'undefined' && window.Razorpay) return Promise.resolve()
  scriptPromise ??= new Promise<void>((resolve, reject) => {
    const s = document.createElement('script')
    s.src = SCRIPT_SRC
    s.async = true
    s.onload = () => resolve()
    s.onerror = () => {
      scriptPromise = null
      reject(new Error('checkout script failed to load'))
    }
    document.body.appendChild(s)
  })
  return scriptPromise
}

export type CheckoutOutcome = 'paid' | 'dismissed' | 'confirming'

export class CheckoutError extends Error {}

/**
 * - 'paid': payment captured and delivered (plan extended / credits added)
 * - 'confirming': captured, but our confirmation call failed; the webhook
 *   will deliver it shortly
 * - 'dismissed': the customer closed Checkout without paying
 * Throws CheckoutError with a server message when the order can't start.
 */
export async function payWithRazorpay(
  item: PurchasableItem,
  opts: { description: string; prefill?: { name?: string; email?: string } },
): Promise<CheckoutOutcome> {
  const res = await fetch('/api/billing/checkout', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(item),
  })
  const order = (await res.json().catch(() => null)) as
    | { keyId: string; orderId: string; amountPaise: number; currency: string; error?: string }
    | null
  if (!res.ok || !order?.orderId) throw new CheckoutError(order?.error ?? '')

  await loadScript()
  const Razorpay = window.Razorpay
  if (!Razorpay) throw new CheckoutError('')

  return new Promise<CheckoutOutcome>((resolve) => {
    let settled = false
    const settle = (o: CheckoutOutcome) => {
      if (!settled) {
        settled = true
        resolve(o)
      }
    }
    const rzp = new Razorpay({
      key: order.keyId,
      order_id: order.orderId,
      amount: order.amountPaise,
      currency: order.currency,
      name: 'FolloUp',
      description: opts.description,
      prefill: opts.prefill,
      theme: { color: '#0A5C42' },
      handler: async (success: RazorpaySuccess) => {
        try {
          const v = await fetch('/api/billing/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(success),
          })
          settle(v.ok ? 'paid' : 'confirming')
        } catch {
          settle('confirming')
        }
      },
      modal: { ondismiss: () => settle('dismissed') },
    })
    // A failed attempt keeps Checkout open so the customer can retry;
    // closing it then resolves as 'dismissed'.
    rzp.open()
  })
}
