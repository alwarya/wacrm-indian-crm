'use client'

import Link from 'next/link'
import { AlertTriangle } from 'lucide-react'
import { useTranslations } from 'next-intl'

import { useWhatsAppHealth } from '@/hooks/use-whatsapp-health'
import { cn } from '@/lib/utils'

/**
 * Shown when Meta rates the number's quality medium (YELLOW) or low (RED).
 * A low rating can cut the daily messaging limit, so this carries Meta's
 * three most useful fixes in plain words. Renders nothing otherwise.
 */
export function WhatsAppQualityWarning({ className }: { className?: string }) {
  const t = useTranslations('WhatsAppQuality')
  const health = useWhatsAppHealth()
  if (health?.state !== 'connected') return null
  if (health.quality !== 'YELLOW' && health.quality !== 'RED') return null
  const low = health.quality === 'RED'

  return (
    <div
      role="status"
      className={cn(
        'flex gap-3 rounded-xl border px-4 py-3 text-sm',
        low
          ? 'border-status-critical/30 bg-status-critical/10 text-foreground'
          : 'border-status-warning/30 bg-status-warning/10 text-foreground',
        className,
      )}
    >
      <AlertTriangle
        className={cn('mt-0.5 size-4 shrink-0', low ? 'text-status-critical' : 'text-status-warning')}
        aria-hidden
      />
      <div className="min-w-0 space-y-1.5">
        <p className="font-semibold">{low ? t('titleLow') : t('titleMedium')}</p>
        <p className="text-muted-foreground">{t('why')}</p>
        <ul className="list-disc space-y-0.5 pl-4 text-muted-foreground">
          <li>{t('tipOptIn')}</li>
          <li>{t('tipFewer')}</li>
          <li>{t('tipTemplates')}</li>
        </ul>
        <Link href="/templates" className="inline-block font-medium text-primary underline-offset-4 hover:underline">
          {t('checkTemplates')}
        </Link>
      </div>
    </div>
  )
}
