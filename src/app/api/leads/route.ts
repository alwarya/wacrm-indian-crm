import { NextResponse } from 'next/server'
import { getLocale, getTranslations } from 'next-intl/server'
import { supabaseAdmin } from '@/lib/automations/admin-client'
import { isDemoModeServer } from '@/lib/demo/server-mode'
import { parseIndianMobile, toE164India } from '@/lib/leads/indian-mobile'
import { enforceRateLimit, getClientIp, RATE_LIMITS } from '@/lib/rate-limit'

/**
 * POST /api/leads — the home page "enter your WhatsApp number" box.
 *
 * Public. Validates an Indian mobile, requires the consent tick, drops
 * bots that fill the hidden `website` field, rate-limits per IP, and
 * stores the number in `marketing_leads` (migration 082) with the
 * service role. The browser then moves on to /signup with the number.
 * Demo mode stores nothing.
 */
export async function POST(request: Request) {
  const limited = await enforceRateLimit(`lead:${getClientIp(request)}`, RATE_LIMITS.leadCapture)
  if (limited) return limited

  const t = await getTranslations('Landing.lead')
  let body: Record<string, unknown>
  try {
    body = (await request.json()) as Record<string, unknown>
  } catch {
    return NextResponse.json({ error: t('errorInvalid') }, { status: 400 })
  }

  // Honeypot: people never see this field, simple bots fill it. Answer
  // like a success so the bot learns nothing.
  if (typeof body.website === 'string' && body.website.trim() !== '') {
    return NextResponse.json({ ok: true })
  }

  const national = parseIndianMobile(body.phone)
  if (!national) {
    return NextResponse.json({ error: t('errorInvalid') }, { status: 400 })
  }
  if (body.consent !== true) {
    return NextResponse.json({ error: t('errorConsent') }, { status: 400 })
  }

  if (await isDemoModeServer()) return NextResponse.json({ ok: true, phone: national })

  const locale = await getLocale()
  let failure: string | null = null
  try {
    const { error } = await supabaseAdmin().rpc('record_marketing_lead', {
      p_phone: toE164India(national),
      p_locale: locale,
      p_source: 'home',
      p_consent_text: t('consent'),
    })
    if (error) failure = error.message
  } catch (err) {
    failure = err instanceof Error ? err.message : String(err)
  }
  if (failure) {
    console.error('[leads] record_marketing_lead failed:', failure)
    // Don't block the visitor: they still go on to signup.
    return NextResponse.json({ ok: false, phone: national }, { status: 202 })
  }
  return NextResponse.json({ ok: true, phone: national })
}
