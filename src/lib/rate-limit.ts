/**
 * Fixed-window rate limiter shared by every server instance.
 *
 * Counts live in Postgres (`public.rate_limits`, migration 080) and are
 * bumped atomically by the `rate_limit_hit` RPC, so a limit holds across
 * Vercel instances, regions and cold starts. Keys are SHA-256 hashed
 * before they are stored, so IPs and user ids never land in the table.
 *
 * If the shared store can't be reached (no Supabase configured, demo
 * env, a network error) the call falls back to the per-instance Map
 * below: limits get weaker, but requests are never refused because the
 * limiter itself failed. Tests use the Map directly.
 */

import { createHash } from 'node:crypto';
import { NextResponse } from 'next/server';
import { getT } from '@/lib/i18n/translate';
import { isSupabaseConfigured, isDemoEnvForced } from '@/lib/demo/mode';

const t = getT('LibErrors');

export interface RateLimitOptions {
  /** Max requests allowed in `windowMs`. */
  limit: number;
  /** Window size, milliseconds. */
  windowMs: number;
}

export interface RateLimitResult {
  success: boolean;
  /** Requests still allowed in the current window. */
  remaining: number;
  /** Unix ms when the bucket refills. */
  reset: number;
  limit: number;
}

interface Entry {
  count: number;
  resetAt: number;
}

const buckets = new Map<string, Entry>();

// Opportunistic cleanup. Running a sweep on every call would be
// quadratic; running it 1-in-N lets the Map self-drain without a
// background timer.
const LIGHT_SWEEP_EVERY = 1000;
let callsSinceSweep = 0;

function sweepExpired(now: number) {
  for (const [k, v] of buckets) {
    if (v.resetAt <= now) buckets.delete(k);
  }
}

/** Per-instance fallback. Exported for tests. */
export function checkRateLimitLocal(
  key: string,
  { limit, windowMs }: RateLimitOptions,
): RateLimitResult {
  const now = Date.now();

  callsSinceSweep += 1;
  if (callsSinceSweep >= LIGHT_SWEEP_EVERY) {
    callsSinceSweep = 0;
    sweepExpired(now);
  }

  const entry = buckets.get(key);

  if (!entry || entry.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { success: true, remaining: limit - 1, reset: now + windowMs, limit };
  }

  if (entry.count >= limit) {
    return { success: false, remaining: 0, reset: entry.resetAt, limit };
  }

  entry.count += 1;
  return {
    success: true,
    remaining: limit - entry.count,
    reset: entry.resetAt,
    limit,
  };
}

interface RateLimitRpcRow {
  allowed: boolean;
  remaining: number;
  reset_at: string;
}

/** Shared store only on a real deployment; never in unit tests. */
function sharedStoreEnabled(): boolean {
  if (process.env.VITEST) return false;
  return isSupabaseConfigured() && !isDemoEnvForced();
}

let warnedFallback = false;

/**
 * Count one request against `key` and say whether it's allowed. Await it:
 * the shared count is a database round trip.
 */
export async function checkRateLimit(
  key: string,
  options: RateLimitOptions,
): Promise<RateLimitResult> {
  if (!sharedStoreEnabled()) return checkRateLimitLocal(key, options);
  try {
    // Imported here so this module stays light for the routes that only
    // need the helpers, and so tests never construct a client.
    const { supabaseAdmin } = await import('@/lib/automations/admin-client');
    const { data, error } = await supabaseAdmin().rpc('rate_limit_hit', {
      p_key: createHash('sha256').update(key).digest('hex'),
      p_limit: options.limit,
      p_window_ms: options.windowMs,
    });
    const row = (Array.isArray(data) ? data[0] : data) as RateLimitRpcRow | null;
    if (error || !row) throw error ?? new Error('rate_limit_hit returned no row');
    return {
      success: row.allowed,
      remaining: row.remaining,
      reset: new Date(row.reset_at).getTime(),
      limit: options.limit,
    };
  } catch (err) {
    if (!warnedFallback) {
      warnedFallback = true;
      console.warn('[rate-limit] shared store unavailable, using per-instance limits:', err);
    }
    return checkRateLimitLocal(key, options);
  }
}

/**
 * Standard 429 response with the headers clients expect (RFC 6585 +
 * draft-ietf-httpapi-ratelimit-headers). Callers just `return` this.
 */
export function getClientIp(request: Request): string {
  const realIp = request.headers.get('x-real-ip')?.trim();
  if (realIp) return realIp;
  const forwardedFor = request.headers.get('x-forwarded-for');
  if (forwardedFor) {
    const hops = forwardedFor
      .split(',')
      .map((hop) => hop.trim())
      .filter(Boolean);
    const proxyAppended = hops[hops.length - 1];
    if (proxyAppended) return proxyAppended;
  }
  return 'unknown';
}

export function rateLimitResponse(result: RateLimitResult): NextResponse {
  const retryAfterSec = Math.max(1, Math.ceil((result.reset - Date.now()) / 1000));
  return NextResponse.json(
    {
      error: t('rateLimitExceeded'),
      retry_after_seconds: retryAfterSec,
    },
    {
      status: 429,
      headers: {
        'Retry-After': String(retryAfterSec),
        'X-RateLimit-Limit': String(result.limit),
        'X-RateLimit-Remaining': String(result.remaining),
        'X-RateLimit-Reset': String(Math.ceil(result.reset / 1000)),
      },
    },
  );
}

/** `checkRateLimit` + `rateLimitResponse`: a 429 to return, or null. */
export async function enforceRateLimit(
  key: string,
  options: RateLimitOptions,
): Promise<NextResponse | null> {
  const result = await checkRateLimit(key, options);
  return result.success ? null : rateLimitResponse(result);
}

/** Preconfigured budgets, tweak here not at call sites. */
export const RATE_LIMITS = {
  /** Individual message send. 60/min per user = one per second
   *  sustained, comfortable for a live human typing. */
  send: { limit: 60, windowMs: 60_000 },
  /** Broadcast dispatch. NOT one call per campaign: the wizard fans a
   *  campaign out over `/api/whatsapp/broadcast` in batches of 10
   *  recipients, roughly one call every 1–2 s, so a 1 000-recipient
   *  send is ~100 calls over several minutes. This bucket was 5/min on
   *  the assumption of one call per campaign, which meant everything
   *  past the first ~50 recipients came back 429 and was recorded as a
   *  failed recipient (issue #472). 60/min per user carries the wizard's
   *  pacing with headroom while still bounding a script in a loop;
   *  Meta's own per-number limits remain the real throughput ceiling. */
  broadcast: { limit: 60, windowMs: 60_000 },
  /** Reaction add/swap/remove. More permissive than send — users
   *  fidget with reactions and a single "swap" is actually two calls
   *  (remove + add) under the hood. */
  react: { limit: 120, windowMs: 60_000 },
  /** Invitation peek (public, per-IP). 30/min lets a forwarded link
   *  retry a handful of times under flaky connectivity without
   *  enabling brute-force token enumeration. With 256-bit tokens the
   *  enumeration risk is theoretical; this is belt-and-braces. */
  invitationPeek: { limit: 30, windowMs: 60_000 },
  /** WhatsApp webhook verification GET (public, per-IP). Meta calls it
   *  once when the webhook is saved; each call decrypts every stored
   *  verify token, so an unauthenticated loop is costly. 20/min leaves
   *  room for a few manual retries in Meta's dashboard. */
  webhookVerify: { limit: 20, windowMs: 60_000 },
  /** Invitation redeem (authed, per-IP+user). Tighter than peek —
   *  successful redemption mutates two profiles and an invite row, so
   *  the abuse surface is "spam join attempts." */
  invitationRedeem: { limit: 10, windowMs: 60_000 },
  /** Admin-only account / member-management actions: create/revoke
   *  invitation, rename account, change member role, remove member,
   *  transfer ownership. 30/min per user is comfortably above any
   *  realistic legitimate use (the Members tab is a clicks-only UI)
   *  while still bounding accidental abuse from a script run in a
   *  loop or a compromised admin session spamming role flips. */
  adminAction: { limit: 30, windowMs: 60_000 },
  /** Public REST API (`/api/v1/*`), keyed per API key. 120/min ≈ 2
   *  req/s sustained — comfortable for a polling integration or an
   *  automation firing on inbound events, while bounding a runaway
   *  script. Like every bucket here it's per-process; a multi-
   *  instance deploy needs the Redis swap described at the top of
   *  this file (the per-key call sites don't change). */
  publicApi: { limit: 120, windowMs: 60_000 },
  /** AI draft-reply generation, per user. 20/min is generous for an
   *  agent clicking "Draft with AI" while working a thread, and bounds
   *  spend on the account's own LLM key against an accidental
   *  hold-down / script. */
  aiDraft: { limit: 20, windowMs: 60_000 },
  /** AI draft-reply generation, per account. Caps the WHOLE team's
   *  draws on the one shared BYO provider key — without this, N agents
   *  each under their per-user limit could still stampede the account's
   *  key past the provider's own rate limit. 60/min ≈ three busy agents
   *  drafting flat-out. */
  aiDraftAccount: { limit: 60, windowMs: 60_000 },
  /** AI auto-reply generation, per account. The per-conversation cap
   *  (`auto_reply_max_per_conversation`) bounds one thread; this bounds
   *  the whole account across threads, so a burst of inbound from many
   *  customers at once can't run the BYO key past the provider's limit
   *  or the owner's budget. 30/min is generous for organic inbound while
   *  capping a stampede; excess inbounds simply don't get an auto-reply
   *  (they still land in the inbox for a human). */
  aiAutoReplyAccount: { limit: 30, windowMs: 60_000 },
  /** Home-page phone-number lead box (public, per-IP). A real visitor
   *  submits once or twice; 5 per 10 minutes bounds a script filling the
   *  leads table. */
  leadCapture: { limit: 5, windowMs: 600_000 },
  whatsappAdmin: { limit: 30, windowMs: 60_000 },
  whatsappHealth: { limit: 30, windowMs: 60_000 },
  whatsappMedia: { limit: 240, windowMs: 60_000 },
  automationTrigger: { limit: 30, windowMs: 60_000 },
  /** Billing checkout/verify and referral claims, per account. Real use
   *  is a handful of clicks; this bounds a script against the payment gateway and
   *  the credit ledger. */
  billing: { limit: 20, windowMs: 60_000 },
  /** Create/edit/delete of quick replies, flows and automations, per
   *  user. A flow editor autosaving is well under this. */
  contentWrite: { limit: 60, windowMs: 60_000 },
  /** Demo data API, per IP. Every demo page load makes several queries. */
  demoQuery: { limit: 600, windowMs: 60_000 },
  /** Demo session/reset/custom and the live-update stream, per IP. The
   *  stream reconnects about every 25 s. */
  demoSession: { limit: 30, windowMs: 60_000 },
} as const;

/** Test-only helper. Clears the in-memory state so unit tests don't
 *  leak buckets across files. Not wired up in production code. */
export function __resetRateLimitForTests() {
  buckets.clear();
  callsSinceSweep = 0;
}
