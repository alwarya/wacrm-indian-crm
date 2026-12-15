import type { SupabaseClient } from '@supabase/supabase-js'
import { razorpayKeys } from './razorpay'
import { getPhonePeOrderStatus, isPhonePeOrderId, phonepeConfig, type PhonePeConfig } from './phonepe'

export type Gateway = 'phonepe' | 'razorpay'

/**
 * Which gateway new payments go through: PhonePe when its keys are set,
 * else Razorpay when its keys are set, else none (buttons stay off).
 */
export function activeGateway(): Gateway | null {
  if (phonepeConfig()) return 'phonepe'
  if (razorpayKeys()) return 'razorpay'
  return null
}

/** The gateway that took a stored order, from the shape of its id. */
export function gatewayOfOrder(orderId: string | null | undefined): Gateway {
  return orderId && isPhonePeOrderId(orderId) ? 'phonepe' : 'razorpay'
}

export function gatewayLabel(g: Gateway): string {
  return g === 'phonepe' ? 'PhonePe' : 'Razorpay'
}

export type SettleOutcome = 'paid' | 'pending' | 'failed'

/**
 * Asks PhonePe for the order's state and, when it is paid, delivers it
 * through fulfil_payment (once-only, and it refuses an amount that
 * differs from the one we stored). Used by both the return page and the
 * webhook, so we never trust a browser or a webhook body for the amount.
 * Throws when PhonePe can't be reached or delivery fails.
 */
export async function settlePhonePeOrder(
  admin: SupabaseClient,
  cfg: PhonePeConfig,
  merchantOrderId: string,
): Promise<SettleOutcome> {
  const status = await getPhonePeOrderStatus(cfg, merchantOrderId)
  if (status.state === 'FAILED') return 'failed'
  if (status.state !== 'COMPLETED') return 'pending'

  const { error } = await admin.rpc('fulfil_payment', {
    p_order_id: merchantOrderId,
    p_payment_id: status.transactionId ?? merchantOrderId,
    p_amount_paise: status.amountPaise,
  })
  if (error) throw new Error(`fulfil_payment: ${error.message}`)
  return 'paid'
}
