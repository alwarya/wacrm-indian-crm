import { NextResponse } from 'next/server'
import { requireRole, toErrorResponse } from '@/lib/auth/account'
import { isDemoClient } from '@/lib/demo/mode'

const ALLOWED_STATUSES = new Set(['APPROVED', 'REJECTED', 'PENDING'])

/**
 * Demo-only endpoint to simulate Meta template review outcomes
 * (`PENDING` -> `APPROVED` / `REJECTED`) without bypassing production Meta sync.
 */
export async function POST(request: Request) {
  try {
    const { supabase, accountId } = await requireRole('admin')
    if (!isDemoClient(supabase)) {
      return NextResponse.json(
        { error: 'Demo status simulation is only available in Demo Mode' },
        { status: 400 },
      )
    }

    const body = (await request.json()) as {
      id?: string
      status?: string
      rejection_reason?: string | null
    }
    const id = body.id?.trim()
    const status = body.status?.toUpperCase() ?? ''
    if (!id || !ALLOWED_STATUSES.has(status)) {
      return NextResponse.json(
        { error: 'Valid template id and status (APPROVED | REJECTED | PENDING) are required' },
        { status: 400 },
      )
    }

    const patch: Record<string, unknown> = {
      status,
      rejection_reason:
        status === 'REJECTED'
          ? body.rejection_reason?.trim() ||
            'Simulated rejection: promotional wording missing explicit customer opt-out footer.'
          : null,
    }

    const { data, error } = await supabase
      .from('message_templates')
      .update(patch)
      .eq('id', id)
      .eq('account_id', accountId)
      .select()
      .single()

    if (error || !data) {
      return NextResponse.json(
        { error: error?.message || 'Template not found' },
        { status: 404 },
      )
    }

    return NextResponse.json({ template: data })
  } catch (error) {
    return toErrorResponse(error)
  }
}
