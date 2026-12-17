/**
 * Meta Embedded Signup (redirect flow).
 *
 * A FolloUp admin clicks "Connect with Facebook" in Settings. The start
 * route sends them to Meta's OAuth dialog with our Embedded Signup
 * configuration (META_ES_CONFIG_ID) and a one-time `state`. Meta walks
 * them through picking or creating a WhatsApp Business Account and
 * number, then redirects to /api/whatsapp/embedded-signup/callback with
 * `?code=…&state=…`. The callback:
 *
 *   1. checks `state` against the httpOnly cookie set by the start route,
 *   2. exchanges `code` for a business integration token (server side,
 *      with META_APP_SECRET; the token never reaches the browser),
 *   3. reads which WABA the customer shared (debug_token granular scopes),
 *   4. picks the number, subscribes our app to the WABA, registers the
 *      number, and saves the row the same way the manual Settings form
 *      does (token encrypted with ENCRYPTION_KEY).
 *
 * A number that stays on the WhatsApp Business app ("coexistence",
 * started with `?mode=business_app`) is already registered by Meta, so
 * the callback skips /register for it and instead asks Meta to sync the
 * app's contacts and chat history (see ./coexistence).
 *
 * The helpers here are pure or take explicit args so they can be tested
 * with a mocked fetch.
 */

import { createHash, randomBytes, randomInt, timingSafeEqual } from 'crypto'
import { MetaApiError } from './meta-api'

export const ES_GRAPH_VERSION = 'v21.0'
const GRAPH = `https://graph.facebook.com/${ES_GRAPH_VERSION}`

/** Cookie that carries the one-time state between start and callback. */
export const ES_STATE_COOKIE = 'folloup_es_state'
/** How long a started signup stays valid. Meta's flow takes a few minutes. */
export const ES_STATE_MAX_AGE_SECONDS = 30 * 60

export const ES_CALLBACK_PATH = '/api/whatsapp/embedded-signup/callback'

export interface EmbeddedSignupEnv {
  appId: string
  appSecret: string
  configId: string
}

/** The env the flow needs, or null when any piece is missing. */
export function embeddedSignupEnv(
  env: Record<string, string | undefined> = process.env,
): EmbeddedSignupEnv | null {
  const appId = env.META_APP_ID?.trim()
  const appSecret = env.META_APP_SECRET?.trim()
  const configId = env.META_ES_CONFIG_ID?.trim()
  if (!appId || !appSecret || !configId) return null
  return { appId, appSecret, configId }
}

/**
 * Redirect URI registered in Meta. Built from NEXT_PUBLIC_SITE_URL when
 * set so start and callback always agree (Meta rejects the code exchange
 * when they differ by even a trailing slash), else from the request.
 */
export function embeddedSignupRedirectUri(requestOrigin: string, siteUrl?: string): string {
  const base = (siteUrl?.trim() || requestOrigin).replace(/\/+$/, '')
  return `${base}${ES_CALLBACK_PATH}`
}

/** Random, URL-safe state. The account id is bound in the cookie, not here. */
export function newSignupState(): string {
  return randomBytes(24).toString('base64url')
}

/** Cookie value: `<state>.<accountId>`. */
export function stateCookieValue(state: string, accountId: string): string {
  return `${state}.${accountId}`
}

/**
 * True when the `state` Meta echoed back matches the cookie AND the
 * cookie was minted for the account that is finishing the signup.
 */
export function checkSignupState(args: {
  cookie: string | undefined
  state: string | null
  accountId: string
}): boolean {
  const { cookie, state, accountId } = args
  if (!cookie || !state) return false
  const dot = cookie.indexOf('.')
  if (dot <= 0) return false
  const cookieState = cookie.slice(0, dot)
  const cookieAccount = cookie.slice(dot + 1)
  if (cookieAccount !== accountId) return false
  const a = createHash('sha256').update(cookieState).digest()
  const b = createHash('sha256').update(state).digest()
  return timingSafeEqual(a, b)
}

/**
 * Which Embedded Signup flow to open.
 *
 * - `new`: the default flow. The customer picks or creates a WhatsApp
 *   Business Account and adds a number that is not on any WhatsApp app
 *   (or that they first removed from the WhatsApp Business app).
 * - `business_app`: Meta's "coexistence" flow for a number already on
 *   the WhatsApp Business app. The shop keeps using the app on its
 *   phone, and the same number works in FolloUp through Cloud API.
 *   Docs: https://developers.facebook.com/documentation/business-messaging/whatsapp/embedded-signup/onboarding-business-app-users
 */
export type SignupMode = 'new' | 'business_app'

/** Cookie that remembers which flow the admin picked, for the callback. */
export const ES_MODE_COOKIE = 'folloup_es_mode'

/** Meta's feature type for the coexistence flow. */
export const BUSINESS_APP_FEATURE_TYPE = 'whatsapp_business_app_onboarding'

/** `?mode=` on the start route (or the mode cookie) as a SignupMode. */
export function parseSignupMode(v: string | null | undefined): SignupMode {
  return v === 'business_app' ? 'business_app' : 'new'
}

/** Meta's OAuth dialog URL for our Embedded Signup configuration. */
export function buildSignupDialogUrl(args: {
  appId: string
  configId: string
  redirectUri: string
  state: string
  mode?: SignupMode
}): string {
  const url = new URL(`https://www.facebook.com/${ES_GRAPH_VERSION}/dialog/oauth`)
  url.searchParams.set('client_id', args.appId)
  url.searchParams.set('config_id', args.configId)
  url.searchParams.set('redirect_uri', args.redirectUri)
  url.searchParams.set('state', args.state)
  url.searchParams.set('response_type', 'code')
  url.searchParams.set('override_default_response_type', 'true')
  url.searchParams.set(
    'extras',
    JSON.stringify({
      setup: {},
      featureType: args.mode === 'business_app' ? BUSINESS_APP_FEATURE_TYPE : '',
      sessionInfoVersion: '3',
    }),
  )
  return url.toString()
}

async function graphError(response: Response, fallback: string): Promise<MetaApiError> {
  let message = fallback
  let env: {
    message?: string
    code?: number
    error_subcode?: number
    type?: string
    fbtrace_id?: string
  } = {}
  try {
    const data = (await response.json()) as { error?: typeof env }
    env = data.error ?? {}
    if (env.message) message = env.message
  } catch {
    // not JSON
  }
  return new MetaApiError(message, {
    code: typeof env.code === 'number' ? env.code : null,
    subcode: typeof env.error_subcode === 'number' ? env.error_subcode : null,
    type: env.type ?? null,
    fbtraceId: env.fbtrace_id ?? null,
    httpStatus: response.status,
    details: null,
  })
}

/** Swap the one-time `code` for the business integration token. */
export async function exchangeSignupCode(args: {
  code: string
  appId: string
  appSecret: string
  redirectUri: string
}): Promise<string> {
  const url = new URL(`${GRAPH}/oauth/access_token`)
  url.searchParams.set('client_id', args.appId)
  url.searchParams.set('client_secret', args.appSecret)
  url.searchParams.set('redirect_uri', args.redirectUri)
  url.searchParams.set('code', args.code)
  const response = await fetch(url, { method: 'GET', cache: 'no-store' })
  if (!response.ok) throw await graphError(response, 'Code exchange failed')
  const data = (await response.json()) as { access_token?: string }
  if (!data.access_token) throw new Error('Code exchange returned no access_token')
  return data.access_token
}

export interface SignupTokenInfo {
  /** WABA ids the customer shared with our app (granular scopes). */
  wabaIds: string[]
  /** When the token expires (ISO), or null when it never does. */
  expiresAt: string | null
}

/**
 * Read the token's shared WABA ids and expiry from debug_token. Order
 * follows Meta's answer; the first WABA is the one just set up in the
 * flow in practice.
 */
export async function inspectSignupToken(args: {
  token: string
  appId: string
  appSecret: string
}): Promise<SignupTokenInfo> {
  const url = new URL(`${GRAPH}/debug_token`)
  url.searchParams.set('input_token', args.token)
  const response = await fetch(url, {
    headers: { Authorization: `Bearer ${args.appId}|${args.appSecret}` },
    cache: 'no-store',
  })
  if (!response.ok) throw await graphError(response, 'debug_token failed')
  const data = (await response.json()) as {
    data?: {
      expires_at?: number
      granular_scopes?: { scope?: string; target_ids?: string[] }[]
    }
  }
  return {
    wabaIds: wabaIdsFromScopes(data.data?.granular_scopes ?? []),
    expiresAt: tokenExpiryIso(data.data?.expires_at),
  }
}

/** Meta's `expires_at` (unix seconds, 0 = never) as ISO, or null. */
export function tokenExpiryIso(expiresAt: number | undefined): string | null {
  if (typeof expiresAt !== 'number' || !Number.isFinite(expiresAt) || expiresAt <= 0) return null
  return new Date(expiresAt * 1000).toISOString()
}

/** Days before expiry when Settings starts asking to reconnect. */
export const TOKEN_WARN_DAYS = 10

/** 'expired', 'expiring' (within TOKEN_WARN_DAYS) or null. */
export function tokenExpiryState(
  expiresAt: string | null | undefined,
  now: number = Date.now(),
): 'expired' | 'expiring' | null {
  if (!expiresAt) return null
  const t = new Date(expiresAt).getTime()
  if (!Number.isFinite(t)) return null
  if (t <= now) return 'expired'
  if (t - now <= TOKEN_WARN_DAYS * 86_400_000) return 'expiring'
  return null
}

export function wabaIdsFromScopes(
  scopes: { scope?: string; target_ids?: string[] }[],
): string[] {
  const ids: string[] = []
  for (const name of ['whatsapp_business_management', 'whatsapp_business_messaging']) {
    for (const s of scopes) {
      if (s.scope !== name) continue
      for (const id of s.target_ids ?? []) {
        if (/^\d+$/.test(id) && !ids.includes(id)) ids.push(id)
      }
    }
  }
  return ids
}

/**
 * PIN used to register a number that came in through Embedded Signup.
 * New numbers have no two-step PIN yet, and /register sets it. The
 * owner can change it later in WhatsApp Manager.
 */
export function newRegistrationPin(): string {
  return String(randomInt(0, 1_000_000)).padStart(6, '0')
}

/** Result codes passed back to Settings as `?es=`. */
export type SignupOutcome =
  | 'connected'
  | 'connected_business_app'
  | 'connected_unregistered'
  | 'cancelled'
  | 'expired'
  | 'not_configured'
  | 'no_waba'
  | 'no_number'
  | 'number_taken'
  | 'failed'
  | 'demo'

export const SIGNUP_OUTCOMES: readonly SignupOutcome[] = [
  'connected',
  'connected_business_app',
  'connected_unregistered',
  'cancelled',
  'expired',
  'not_configured',
  'no_waba',
  'no_number',
  'number_taken',
  'failed',
  'demo',
]

export function isSignupOutcome(v: string | null): v is SignupOutcome {
  return v !== null && (SIGNUP_OUTCOMES as readonly string[]).includes(v)
}
