'use client';

import { Check, UserPlus } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

/**
 * Three-step "set up your team" card, shown while the owner is the only
 * member. Teammates join through an invite link (no passwords are shared).
 */
export function TeamSetupStepper({
  pendingInvites,
  canInvite,
  onInvite,
}: {
  pendingInvites: number;
  canInvite: boolean;
  onInvite: () => void;
}) {
  const t = useTranslations('Settings.teamStepper');
  const current = pendingInvites > 0 ? 2 : 1;
  const steps = [
    { n: 1, title: t('step1Title'), hint: t('step1Hint') },
    { n: 2, title: t('step2Title'), hint: t('step2Hint') },
    { n: 3, title: t('step3Title'), hint: t('step3Hint') },
  ];

  return (
    <div className="overflow-hidden rounded-2xl bg-card shadow-[0_1px_3px_rgba(2,61,57,0.06),0_8px_24px_rgba(2,61,57,0.05)]">
      <div className="bg-gradient-to-r from-[#0b5d4f] to-[#128c7e] px-5 py-4 text-white">
        <h2 className="text-base font-semibold">{t('title')}</h2>
        <p className="mt-0.5 text-xs text-white/80">
          {t('subtitle')}
        </p>
      </div>

      <ol className="grid gap-4 px-5 py-5 sm:grid-cols-3" aria-label={t('stepsLabel')}>
        {steps.map((s) => {
          const done = s.n < current;
          const active = s.n === current;
          return (
            <li key={s.n} className="flex items-start gap-3" aria-current={active ? 'step' : undefined}>
              <span
                className={cn(
                  'flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold',
                  done && 'bg-[#25d366] text-[#04332d]',
                  active && 'bg-[#0b5d4f] text-white ring-4 ring-[#0b5d4f]/15',
                  !done && !active && 'bg-muted text-muted-foreground',
                )}
              >
                {done ? <Check className="size-4" aria-hidden /> : s.n}
              </span>
              <span className="min-w-0">
                <span
                  className={cn(
                    'block text-sm font-medium',
                    active ? 'text-foreground' : 'text-muted-foreground',
                  )}
                >
                  {s.title}
                </span>
                <span className="block text-xs text-muted-foreground">{s.hint}</span>
              </span>
            </li>
          );
        })}
      </ol>

      {canInvite && current === 1 && (
        <div className="border-t border-border/60 px-5 py-3">
          <Button
            onClick={onInvite}
            className="bg-primary hover:bg-primary-hover text-white hover:opacity-95"
          >
            <UserPlus className="size-4" aria-hidden />
            {t('inviteFirst')}
          </Button>
        </div>
      )}
      {current === 2 && (
        <p className="border-t border-border/60 px-5 py-3 text-xs text-muted-foreground">
          {t('waiting', { count: pendingInvites })}
        </p>
      )}
    </div>
  );
}
