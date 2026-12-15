import { sanitizePhoneForMeta } from './phone-utils'

export const OPT_OUT_REGEX = /^(stop|unsubscribe|opt\s*out|cancel|band\s*karo)\b/i
export const OPT_IN_REGEX = /^(start|subscribe|opt\s*in|resume)\b/i

export interface OptChange {
  /** Meta `metadata.phone_number_id` the message was received on. */
  phoneNumberId: string
  /** Sender phone, digits only. */
  phone: string
  optedOut: boolean
}

function replyText(msg: Record<string, unknown>): string {
  const text = (msg.text as { body?: string } | undefined)?.body
  if (typeof text === 'string') return text
  const interactive = msg.interactive as
    | { button_reply?: { title?: string }; list_reply?: { title?: string } }
    | undefined
  return interactive?.button_reply?.title ?? interactive?.list_reply?.title ?? ''
}

/**
 * Pulls STOP / START commands out of an official Meta webhook payload.
 * Each change carries the receiving `phone_number_id` so the caller can scope
 * it to the owning business. Payloads without one yield nothing.
 */
export function extractOptChanges(body: Record<string, unknown>): OptChange[] {
  const out: OptChange[] = []
  const entries = Array.isArray(body.entry) ? body.entry : []
  for (const entry of entries as Array<Record<string, unknown>>) {
    const changes = Array.isArray(entry.changes) ? entry.changes : []
    for (const change of changes as Array<Record<string, unknown>>) {
      const value = (change.value ?? {}) as Record<string, unknown>
      const phoneNumberId = (value.metadata as { phone_number_id?: unknown } | undefined)
        ?.phone_number_id
      if (typeof phoneNumberId !== 'string' || !phoneNumberId) continue
      const messages = Array.isArray(value.messages)
        ? (value.messages as Array<Record<string, unknown>>)
        : []
      for (const msg of messages) {
        const phone = sanitizePhoneForMeta(typeof msg.from === 'string' ? msg.from : '')
        if (!phone) continue
        const text = replyText(msg).trim()
        if (OPT_OUT_REGEX.test(text)) out.push({ phoneNumberId, phone, optedOut: true })
        else if (OPT_IN_REGEX.test(text)) out.push({ phoneNumberId, phone, optedOut: false })
      }
    }
  }
  return out
}

// Minimal structural type so tests can fake the admin client.
interface AdminLike {
  from: (table: string) => any // eslint-disable-line @typescript-eslint/no-explicit-any
}

/**
 * Applies opt-in / opt-out changes, restricted to the business(es) that own
 * the receiving phone_number_id. Unknown phone_number_ids are ignored.
 * Call ONLY after the Meta signature has been verified.
 */
export async function applyOptChanges(admin: AdminLike, changes: OptChange[]): Promise<void> {
  const accountCache = new Map<string, string[]>()
  for (const change of changes) {
    let accountIds = accountCache.get(change.phoneNumberId)
    if (!accountIds) {
      const { data } = await admin
        .from('whatsapp_config')
        .select('account_id')
        .eq('phone_number_id', change.phoneNumberId)
      accountIds = ((data ?? []) as Array<{ account_id: string | null }>)
        .map((r) => r.account_id)
        .filter((id): id is string => Boolean(id))
      accountCache.set(change.phoneNumberId, accountIds)
    }
    if (accountIds.length === 0) continue
    await admin
      .from('contacts')
      .update({
        opted_in: !change.optedOut,
        opted_out_at: change.optedOut ? new Date().toISOString() : null,
      })
      .eq('phone_normalized', change.phone)
      .in('account_id', accountIds)
  }
}

/** Machine code for a marketing template refused because the customer opted out. */
export const OPTED_OUT_CODE = 'contact_opted_out'

/**
 * True when a business-initiated template must NOT go to this contact:
 * the customer opted out (replied STOP or was switched off by hand) and
 * the template is not a utility or authentication message. Opt-out covers
 * marketing, so order updates, invoices and OTPs still go through. A
 * template we can't find locally counts as marketing, to stay on the safe
 * side of Meta's quality rating.
 */
export function blocksTemplateForOptOut(
  contact: { opted_in?: boolean | null } | null | undefined,
  templateCategory: string | null | undefined,
): boolean {
  if (contact?.opted_in !== false) return false
  const category = (templateCategory ?? '').toUpperCase()
  return category !== 'UTILITY' && category !== 'AUTHENTICATION'
}
