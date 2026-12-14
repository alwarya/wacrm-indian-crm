'use client';

import { useState } from 'react';
import { useFormatter, useLocale, useTranslations } from 'next-intl';
import { AlertTriangle, CheckCircle2, Loader2, RefreshCw, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export type RegistrationProbe = {
  live: boolean;
  checks: Record<string, boolean | null>;
  errors?: string[];
  last_registration_error?: string | null;
  registered_at?: string | null;
  subscribed_apps_at?: string | null;
};

type Props = {
  /** When Meta's /register last succeeded for this number (null = never). */
  registeredAt: string | null | undefined;
  lastRegistrationError: string | null;
  verifying: boolean;
  onVerify: () => void;
  probe: RegistrationProbe | null;
};

/**
 * "Is WhatsApp actually sending us messages?" Credentials being valid is
 * necessary but not sufficient: without a successful /register call Meta
 * drops every inbound event, so this state gets its own block.
 */
export function WebhookRegistrationStatus({
  registeredAt,
  lastRegistrationError,
  verifying,
  onVerify,
  probe,
}: Props) {
  const t = useTranslations('Settings.whatsapp');
  const locale = useLocale();
  const format = useFormatter();
  // Captured once per mount so "3 days ago" stays stable across re-renders.
  const [now] = useState(() => new Date());

  const live = Boolean(registeredAt);
  const since = registeredAt ? new Date(registeredAt) : null;
  const sinceValid = since !== null && !Number.isNaN(since.getTime());

  // English UI reads dates the Indian way (14 Dec 2026, 4:30 pm); every
  // other locale uses its own conventions.
  const sinceLabel = sinceValid
    ? new Intl.DateTimeFormat(locale === 'en' ? 'en-IN' : locale, {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
      }).format(since)
    : null;

  return (
    <section
      aria-labelledby="webhook-status-title"
      aria-busy={verifying}
      className={cn(
        'rounded-2xl border bg-card p-4 shadow-[0_1px_3px_rgba(3,62,46,0.06),0_4px_16px_rgba(3,62,46,0.05)] sm:p-5',
        live ? 'border-border' : 'border-status-warning/40',
      )}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <div className="flex min-w-0 flex-1 items-start gap-4">
          <span
            aria-hidden
            className={cn(
              'flex size-10 shrink-0 items-center justify-center rounded-xl',
              live ? 'bg-primary-soft text-primary' : 'bg-status-warning/15 text-status-warning',
            )}
          >
            {live ? <CheckCircle2 className="size-5" /> : <AlertTriangle className="size-5" />}
          </span>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <h3 id="webhook-status-title" className="text-base font-bold leading-6 text-foreground">
                {live ? t('liveTitle') : t('notLiveTitle')}
              </h3>
              <span
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-semibold',
                  live ? 'bg-primary-soft text-primary' : 'bg-status-warning/15 text-status-warning',
                )}
              >
                <span
                  aria-hidden
                  className={cn('size-1.5 rounded-full', live ? 'bg-status-good' : 'bg-status-warning')}
                />
                {live ? t('livePill') : t('needsSetupPill')}
              </span>
            </div>

            {live ? (
              <>
                <p className="mt-1 text-sm leading-5 text-muted-foreground">
                  {sinceValid ? (
                    <time dateTime={since.toISOString()}>
                      {t.rich('liveSince', {
                        date: sinceLabel ?? '',
                        ago: format.relativeTime(since, now),
                        nowrap: (chunks) => <span className="whitespace-nowrap">{chunks}</span>,
                      })}
                    </time>
                  ) : (
                    t('liveSinceUnknown')
                  )}
                </p>
                <p className="mt-2 text-xs leading-5 text-muted-foreground">{t('liveHint')}</p>
              </>
            ) : (
              <p className="mt-1 text-sm leading-5 text-muted-foreground">
                {lastRegistrationError ? (
                  <>
                    {t('lastAttemptFailed')}
                    <span className="font-medium text-status-critical">&quot;{lastRegistrationError}&quot;</span>
                    . {t('retryHint')}
                  </>
                ) : (
                  t('noRegistrationHint')
                )}
              </p>
            )}
          </div>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={onVerify}
          disabled={verifying}
          className="ml-14 h-9 self-start sm:ml-0"
        >
          {verifying ? (
            <Loader2 className="size-4 animate-spin" aria-hidden />
          ) : (
            <RefreshCw className="size-4" aria-hidden />
          )}
          {verifying ? t('checking') : t('verifyWithMeta')}
        </Button>
      </div>

      {probe && (
        <div
          role="status"
          className="mt-4 space-y-2 rounded-xl border border-border bg-card-2 px-4 py-3 text-xs sm:ml-14"
        >
          <p className="font-semibold text-foreground">
            {t('diagnosticLastRun')}
            <span className={probe.live ? 'text-status-good' : 'text-status-warning'}>
              {probe.live ? t('live') : t('notLive')}
            </span>
          </p>
          <ul className="space-y-1 text-muted-foreground">
            {Object.entries(probe.checks).map(([k, v]) => (
              <li key={k} className="flex items-center gap-2">
                {v === true ? (
                  <CheckCircle2 className="size-3.5 shrink-0 text-status-good" aria-hidden />
                ) : v === false ? (
                  <XCircle className="size-3.5 shrink-0 text-status-critical" aria-hidden />
                ) : (
                  <span className="size-3.5 shrink-0 rounded-full border border-border" aria-hidden />
                )}
                <code>{k}</code>
              </li>
            ))}
          </ul>
          {(probe.errors ?? []).length > 0 && (
            <ul className="list-disc space-y-1 pl-4 text-status-critical">
              {probe.errors?.map((e, i) => (
                <li key={i}>{e}</li>
              ))}
            </ul>
          )}
        </div>
      )}
    </section>
  );
}
