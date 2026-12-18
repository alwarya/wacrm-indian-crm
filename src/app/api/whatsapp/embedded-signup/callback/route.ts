import { NextResponse, type NextRequest } from 'next/server'
import { createClient as createAdminClient } from '@supabase/supabase-js'
import { requireRole, toErrorResponse, UnauthorizedError, ForbiddenError } from '@/lib/auth/account'
import { isDemoClient } from '@/lib/demo/mode'
import { encrypt } from '@/lib/whatsapp/encryption'
import {
  getPhoneNumberPlatform,
  listWabaPhoneNumbers,
  registerPhoneNumber,
  requestSmbAppDataSync,
  subscribeWabaToApp,
  MetaApiError,
} from '@/lib/whatsapp/meta-api'
import { explainMetaError } from '@/lib/whatsapp/meta-error-explain'
import {
  ES_MODE_COOKIE,
  ES_STATE_COOKIE,
  checkSignupState,
  embeddedSignupEnv,
  embeddedSignupRedirectUri,
  exchangeSignupCode,
  newRegistrationPin,
  inspectSignupToken,
  parseSignupMode,
  type SignupOutcome,
} from '@/lib/whatsapp/embedded-signup'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let _admin: any = null
function supabaseAdmin() {
  if (!_admin) {
    _admin = createAdminClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
    )
  }
  return _admin
}

function logMeta(step: string, err: unknown) {
  if (err instanceof MetaApiError) {
    console.error(`[embedded-signup] ${step} failed:`, err.message, {
      code: err.code,
      subcode: err.subcode,
      fbtrace_id: err.fbtraceId,
    })
  } else {
    console.error(`[embedded-signup] ${step} failed:`, err instanceof Error ? err.message : err)
  }
}

/**
 * GET /api/whatsapp/embedded-signup/callback?code=…&state=…
 *
 * Meta redirects here at the end of Embedded Signup. Finishes the
 * connection server-side and sends the admin back to Settings with
 * `?es=<outcome>`. Never echoes Meta's token or our app secret.
 */
export async function GET(request: NextRequest) {
  const settings = new URL('/settings?tab=whatsapp', request.nextUrl.origin)
  const done = (outcome: SignupOutcome) => {
    settings.searchParams.set('es', outcome)
    const res = NextResponse.redirect(settings)
    res.cookies.set(ES_STATE_COOKIE, '', { path: '/api/whatsapp/embedded-signup', maxAge: 0 })
    res.cookies.set(ES_MODE_COOKIE, '', { path: '/api/whatsapp/embedded-signup', maxAge: 0 })
    return res
  }

  try {
    const { supabase, accountId, userId } = await requireRole('admin')
    if (isDemoClient(supabase)) return done('demo')

    const params = request.nextUrl.searchParams
    const state = params.get('state')
    if (
      !checkSignupState({
        cookie: request.cookies.get(ES_STATE_COOKIE)?.value,
        state,
        accountId,
      })
    ) {
      return done('expired')
    }

    // The customer closed the dialog or declined permissions.
    if (params.get('error') || params.get('error_reason')) return done('cancelled')
    const code = params.get('code')
    if (!code) return done('cancelled')

    const env = embeddedSignupEnv()
    if (!env) return done('not_configured')

    const redirectUri = embeddedSignupRedirectUri(
      request.nextUrl.origin,
      process.env.NEXT_PUBLIC_SITE_URL,
    )

    let token: string
    try {
      token = await exchangeSignupCode({
        code,
        appId: env.appId,
        appSecret: env.appSecret,
        redirectUri,
      })
    } catch (err) {
      logMeta('code exchange', err)
      return done('failed')
    }

    let wabaIds: string[]
    let tokenExpiresAt: string | null
    try {
      ;({ wabaIds, expiresAt: tokenExpiresAt } = await inspectSignupToken({
        token,
        appId: env.appId,
        appSecret: env.appSecret,
      }))
    } catch (err) {
      logMeta('debug_token', err)
      return done('failed')
    }
    if (wabaIds.length === 0) return done('no_waba')

    // Find the first shared WABA with a number no other account owns.
    let wabaId: string | null = null
    let phoneNumberId: string | null = null
    let sawNumber = false
    for (const id of wabaIds) {
      let numbers
      try {
        numbers = await listWabaPhoneNumbers({ wabaId: id, accessToken: token })
      } catch (err) {
        logMeta('phone_numbers', err)
        continue
      }
      for (const n of numbers) {
        sawNumber = true
        const { data: claimed, error } = await supabaseAdmin()
          .from('whatsapp_config')
          .select('account_id')
          .eq('phone_number_id', n.id)
          .neq('account_id', accountId)
          .maybeSingle()
        if (error) {
          console.error('[embedded-signup] ownership check failed:', error.message)
          return done('failed')
        }
        if (!claimed) {
          wabaId = id
          phoneNumberId = n.id
          break
        }
      }
      if (phoneNumberId) break
    }
    if (!wabaId || !phoneNumberId) return done(sawNumber ? 'number_taken' : 'no_number')

    // Without the app subscription Meta delivers no webhooks at all.
    try {
      await subscribeWabaToApp({ wabaId, accessToken: token })
    } catch (err) {
      logMeta('subscribe_waba', err)
      return done('failed')
    }
    const subscribedAt = new Date().toISOString()

    // A number that stays on the WhatsApp Business app (coexistence) is
    // already registered by Meta, and /register must be skipped for it.
    // Ask Meta rather than trusting the button the admin pressed: in the
    // coexistence flow the customer can still choose a new number
    // instead. If Meta can't say, go by the flow they started.
    const mode = parseSignupMode(request.cookies.get(ES_MODE_COOKIE)?.value)
    let onBusinessApp = mode === 'business_app'
    try {
      const platform = await getPhoneNumberPlatform({ phoneNumberId, accessToken: token })
      onBusinessApp = platform.isOnBizApp
    } catch (err) {
      logMeta('phone platform', err)
    }

    // New Embedded Signup numbers have no two-step PIN; /register sets
    // one. If the number already had a PIN this fails, and the admin can
    // enter it under Settings like a manually connected number.
    let registeredAt: string | null = null
    let registrationError: string | null = null
    if (onBusinessApp) {
      registeredAt = new Date().toISOString()
    } else {
      try {
        await registerPhoneNumber({
          phoneNumberId,
          accessToken: token,
          pin: newRegistrationPin(),
        })
        registeredAt = new Date().toISOString()
      } catch (err) {
        logMeta('register', err)
        registrationError = explainMetaError(err, 'register', { phoneNumberId, wabaId }).summary
      }
    }

    const { data: existing } = await supabase
      .from('whatsapp_config')
      .select('id, verify_token')
      .eq('account_id', accountId)
      .maybeSingle()

    const now = new Date().toISOString()
    const row = {
      phone_number_id: phoneNumberId,
      waba_id: wabaId,
      access_token: encrypt(token),
      status: registrationError ? 'disconnected' : 'connected',
      connected_at: registrationError ? null : now,
      registered_at: registeredAt,
      subscribed_apps_at: subscribedAt,
      last_registration_error: registrationError,
      updated_at: now,
    }

    const { error: saveError } = existing
      ? await supabase.from('whatsapp_config').update(row).eq('account_id', accountId)
      : await supabase
          .from('whatsapp_config')
          .insert({ account_id: accountId, user_id: userId, verify_token: null, ...row })
    if (saveError) {
      console.error('[embedded-signup] save failed:', saveError.message)
      return done('failed')
    }

    // Separate write so a database without migration 083 still saves
    // the connection itself.
    const { error: expiryErr } = await supabase
      .from('whatsapp_config')
      .update({ access_token_expires_at: tokenExpiresAt })
      .eq('account_id', accountId)
    if (expiryErr) console.warn('[embedded-signup] token expiry not saved:', expiryErr.message)

    if (onBusinessApp) {
      // Bring the WhatsApp Business app's contacts and past chats into
      // FolloUp. Meta allows each sync once, within 24 hours of
      // onboarding, and sends the data to our webhook. Requested only
      // now, after the row is saved, so the webhook can match the
      // number to this account when the data arrives. A failure here
      // doesn't undo the connection: new messages still flow.
      for (const syncType of ['smb_app_state_sync', 'history'] as const) {
        try {
          const requestId = await requestSmbAppDataSync({
            phoneNumberId,
            accessToken: token,
            syncType,
          })
          console.info(`[embedded-signup] ${syncType} requested`, { request_id: requestId })
        } catch (err) {
          logMeta(`${syncType} sync`, err)
        }
      }
      return done('connected_business_app')
    }

    return done(registrationError ? 'connected_unregistered' : 'connected')
  } catch (error) {
    if (error instanceof UnauthorizedError || error instanceof ForbiddenError) {
      return toErrorResponse(error)
    }
    console.error('[embedded-signup/callback] failed:', error instanceof Error ? error.message : error)
    return done('failed')
  }
}
