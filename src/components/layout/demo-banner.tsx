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
  DEMO_BANNER_TEXT,
  DEMO_OWNER_ID,
  disableDemoModeBrowser,
  enableDemoModeBrowser,
} from '@/lib/demo/mode';

const DEMO_USERS = [
  { id: DEMO_OWNER_ID, label: 'Owner (Rajesh)' },
  { id: DEMO_ADMIN_ID, label: 'Admin (Priya)' },
  { id: DEMO_AGENT_ID, label: 'Agent (Aman)' },
] as const;

export function DemoBanner() {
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
      .select('status')
      .eq('account_id', accountId)
      .maybeSingle()
      .then(({ data }) => {
        if (!cancelled) {
          setWaConnected(data?.status === 'connected');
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
        className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-500/30 bg-amber-500/10 px-4 py-2 text-xs text-amber-950 dark:text-amber-200"
      >
        <div className="flex items-center gap-2 font-medium">
          <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
          <span>{DEMO_BANNER_TEXT}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {isDemoMode && (
            <>
              <button
                type="button"
                onClick={() => setTryAnotherOpen(true)}
                className="inline-flex items-center gap-1 rounded-md border border-primary/40 bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary transition-colors hover:bg-primary/20"
              >
                <Store className="h-3.5 w-3.5" />
                Try Another Business
              </button>

              <div className="flex items-center gap-1 rounded-md border border-amber-500/30 bg-background/60 px-2 py-0.5">
                <UserCog className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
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
                      {u.label}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                onClick={() => void handleResetDemo()}
                disabled={resetting}
                className="inline-flex items-center gap-1 rounded-md border border-amber-500/30 bg-background/60 px-2 py-1 text-xs font-medium text-foreground transition-colors hover:bg-background disabled:opacity-50"
              >
                <RotateCcw className="h-3 w-3" />
                {resetting ? 'Resetting…' : 'Reset Demo'}
              </button>
            </>
          )}

          <button
            type="button"
            onClick={() => void handleClearDemoAndConnect()}
            disabled={clearing}
            className="inline-flex items-center gap-1 rounded-md bg-amber-600 px-2.5 py-1 text-xs font-semibold text-white transition-colors hover:bg-amber-700 disabled:opacity-50"
          >
            <PlugZap className="h-3.5 w-3.5" />
            {clearing ? 'Switching…' : 'Clear Demo & Connect My Real WhatsApp'}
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
