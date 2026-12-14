'use client';

import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  PlugZap,
  RotateCcw,
  Store,
  UserCog,
} from 'lucide-react';
import { toast } from 'sonner';
import { useTranslations } from 'next-intl';
import { createClient } from '@/lib/supabase/client';
import { useAuth } from '@/hooks/use-auth';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { DemoMyBusinessCard } from '@/components/demo/demo-my-business-card';
import {
  DEMO_ADMIN_ID,
  DEMO_AGENT_ID,
  DEMO_OWNER_ID,
  disableDemoModeBrowser,
  enableDemoModeBrowser,
} from '@/lib/demo/mode';
import { hasSavedWhatsAppNumber } from '@/lib/whatsapp/connection';

// Role only: the people's names differ per demo business (a "Demo My
// Business" shop has its own owner), so a fixed "Rajesh" was wrong there.
const DEMO_USERS = [
  { id: DEMO_OWNER_ID, role: 'owner' },
  { id: DEMO_ADMIN_ID, role: 'admin' },
  { id: DEMO_AGENT_ID, role: 'agent' },
] as const;

export function DemoBanner() {
  const t = useTranslations('DemoBanner');
  const tRoles = useTranslations('Settings.roles');
  const { user, accountId, isDemoMode, refreshProfile } = useAuth();
  const [waConnected, setWaConnected] = useState<boolean | null>(null);
  const [resetting, setResetting] = useState(false);
  const [clearing, setClearing] = useState(false);
  const [tryAnotherOpen, setTryAnotherOpen] = useState(false);

  useEffect(() => {
    if (!accountId) return;
    let cancelled = false;
    const supabase = createClient();
    supabase
      .from('whatsapp_config')
      .select('phone_number_id')
      .eq('account_id', accountId)
      .maybeSingle()
      .then(({ data }) => {
        if (!cancelled) {
          setWaConnected(hasSavedWhatsAppNumber(data));
        }
      });
    return () => {
      cancelled = true;
    };
  }, [accountId, isDemoMode]);

  const showBanner = isDemoMode || waConnected === false;
  if (!showBanner) return null;

  async function handleSwitchRole(nextUserId: string) {
    enableDemoModeBrowser(nextUserId);
    await fetch('/api/demo/session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'enable', userId: nextUserId }),
    });
    window.location.reload();
  }

  async function handleResetDemo() {
    setResetting(true);
    try {
      const res = await fetch('/api/demo/reset', { method: 'POST' });
      if (!res.ok) throw new Error('Failed to reset demo data');
      toast.success('Demo data reset to fresh Indian SMB seed');
      await refreshProfile();
      window.location.reload();
    } catch {
      toast.error('Could not reset demo data');
    } finally {
      setResetting(false);
    }
  }

  async function handleClearDemoAndConnect() {
    setClearing(true);
    try {
      disableDemoModeBrowser();
      await fetch('/api/demo/custom', { method: 'DELETE' }).catch(() => {});
      window.location.href = '/settings?tab=whatsapp';
    } catch {
      setClearing(false);
    }
  }

  return (
    <>
      <div
        role="status"
        data-testid="demo-mode-banner"
        className="flex items-center justify-between gap-3 border-b border-[#d1d7db] bg-[#eaf4f1] px-3 py-1.5 text-xs text-[#111b21] dark:border-[#222d34] dark:bg-[#005c4b] dark:text-[#e9edef] sm:px-4"
      >
        <div className="flex min-w-0 items-center gap-2 font-medium">
          <AlertTriangle className="hidden h-4 w-4 shrink-0 text-[#0b5d4f] sm:block dark:text-[#25d366]" />
          <span className="truncate"><span className="sm:hidden">{t('textShort')}</span><span className="hidden sm:inline">{t('text')}</span></span>
        </div>

        <div className="flex shrink-0 items-center gap-2 overflow-x-auto">
          {isDemoMode && (
            <>
              <button
                type="button"
                onClick={() => setTryAnotherOpen(true)}
                className="inline-flex items-center gap-1 rounded-md border border-[#0b5d4f]/40 bg-white/70 px-2.5 py-1 text-xs font-semibold text-[#0b5d4f] transition-colors hover:bg-white dark:bg-white/10 dark:text-[#25d366]"
              >
                <Store className="h-3.5 w-3.5" />
                <span className="whitespace-nowrap"><span className="sm:hidden">{t('switchShop')}</span><span className="hidden sm:inline">{t('tryAnother')}</span></span>
              </button>

              <div className="hidden items-center gap-1 rounded-md border border-[#0b5d4f]/25 sm:flex bg-white/70 dark:bg-white/10 px-2 py-0.5">
                <UserCog className="h-3.5 w-3.5 text-[#0b5d4f] dark:text-[#25d366]" />
                <label htmlFor="demo-role-switcher" className="sr-only">
                  Demo Role
                </label>
                <select
                  id="demo-role-switcher"
                  value={user?.id ?? DEMO_OWNER_ID}
                  onChange={(e) => void handleSwitchRole(e.target.value)}
                  className="bg-transparent text-xs font-medium text-foreground outline-none"
                >
                  {DEMO_USERS.map((u) => (
                    <option key={u.id} value={u.id}>
                      {tRoles(u.role)}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                onClick={() => void handleResetDemo()}
                disabled={resetting}
                className="hidden items-center gap-1 rounded-md border border-[#0b5d4f]/25 bg-white/70 dark:bg-white/10 px-2 py-1 sm:inline-flex text-xs font-medium text-foreground transition-colors hover:bg-background disabled:opacity-50"
              >
                <RotateCcw className="h-3 w-3" />
                {resetting ? t('resetting') : t('reset')}
              </button>
            </>
          )}

          <button
            type="button"
            onClick={() => void handleClearDemoAndConnect()}
            disabled={clearing}
            className="inline-flex items-center gap-1 rounded-md bg-[#0b5d4f] px-2.5 py-1 text-xs font-semibold text-white transition-colors hover:bg-[#006b58] disabled:opacity-50"
          >
            <PlugZap className="h-3.5 w-3.5" />
            {clearing ? t('switching') : (<><span className="sm:hidden">{t('connectShort')}</span><span className="hidden sm:inline">{t('connectFull')}</span></>)}
          </button>
        </div>
      </div>

      <Dialog open={tryAnotherOpen} onOpenChange={setTryAnotherOpen}>
        <DialogContent className="max-w-lg p-0 overflow-hidden">
          <DialogHeader className="sr-only">
            <DialogTitle>Try Another Business</DialogTitle>
          </DialogHeader>
          <DemoMyBusinessCard
            className="border-0 shadow-none"
            onSuccess={() => {
              setTryAnotherOpen(false);
              window.location.href = '/dashboard';
            }}
          />
        </DialogContent>
      </Dialog>
    </>
  );
}
