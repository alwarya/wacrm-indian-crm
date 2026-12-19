import { NextResponse } from 'next/server'
import { requireRole, toErrorResponse } from '@/lib/auth/account'
import { kakaMode } from '@/lib/kaka/mode'
import { kakaPreflight } from '@/lib/kaka/preflight'

/**
 * GET /api/kaka/preflight — for an admin of FolloUp's own account (the
 * one in KAKA_ACCOUNT_ID). Lists what must be fixed before Kaka goes live:
 * WhatsApp connected, no message automations or active Flows that would
 * also reply, migration 085 applied. Reads only; changes nothing.
 */
export async function GET() {
  try {
    const { supabase, accountId } = await requireRole('admin')
    const target = (process.env.KAKA_ACCOUNT_ID ?? '').trim()
    const result = await kakaPreflight(supabase, accountId)
    return NextResponse.json({
      mode: kakaMode(),
      thisIsTheKakaAccount: target !== '' && target === accountId,
      testNumbersSet: (process.env.KAKA_TEST_NUMBERS ?? '').trim() !== '',
      ...result,
    })
  } catch (err) {
    return toErrorResponse(err)
  }
}
