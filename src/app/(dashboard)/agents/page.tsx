'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Bot, Sparkles, Settings2, BarChart3 } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { AiPlayground } from '@/components/agents/ai-playground';
import { AiUsageCard } from '@/components/agents/ai-usage';
import { AiConfig } from '@/components/settings/ai-config';
import { useAuth } from '@/hooks/use-auth';
import { canEditSettings } from '@/lib/auth/roles';

type Tab = 'playground' | 'setup' | 'usage';

export default function AgentsPage() {
  const t = useTranslations('Agents');
  const { accountRole } = useAuth();
  const canViewUsage = accountRole ? canEditSettings(accountRole) : false;
  const [tab, setTab] = useState<Tab>('playground');
  const [decided, setDecided] = useState(false);
  const [configured, setConfigured] = useState(true);
  const [started, setStarted] = useState(false);

  // Land first-time users on Setup, returning users on the Playground.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch('/api/ai/config');
        const data = await res.json().catch(() => ({}));
        if (!cancelled) {
          setConfigured(!!data?.configured);
          setTab(data?.configured ? 'playground' : 'setup');
        }
      } catch {
        if (!cancelled) setTab('setup');
      } finally {
        if (!cancelled) setDecided(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div>
      <div className="flex items-center gap-3">
        <Bot className="size-7 text-primary" strokeWidth={1.5} />
        <h1 className="text-[28px] font-semibold tracking-tight text-primary">
          {t('title')}
        </h1>
      </div>
      <p className="mt-1 text-sm text-muted-foreground">
        {t('description')}
      </p>

      {decided && !configured && !started && (
        <div className="mt-8 flex flex-col items-center rounded-3xl border border-border/60 bg-card px-6 py-14 text-center shadow-[0_1px_2px_rgba(11,20,26,0.06),0_8px_24px_-12px_rgba(11,20,26,0.18)]">
          <span className="flex size-16 items-center justify-center rounded-full bg-[#eaf4f1] dark:bg-primary-soft text-[#0b5d4f] dark:text-primary">
            <Bot className="size-8" aria-hidden />
          </span>
          <h2 className="mt-5 text-2xl font-bold text-foreground">
            Create your first AI assistant
          </h2>
          <p className="mt-1.5 max-w-md text-sm text-muted-foreground">
            It drafts replies to your customers in Hinglish, and hands over to you when it is unsure. Setup takes about a minute with a free Groq key.
          </p>
          <button
            type="button"
            onClick={() => setStarted(true)}
            className="mt-6 cursor-pointer rounded-lg bg-primary px-6 h-12 text-[15px] font-semibold text-white transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            Set up my assistant
          </button>
        </div>
      )}

      {decided && (configured || started) && (
        <Tabs
          value={tab}
          onValueChange={(v) => setTab(v as Tab)}
          className="mt-6"
        >
          <TabsList>
            <TabsTrigger value="setup">
              <Settings2 className="mr-1.5 h-4 w-4" /> {t('tabSetup')}
            </TabsTrigger>
            <TabsTrigger value="playground">
              <Sparkles className="mr-1.5 h-4 w-4" /> {t('tabPlayground')}
            </TabsTrigger>
            {canViewUsage && (
              <TabsTrigger value="usage">
                <BarChart3 className="mr-1.5 h-4 w-4" /> {t('tabUsage')}
              </TabsTrigger>
            )}
          </TabsList>

          <TabsContent value="playground" className="mt-4">
            <AiPlayground onGoToSetup={() => setTab('setup')} />
          </TabsContent>

          <TabsContent value="setup" className="mt-4">
            <AiConfig />
          </TabsContent>

          {canViewUsage && (
            <TabsContent value="usage" className="mt-4">
              <AiUsageCard />
            </TabsContent>
          )}
        </Tabs>
      )}
    </div>
  );
}
