'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useLocale } from 'next-intl'
import { ArrowRight } from 'lucide-react'

import { buttonVariants } from '@/components/ui/button'
import { fill, ONB } from '@/lib/onboarding/copy'
import { ONBOARDING_STEPS, stepNumber, UI_LANGS, type OnboardingStep, type UiLang } from '@/lib/onboarding/steps'

const RESUME_TITLE: Record<UiLang, string> = {
  en: 'Finish setting up your shop',
  hi: 'अपनी दुकान का सेटअप पूरा करें',
  mr: 'तुमच्या दुकानाचा सेटअप पूर्ण करा',
}
const RESUME_ACTION: Record<UiLang, string> = { en: 'Continue', hi: 'आगे बढ़ें', mr: 'पुढे चला' }

/**
 * Dashboard nudge back to /onboarding while setup is not finished.
 * Hidden when it is finished, for members who cannot edit it, or when
 * the onboarding table is not there yet (migration 085 not applied).
 */
export function OnboardingResumeCard() {
  const locale = useLocale()
  const lang: UiLang = (UI_LANGS as readonly string[]).includes(locale) ? (locale as UiLang) : 'en'
  const [resumeAt, setResumeAt] = useState<OnboardingStep | null>(null)

  useEffect(() => {
    let cancelled = false
    fetch('/api/onboarding')
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (cancelled || !json || json.progress?.completedAt || !json.canEdit) return
        setResumeAt(json.resumeAt ?? 'business')
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [])

  if (!resumeAt) return null
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-[#0b5d4f]/30 bg-[#e3f2ec] px-4 py-3 dark:bg-primary/15">
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-[#0b5d4f] dark:text-primary">{RESUME_TITLE[lang]}</p>
        <p className="text-xs text-[#0b5d4f]/80 dark:text-primary/80">
          {fill(ONB.stepOf[lang], { n: stepNumber(resumeAt), total: ONBOARDING_STEPS.length })}
        </p>
      </div>
      <Link href={`/onboarding?step=${resumeAt}`} className={buttonVariants({ size: 'sm' })}>
        {RESUME_ACTION[lang]} <ArrowRight aria-hidden />
      </Link>
    </div>
  )
}
