import { NextResponse } from 'next/server'
import { requireRole, toErrorResponse } from '@/lib/auth/account'
import { adminClientForRequest } from '@/lib/supabase/request-admin'
import { isUuid } from '@/lib/api/v1/pagination'
import {
  resolveQuickReplyPatch,
  type StoredQuickReply,
} from '@/lib/quick-replies/patch'
import { getRequestT } from '@/lib/i18n/translate-request'
import { dbErrorResponse } from '@/lib/api/db-error'
import { enforceRateLimit, RATE_LIMITS } from '@/lib/rate-limit'

const t = getRequestT('Api')

function notFound() {
  return NextResponse.json({ error: t('common.notFound') }, { status: 404 })
}

// Update / delete a single quick reply. Quick replies are account-
// shared, so every mutation is scoped by `account_id` (the service-role
// client bypasses the agent-gated RLS, so both the role check and the
// account scope are enforced here).

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params
  let ctx
  try {
    ctx = await requireRole('agent')
  } catch (err) {
    return toErrorResponse(err)
  }
  const limited = await enforceRateLimit(`content-write:${ctx.userId}`, RATE_LIMITS.contentWrite)
  if (limited) return limited

  const body = await request.json().catch(() => null)
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return NextResponse.json({ error: t('common.invalidJson') }, { status: 400 })
  }
  if (!isUuid(id)) return notFound()

  const { data: stored, error: loadError } = await (await adminClientForRequest())
    .from('quick_replies')
    .select('kind, content_text, interactive_payload')
    .eq('id', id)
    .eq('account_id', ctx.accountId)
    .maybeSingle()
  if (loadError) return dbErrorResponse('/api/quick-replies/[id]', loadError)
  if (!stored) return notFound()

  const patch = resolveQuickReplyPatch(body, stored as StoredQuickReply)
  if (!patch.ok) return NextResponse.json({ error: patch.error }, { status: 400 })

  if (Object.keys(patch.update).length === 0) {
    return NextResponse.json({ ok: true })
  }

  const { error } = await (await adminClientForRequest())
    .from('quick_replies')
    .update(patch.update)
    .eq('id', id)
    .eq('account_id', ctx.accountId)
  if (error) return dbErrorResponse('/api/quick-replies/[id]', error)
  return NextResponse.json({ ok: true })
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params
  let ctx
  try {
    ctx = await requireRole('agent')
  } catch (err) {
    return toErrorResponse(err)
  }
  const limited = await enforceRateLimit(`content-write:${ctx.userId}`, RATE_LIMITS.contentWrite)
  if (limited) return limited

  if (!isUuid(id)) return notFound()

  const { data: deleted, error } = await (await adminClientForRequest())
    .from('quick_replies')
    .delete()
    .eq('id', id)
    .eq('account_id', ctx.accountId)
    .select('id')
  if (error) return dbErrorResponse('/api/quick-replies/[id]', error)
  if (!deleted || deleted.length === 0) return notFound()
  return NextResponse.json({ ok: true })
}
