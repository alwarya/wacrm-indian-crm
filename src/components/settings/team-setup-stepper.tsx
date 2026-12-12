'use client';

import { Check, UserPlus } from 'lucide-react';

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
  const current = pendingInvites > 0 ? 2 : 1;
  const steps = [
    { n: 1, title: 'Invite a teammate', hint: 'Pick a role and create a link' },
    { n: 2, title: 'They open the link', hint: 'They sign up and join your shop' },
    { n: 3, title: 'Team ready', hint: 'Share chats and follow-ups' },
  ];

  return (
    <div className="overflow-hidden rounded-3xl border border-border/60 bg-card shadow-[0_1px_2px_rgba(11,20,26,0.06),0_8px_24px_-12px_rgba(11,20,26,0.18)]">
      <div className="bg-gradient-to-r from-[#0b6b5a] to-[#008069] px-5 py-4 text-white">
        <h2 className="text-base font-semibold">Set up your team in 3 steps</h2>
        <p className="mt-0.5 text-xs text-white/80">
          Right now only you can reply. Add a teammate so no customer waits.
        </p>
      </div>

      <ol className="grid gap-4 px-5 py-5 sm:grid-cols-3" aria-label="Team setup steps">
        {steps.map((s) => {
          const done = s.n < current;
          const active = s.n === current;
          return (
            <li key={s.n} className="flex items-start gap-3" aria-current={active ? 'step' : undefined}>
              <span
                className={cn(
                  'flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold',
                  done && 'bg-[#25d366] text-[#04332d]',
                  active && 'bg-[#008069] text-white ring-4 ring-[#008069]/15',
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
            className="bg-gradient-to-b from-[#09a37f] to-[#008069] text-white hover:opacity-95"
          >
            <UserPlus className="size-4" aria-hidden />
            Invite your first teammate
          </Button>
        </div>
      )}
      {current === 2 && (
        <p className="border-t border-border/60 px-5 py-3 text-xs text-muted-foreground">
          {pendingInvites} invite link{pendingInvites > 1 ? 's' : ''} waiting. Send it on WhatsApp. It appears below until they join.
        </p>
      )}
    </div>
  );
}
