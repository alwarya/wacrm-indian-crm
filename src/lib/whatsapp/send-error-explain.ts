/**
 * Turn a failed WhatsApp send into something a shop owner can act on.
 *
 * Meta answers a failed send with a terse code ("(#131058) Hello World
 * templates can only be sent from the Public Test Numbers"). This module
 * maps the code (or our own `SendMessageError` code) onto a `kind` that
 * the UI translates into a short title, a next step and one action.
 * The raw text rides along so the bubble can still show it as "Details".
 *
 * Pure: no I/O, no env, no translations.
 *
 * Error codes: https://developers.facebook.com/docs/whatsapp/cloud-api/support/error-codes
 */

import { WINDOW_CLOSED_CODE } from './service-window'

export type SendErrorKind =
  | 'sample_template'
  | 'window_closed'
  | 'template_missing'
  | 'template_params'
  | 'template_paused'
  | 'undeliverable'
  | 'opted_out'
  | 'meta_limited'
  | 'pair_rate_limit'
  | 'rate_limit'
  | 'payment'
  | 'not_allowed'
  | 'not_connected'
  | 'temporary'
  | 'network'
  | 'unknown'

/** The one button the failed bubble offers. */
export type SendErrorAction =
  | 'retry'
  | 'pick_template'
  | 'open_templates'
  | 'open_settings'
  | 'none'

export interface SendErrorInfo {
  kind: SendErrorKind
  action: SendErrorAction
  /** Meta's numeric code when we know it. */
  code: number | null
  /** Meta's (or our server's) own words, for the "Details" line. */
  raw: string | null
}

/**
 * Meta's own sample templates. Every new WhatsApp Business Account gets
 * them, they sync into FolloUp with the rest, and Meta only lets the
 * public test numbers send them (#131058). A real number can never use
 * them, so the pickers hide them.
 */
const META_SAMPLE_TEMPLATE_NAMES = new Set([
  'hello_world',
  'sample_shipping_confirmation',
  'sample_issue_resolution',
  'sample_flight_confirmation',
  'sample_movie_ticket_confirmation',
  'sample_happy_hour_announcement',
  'sample_purchase_feedback',
])

export function isMetaSampleTemplate(name: string | null | undefined): boolean {
  if (!name) return false
  return META_SAMPLE_TEMPLATE_NAMES.has(name.trim().toLowerCase())
}

/** Drop Meta's sample templates from a list of templates. */
export function withoutSampleTemplates<T extends { name: string }>(templates: T[]): T[] {
  return templates.filter((t) => !isMetaSampleTemplate(t.name))
}

/**
 * Pull Meta's numeric code out of an error string. Handles Meta's own
 * "(#131058) …" form and the "131026: …" form some rows are stored in.
 */
export function parseMetaCode(text: string | null | undefined): number | null {
  if (!text) return null
  const hash = /\(#(\d{1,7})\)/.exec(text)
  if (hash) return Number(hash[1])
  const lead = /^\s*(\d{3,7})\s*[:\-–]/.exec(text)
  if (lead) return Number(lead[1])
  const named = /\b(?:code|error)\s*#?\s*(\d{5,7})\b/i.exec(text)
  if (named) return Number(named[1])
  return null
}

const TEMPLATE_PARAM_CODES = new Set([100, 131008, 131009, 132000, 132005, 132007, 132012, 132068])
const RATE_LIMIT_CODES = new Set([4, 80007, 130429, 131048])
const TEMPORARY_CODES = new Set([1, 2, 131000, 131016, 133004])

function byMetaCode(code: number): Pick<SendErrorInfo, 'kind' | 'action'> | null {
  if (code === 131058) return { kind: 'sample_template', action: 'pick_template' }
  if (code === 131047) return { kind: 'window_closed', action: 'pick_template' }
  if (code === 132001) return { kind: 'template_missing', action: 'open_templates' }
  if (code === 132015 || code === 132016) return { kind: 'template_paused', action: 'open_templates' }
  if (TEMPLATE_PARAM_CODES.has(code)) return { kind: 'template_params', action: 'pick_template' }
  if (code === 131026) return { kind: 'undeliverable', action: 'none' }
  if (code === 131050) return { kind: 'opted_out', action: 'none' }
  if (code === 131049) return { kind: 'meta_limited', action: 'none' }
  if (code === 131056) return { kind: 'pair_rate_limit', action: 'retry' }
  if (RATE_LIMIT_CODES.has(code)) return { kind: 'rate_limit', action: 'retry' }
  if (code === 131042) return { kind: 'payment', action: 'none' }
  if (code === 131030) return { kind: 'not_allowed', action: 'none' }
  if (code === 190 || code === 10 || code === 131031) {
    return { kind: 'not_connected', action: 'open_settings' }
  }
  if (TEMPORARY_CODES.has(code)) return { kind: 'temporary', action: 'retry' }
  return null
}

export interface SendErrorInput {
  /** Meta's numeric code (`messages.error_code`, or `meta_code` from the send route). */
  metaCode?: number | null
  /** Our own `SendMessageError` code from POST /api/whatsapp/send. */
  appCode?: string | null
  /** Error text, from the send route or from Meta's status webhook. */
  raw?: string | null
  /** The request never got an answer (offline, timeout). */
  network?: boolean
}

export function explainSendError(input: SendErrorInput): SendErrorInfo {
  const raw = input.raw?.trim() || null
  const code = input.metaCode ?? parseMetaCode(raw)

  if (input.network || input.appCode === 'network') return { kind: 'network', action: 'retry', code, raw }

  if (code !== null) {
    const hit = byMetaCode(code)
    if (hit) return { ...hit, code, raw }
  }

  if (input.appCode === WINDOW_CLOSED_CODE) {
    return { kind: 'window_closed', action: 'pick_template', code, raw }
  }
  if (input.appCode === 'contact_opted_out') return { kind: 'opted_out', action: 'none', code, raw }
  if (input.appCode === 'whatsapp_not_configured' || (raw && /whatsapp not configured/i.test(raw))) {
    return { kind: 'not_connected', action: 'open_settings', code, raw }
  }
  if (raw && /hello world templates/i.test(raw)) {
    return { kind: 'sample_template', action: 'pick_template', code: code ?? 131058, raw }
  }

  return { kind: 'unknown', action: 'retry', code, raw }
}

/** "#131058 · Hello World templates can only…" for the Details line. */
export function sendErrorDetails(info: SendErrorInfo): string | null {
  const text = info.raw?.replace(/^Meta API error:\s*/i, '') ?? null
  if (info.code === null) return text
  if (text && text.includes(String(info.code))) return text
  return text ? `#${info.code} · ${text}` : `#${info.code}`
}
