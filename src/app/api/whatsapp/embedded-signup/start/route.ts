import { NextResponse, type NextRequest } from 'next/server'
import { requireRole, toErrorResponse, UnauthorizedError, ForbiddenError } from '@/lib/auth/account'
import { isDemoClient } from '@/lib/demo/mode'
import { checkRateLimit, rateLimitResponse, RATE_LIMITS } from '@/lib/rate-limit'
import {
  ES_MODE_COOKIE,
  ES_STATE_COOKIE,
  ES_STATE_MAX_AGE_SECONDS,
  buildSignupDialogUrl,
  embeddedSignupEnv,
  embeddedSignupRedirectUri,
  newSignupState,
  parseSignupMode,
  stateCookieValue,
} from '@/lib/whatsapp/embedded-signup'

/**
 * GET /api/whatsapp/embedded-signup/start[?mode=business_app]
 *
 * `mode=business_app` opens Meta's flow for a number that stays on the
 * WhatsApp Business app (coexistence); no mode opens the normal flow.
 * Admin-only. Mints a one-time state, stores it (bound to the account)
 * in an httpOnly cookie and sends the browser to Meta's Embedded Signup
 * dialog. Meta comes back to ./callback.
 */
export async function GET(request: NextRequest) {
  const settings = new URL('/settings?tab=whatsapp', request.nextUrl.origin)
  try {
    const { supabase, accountId, userId } = await requireRole('admin')

    if (isDemoClient(supabase)) {
      settings.searchParams.set('es', 'demo')
      return NextResponse.redirect(settings)
    }

    const limit = await checkRateLimit(`whatsapp-admin:${userId}`, RATE_LIMITS.whatsappAdmin)
    if (!limit.success) return rateLimitResponse(limit)

    const env = embeddedSignupEnv()
    if (!env) {
      settings.searchParams.set('es', 'not_configured')
      return NextResponse.redirect(settings)
    }

    const state = newSignupState()
    const mode = parseSignupMode(request.nextUrl.searchParams.get('mode'))
    const redirectUri = embeddedSignupRedirectUri(
      request.nextUrl.origin,
      process.env.NEXT_PUBLIC_SITE_URL,
    )
    const res = NextResponse.redirect(
      buildSignupDialogUrl({ appId: env.appId, configId: env.configId, redirectUri, state, mode }),
    )
    const cookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      // Lax: the cookie must ride along on Meta's top-level GET redirect.
      sameSite: 'lax' as const,
      path: '/api/whatsapp/embedded-signup',
      maxAge: ES_STATE_MAX_AGE_SECONDS,
    }
    res.cookies.set(ES_STATE_COOKIE, stateCookieValue(state, accountId), cookieOptions)
    res.cookies.set(ES_MODE_COOKIE, mode, cookieOptions)
    return res
  } catch (error) {
    if (error instanceof UnauthorizedError || error instanceof ForbiddenError) {
      return toErrorResponse(error)
    }
    console.error('[embedded-signup/start] failed:', error instanceof Error ? error.message : error)
    settings.searchParams.set('es', 'failed')
    return NextResponse.redirect(settings)
  }
}
