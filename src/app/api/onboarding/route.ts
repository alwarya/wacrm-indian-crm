import { NextResponse } from 'next/server'
import { getCurrentAccount, requireRole, toErrorResponse } from '@/lib/auth/account'
import {
  applyStep,
  isOnboardingStep,
  OPTIONAL_STEPS,
  readyToGoLive,
  resumeStep,
  validateStep,
} from '@/lib/onboarding/steps'
import { applyStepToAccount, loadChecklist, loadProgress, saveProgress } from '@/lib/onboarding/store'

/**
 * GET /api/onboarding — saved progress, the step to resume at and the
 * go-live checklist, for the signed-in user's account.
 */
export async function GET() {
  try {
    const { supabase, accountId, role } = await getCurrentAccount()
    const progress = await loadProgress(supabase, accountId)
    const checklist = await loadChecklist(supabase, accountId, progress)
    return NextResponse.json({
      progress,
      resumeAt: resumeStep(progress),
      checklist,
      canEdit: role === 'owner' || role === 'admin',
    })
  } catch (err) {
    return toErrorResponse(err)
  }
}

/**
 * PUT /api/onboarding — save one step.
 * Body: { step, data } to save answers, { step, skip: true } for an
 * optional step, or { step: 'golive', finish: true } to finish.
 * Validation errors come back as 400 { errors: { field: key } }.
 */
export async function PUT(request: Request) {
  try {
    const { supabase, accountId } = await requireRole('admin')
    let body: Record<string, unknown>
    try {
      body = (await request.json()) as Record<string, unknown>
    } catch {
      return NextResponse.json({ errors: { form: 'saveFailed' } }, { status: 400 })
    }
    const step = body.step
    if (!isOnboardingStep(step)) {
      return NextResponse.json({ errors: { form: 'saveFailed' } }, { status: 400 })
    }

    let progress = await loadProgress(supabase, accountId)

    if (body.skip === true) {
      if (!OPTIONAL_STEPS.has(step)) {
        return NextResponse.json({ errors: { form: 'cannotSkip' } }, { status: 400 })
      }
      progress = applyStep(progress, step, { skipped: true })
    } else if (step === 'golive') {
      if (!readyToGoLive(progress)) {
        return NextResponse.json({ errors: { form: 'finishEarlier' } }, { status: 400 })
      }
      progress = applyStep(progress, 'golive', { skipped: false, value: {} })
      progress.completedAt = progress.completedAt ?? new Date().toISOString()
    } else {
      const v = validateStep(step, body.data)
      if (!v.ok) return NextResponse.json({ errors: v.errors }, { status: 400 })
      progress = applyStep(progress, step, { skipped: false, value: v.value })
      await applyStepToAccount(supabase, accountId, step, progress.data)
    }

    await saveProgress(supabase, accountId, progress)
    const checklist = await loadChecklist(supabase, accountId, progress)
    return NextResponse.json({ progress, resumeAt: resumeStep(progress), checklist })
  } catch (err) {
    return toErrorResponse(err)
  }
}
