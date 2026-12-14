import { NextResponse } from 'next/server'
import { getCurrentAccount, toErrorResponse } from '@/lib/auth/account'
import { checkRateLimit, rateLimitResponse, RATE_LIMITS } from '@/lib/rate-limit'
import {
  CHAT_MEDIA_BUCKET,
  chatMediaAccountFolder,
  chatMediaPathFromProxyUrl,
  chatMediaProxyUrl,
} from '@/lib/storage/chat-media-url'

/**
 * Private `chat-media` objects for the signed-in member.
 *
 * The browser asks for `/api/media/chat-media/<path>`; this checks the
 * session, checks that the path is in the caller's account folder, and
 * redirects to a short-lived signed URL. The URL is signed with the
 * caller's own client, so the bucket's RLS SELECT policy (migration 055)
 * is checked as well.
 */

/** Signed URL lifetime. */
const SIGNED_URL_TTL_SECONDS = 60 * 60
/** How long the browser may reuse the redirect; shorter than the TTL. */
const REDIRECT_MAX_AGE_SECONDS = 50 * 60

const notFound = () =>
  new NextResponse(null, { status: 404, headers: { 'Cache-Control': 'no-store' } })

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ path: string[] }> },
) {
  const { path: segments } = await params
  // Re-encode and parse through the same helper the client uses, so the
  // path rules (no empty, `.` or `..` segments) live in one place.
  const path = chatMediaPathFromProxyUrl(
    chatMediaProxyUrl((segments ?? []).join('/')),
  )
  if (!path) return notFound()

  let ctx
  try {
    ctx = await getCurrentAccount()
  } catch (err) {
    return toErrorResponse(err)
  }

  const limit = await checkRateLimit(`chat-media:${ctx.userId}`, RATE_LIMITS.whatsappMedia)
  if (!limit.success) return rateLimitResponse(limit)

  // Same answer for "another account's file" and "no such file", so the
  // route can't be used to test whether a path exists.
  if (chatMediaAccountFolder(path) !== `account-${ctx.accountId}`) return notFound()

  const { data, error } = await ctx.supabase.storage
    .from(CHAT_MEDIA_BUCKET)
    .createSignedUrl(path, SIGNED_URL_TTL_SECONDS)
  if (error || !data?.signedUrl) return notFound()

  return NextResponse.redirect(data.signedUrl, {
    status: 302,
    headers: {
      'Cache-Control': `private, max-age=${REDIRECT_MAX_AGE_SECONDS}`,
      'Referrer-Policy': 'no-referrer',
    },
  })
}
