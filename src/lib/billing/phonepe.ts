import { createHash, randomBytes, timingSafeEqual } from 'node:crypto'

// PhonePe Payment Gateway, Standard Checkout (PG v2), server side. Docs:
// https://developer.phonepe.com/payment-gateway/website-integration/standard-checkout/api-integration/api-reference/authorization
//
// Flow: OAuth token -> create payment (we get a PhonePe checkout URL and
// send the customer there) -> PhonePe sends them back to our redirect
// URL -> we ask the Order Status API whether it was paid. A webhook does
// the same check independently in case the customer never comes back.
//
// Settings come from the environment (Vercel project settings):
//   PHONEPE_CLIENT_ID, PHONEPE_CLIENT_SECRET, PHONEPE_CLIENT_VERSION
//       from the PhonePe Business dashboard, Developer Settings
//   PHONEPE_ENV               "sandbox" for UAT test keys; anything else is production
//   PHONEPE_WEBHOOK_USERNAME, PHONEPE_WEBHOOK_PASSWORD
//       the username and password typed into the dashboard's webhook form

export interface PhonePeConfig {
  clientId: string
  clientSecret: string
  clientVersion: string
  sandbox: boolean
}

/** The configured credentials, or null when PhonePe isn't set up. */
export function phonepeConfig(env: Record<string, string | undefined> = process.env): PhonePeConfig | null {
  const clientId = env.PHONEPE_CLIENT_ID?.trim()
  const clientSecret = env.PHONEPE_CLIENT_SECRET?.trim()
  const clientVersion = env.PHONEPE_CLIENT_VERSION?.trim() || '1'
  if (!clientId || !clientSecret) return null
  return { clientId, clientSecret, clientVersion, sandbox: env.PHONEPE_ENV?.trim().toLowerCase() === 'sandbox' }
}

export function phonepeUrls(cfg: Pick<PhonePeConfig, 'sandbox'>) {
  return cfg.sandbox
    ? {
        token: 'https://api-preprod.phonepe.com/apis/pg-sandbox/v1/oauth/token',
        pg: 'https://api-preprod.phonepe.com/apis/pg-sandbox',
      }
    : {
        token: 'https://api.phonepe.com/apis/identity-manager/v1/oauth/token',
        pg: 'https://api.phonepe.com/apis/pg',
      }
}

// One token per warm function instance, reused until a minute before it
// expires (PhonePe asks merchants not to fetch one per request).
let cachedToken: { key: string; token: string; expiresAt: number } | null = null

/** Test-only: forget the cached token. */
export function __resetPhonePeTokenCache() {
  cachedToken = null
}

export async function phonepeToken(cfg: PhonePeConfig, now = Date.now()): Promise<string> {
  const key = `${cfg.sandbox}:${cfg.clientId}:${cfg.clientVersion}`
  if (cachedToken && cachedToken.key === key && cachedToken.expiresAt - 60_000 > now) return cachedToken.token

  const res = await fetch(phonepeUrls(cfg).token, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: cfg.clientId,
      client_version: cfg.clientVersion,
      client_secret: cfg.clientSecret,
      grant_type: 'client_credentials',
    }),
  })
  const body = (await res.json().catch(() => null)) as
    | { access_token?: string; expires_at?: number; message?: string; code?: string }
    | null
  if (!res.ok || !body?.access_token) {
    throw new Error(`PhonePe token failed (${res.status}): ${body?.code ?? body?.message ?? 'no details'}`)
  }
  // expires_at is epoch seconds; fall back to 10 minutes if it's missing.
  const expiresAt = typeof body.expires_at === 'number' ? body.expires_at * 1000 : now + 10 * 60_000
  cachedToken = { key, token: body.access_token, expiresAt }
  return body.access_token
}

async function authedFetch(cfg: PhonePeConfig, path: string, init: RequestInit = {}): Promise<Response> {
  const token = await phonepeToken(cfg)
  return fetch(`${phonepeUrls(cfg).pg}${path}`, {
    ...init,
    headers: { 'Content-Type': 'application/json', Authorization: `O-Bearer ${token}`, ...(init.headers ?? {}) },
  })
}

/**
 * Our order id, sent to PhonePe as merchantOrderId and stored in
 * payments.razorpay_order_id (the column holds whichever gateway's id).
 * At most 63 characters; only letters, digits, "_" and "-".
 */
export function newMerchantOrderId(accountId: string, now = Date.now()): string {
  const acct = accountId.replace(/[^a-zA-Z0-9]/g, '').slice(0, 8)
  return `FU_${acct}_${now.toString(36)}_${randomBytes(4).toString('hex')}`
}

export function isPhonePeOrderId(id: string): boolean {
  return /^FU_[A-Za-z0-9_-]{1,60}$/.test(id)
}

export interface PhonePePayment {
  orderId: string
  redirectUrl: string
}

export async function createPhonePePayment(
  cfg: PhonePeConfig,
  input: {
    merchantOrderId: string
    amountPaise: number
    redirectUrl: string
    message: string
    /** udf1..udf10 only (free text up to 256 chars). */
    metaInfo?: Record<string, string>
  },
): Promise<PhonePePayment> {
  const res = await authedFetch(cfg, '/checkout/v2/pay', {
    method: 'POST',
    body: JSON.stringify({
      merchantOrderId: input.merchantOrderId,
      amount: input.amountPaise,
      expireAfter: 1200,
      metaInfo: input.metaInfo,
      paymentFlow: {
        type: 'PG_CHECKOUT',
        message: input.message.slice(0, 100),
        merchantUrls: { redirectUrl: input.redirectUrl },
      },
    }),
  })
  const body = (await res.json().catch(() => null)) as
    | { orderId?: string; redirectUrl?: string; code?: string; message?: string }
    | null
  if (!res.ok || !body?.redirectUrl || !body.orderId) {
    throw new Error(`PhonePe pay failed (${res.status}): ${body?.code ?? body?.message ?? 'no details'}`)
  }
  return { orderId: body.orderId, redirectUrl: body.redirectUrl }
}

export type PhonePeState = 'PENDING' | 'COMPLETED' | 'FAILED'

export interface PhonePeOrderStatus {
  state: PhonePeState
  amountPaise: number
  /** PhonePe's transaction id of the successful attempt, when there is one. */
  transactionId: string | null
}

export async function getPhonePeOrderStatus(cfg: PhonePeConfig, merchantOrderId: string): Promise<PhonePeOrderStatus> {
  const res = await authedFetch(cfg, `/checkout/v2/order/${encodeURIComponent(merchantOrderId)}/status?details=false`, {
    method: 'GET',
  })
  const body = (await res.json().catch(() => null)) as
    | {
        state?: string
        amount?: number
        code?: string
        message?: string
        paymentDetails?: { transactionId?: string; state?: string }[]
      }
    | null
  if (!res.ok || !body?.state) {
    throw new Error(`PhonePe status failed (${res.status}): ${body?.code ?? body?.message ?? 'no details'}`)
  }
  return parseOrderStatus(body)
}

export function parseOrderStatus(body: {
  state?: string
  amount?: number
  paymentDetails?: { transactionId?: string; state?: string }[]
}): PhonePeOrderStatus {
  const state: PhonePeState =
    body.state === 'COMPLETED' ? 'COMPLETED' : body.state === 'FAILED' ? 'FAILED' : 'PENDING'
  const attempts = body.paymentDetails ?? []
  const done = attempts.find((a) => a.state === 'COMPLETED') ?? attempts[0]
  return {
    state,
    amountPaise: typeof body.amount === 'number' ? body.amount : NaN,
    transactionId: done?.transactionId ?? null,
  }
}

/**
 * PhonePe's webhook (dashboard "SHA" option) sends
 * Authorization: SHA256(username:password) as hex. Accepts it with or
 * without a "SHA256 " prefix, in any letter case.
 */
export function verifyPhonePeWebhookAuth(
  username: string | undefined,
  password: string | undefined,
  header: string | null,
): boolean {
  if (!username || !password || !header) return false
  const expected = createHash('sha256').update(`${username}:${password}`).digest('hex')
  const got = header.trim().replace(/^sha256\s+/i, '').toLowerCase()
  const a = Buffer.from(expected, 'utf8')
  const b = Buffer.from(got, 'utf8')
  return a.length === b.length && timingSafeEqual(a, b)
}
