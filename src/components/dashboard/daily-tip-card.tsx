'use client'

import { Lightbulb } from 'lucide-react'
import { useTranslations } from 'next-intl'

import { tipIndex } from '@/lib/dashboard/festivals'
import { useIstNow } from './use-ist-now'

/** One short WhatsApp selling tip, changing each day (IST). */
export function DailyTipCard() {
  const t = useTranslations('Home')
  const now = useIstNow()
  if (now === null) return null
  return (
    <section
      aria-label={t('tipTitle')}
      className="flex items-start gap-3 rounded-2xl border border-[#F1E2CC] dark:border-amber-500/25 bg-[#FBF5EC] dark:bg-amber-500/10 px-4 py-3.5"
    >
      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#E8A020]/15 text-[#9A6412] dark:text-amber-300">
        <Lightbulb className="size-4" aria-hidden />
      </span>
      <div className="min-w-0">
        <h3 className="text-xs font-semibold tracking-wide text-[#9A6412] dark:text-amber-300 uppercase">{t('tipTitle')}</h3>
        <p className="mt-0.5 text-sm leading-relaxed text-foreground">{t(`tips.t${tipIndex(now)}`)}</p>
      </div>
    </section>
  )
}
