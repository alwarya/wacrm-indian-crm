import { redirect } from 'next/navigation'
import { cookies } from 'next/headers'

import { OnboardingWizard } from '@/components/onboarding/onboarding-wizard'
import { getCurrentAccount, UnauthorizedError } from '@/lib/auth/account'
import { LOCALE_COOKIE } from '@/i18n/locales'
import { parseIndianMobile } from '@/lib/leads/indian-mobile'
import { isOnboardingStep, resumeStep, UI_LANGS, type UiLang } from '@/lib/onboarding/steps'
import { loadChecklist, loadProgress } from '@/lib/onboarding/store'
import { emptyProgress } from '@/lib/onboarding/steps'

export const dynamic = 'force-dynamic'

/**
 * /onboarding — the new-user setup journey. One step at a time, saved
 * after every step; reopening the page resumes at the first open step
 * (or at ?step= when the owner goes back to change an answer).
 */
export default async function OnboardingPage({
  searchParams,
}: {
  searchParams: Promise<{ step?: string }>
}) {
  let ctx: Awaited<ReturnType<typeof getCurrentAccount>>
  try {
    ctx = await getCurrentAccount()
  } catch (err) {
    if (err instanceof UnauthorizedError) redirect('/login')
    throw err
  }

  const { supabase, accountId, role } = ctx
  // Before migration 085 is applied the table is missing: start empty
  // rather than failing the page (saving will show a clear error).
  const progress = await loadProgress(supabase, accountId).catch(() => emptyProgress())
  const checklist = await loadChecklist(supabase, accountId, progress)

  const cookieLang = (await cookies()).get(LOCALE_COOKIE)?.value
  const lang: UiLang = (UI_LANGS as readonly string[]).includes(cookieLang ?? '') ? (cookieLang as UiLang) : 'en'

  const { data: userData } = await supabase.auth.getUser()
  const hint = parseIndianMobile(String(userData.user?.user_metadata?.whatsapp_phone ?? ''))

  const { step } = await searchParams
  return (
    <OnboardingWizard
      initial={{ progress, resumeAt: resumeStep(progress), checklist, canEdit: role === 'owner' || role === 'admin' }}
      initialLang={lang}
      phoneHint={hint}
      startAt={isOnboardingStep(step) ? step : null}
    />
  )
}
