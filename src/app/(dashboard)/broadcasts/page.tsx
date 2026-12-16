'use client';

import { useEffect, useState, useMemo, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Broadcast } from '@/types';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { EmptyState } from '@/components/ui/empty-state';
import { Skeleton, SkeletonGroup } from '@/components/ui/skeleton';
import { Radio, Plus, FileText, Sparkles, Image as ImageIcon, Send, CheckCheck, Eye, MessageCircle, Mail, ShoppingBag } from 'lucide-react';
import { FESTIVE_TEMPLATES } from '@/lib/festive-templates';
import { useCan } from '@/hooks/use-can';
import { GatedButton } from '@/components/ui/gated-button';
import { getBroadcastStatus } from '@/lib/broadcast-status';
import { useTranslations } from 'next-intl';

/**
 * Poll cadence while any broadcast is sending. Kept modest so we don't
 * beat on Supabase — the aggregate trigger in migration 003 keeps
 * counts consistent; we just need to surface the freshest snapshot.
 */
const POLL_INTERVAL_MS = 5_000;

function percent(numerator: number, denominator: number): number {
  if (!denominator) return 0;
  return Math.round((numerator / denominator) * 100);
}

function RateCell({
  value,
  total,
  color,
}: {
  value: number;
  total: number;
  /** Tailwind bg class for the fill, e.g. "bg-primary" */
  color: string;
}) {
  const pct = percent(value, total);
  return (
    <div className="flex items-center gap-2">
      <span className="w-10 text-right text-xs tabular-nums text-muted-foreground">
        {pct}%
      </span>
      <div className="h-1.5 w-20 overflow-hidden rounded-full bg-muted">
        <div
          className={`h-1.5 rounded-full ${color}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export default function BroadcastsPage() {
  const router = useRouter();
  const [tab, setTab] = useState<'all' | 'shopify'>('all');
  const t = useTranslations('Broadcasts.page');
  const tStatus = useTranslations('Broadcasts.status');
  const tGate = useTranslations('GatedButton');
  const canCreate = useCan('send-messages');
  const [broadcasts, setBroadcasts] = useState<Broadcast[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Used to kick off polling only while something is actively sending.
  const pollTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  async function fetchBroadcasts() {
    try {
      const supabase = createClient();
      const { data, error: fetchError } = await supabase
        .from('broadcasts')
        .select('*')
        .order('created_at', { ascending: false });

      if (fetchError) throw fetchError;
      setBroadcasts(data ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : t('errorLoad'));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchBroadcasts();
  }, []);

  const anySending = useMemo(
    () => broadcasts.some((b) => b.status === 'sending'),
    [broadcasts],
  );

  useEffect(() => {
    function startPolling() {
      if (pollTimer.current) return;
      pollTimer.current = setInterval(fetchBroadcasts, POLL_INTERVAL_MS);
    }
    function stopPolling() {
      if (!pollTimer.current) return;
      clearInterval(pollTimer.current);
      pollTimer.current = null;
    }

    // Pause polling while the tab is hidden — keeps Supabase cold when
    // the user is away, and ensures a fresh fetch the moment they
    // refocus so they don't see stale data on return.
    function handleVisibilityChange() {
      if (!anySending) return;
      if (document.visibilityState === 'hidden') {
        stopPolling();
      } else {
        fetchBroadcasts();
        startPolling();
      }
    }

    if (anySending && document.visibilityState === 'visible') {
      startPolling();
    } else {
      stopPolling();
    }
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      stopPolling();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [anySending]);

  if (loading) {
    return (
      <SkeletonGroup label={t('loading')} className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-2">
            <Skeleton className="h-8 w-40" />
            <Skeleton className="h-4 w-64 max-w-full" />
          </div>
          <Skeleton className="h-11 w-36" />
        </div>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex flex-col gap-2 rounded-2xl border border-border bg-card p-4 sm:flex-row sm:items-center sm:gap-4 sm:p-5">
              <Skeleton className="size-10 rounded-xl sm:size-12" />
              <div className="space-y-2">
                <Skeleton className="h-3 w-20" />
                <Skeleton className="h-6 w-12" />
              </div>
            </div>
          ))}
        </div>
        <div className="overflow-hidden rounded-2xl border border-border bg-card">
          <div className="h-11 bg-[#0b5d4f]/80" />
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="flex items-center justify-between gap-4 border-t border-border px-4 py-4">
              <div className="space-y-2">
                <Skeleton className="h-4 w-44" />
                <Skeleton className="h-3 w-24" />
              </div>
              <Skeleton className="h-6 w-16 rounded-full" />
            </div>
          ))}
        </div>
      </SkeletonGroup>
    );
  }

  if (error) {
    return (
      <div className="flex h-64 flex-col items-center justify-center gap-2">
        <p className="text-sm text-red-400">{error}</p>
        <Button variant="outline" onClick={() => window.location.reload()}>
          {t('retry')}
        </Button>
      </div>
    );
  }

  const totals = broadcasts.reduce(
    (a, b) => ({
      recipients: a.recipients + (b.total_recipients || 0),
      delivered: a.delivered + (b.delivered_count || 0),
      read: a.read + (b.read_count || 0),
      replied: a.replied + (b.replied_count || 0),
    }),
    { recipients: 0, delivered: 0, read: 0, replied: 0 },
  );
  const summary = [
    {
      icon: Send,
      label: t('sumCampaigns'),
      value: String(broadcasts.length),
      hint: t('hintPlanned', { count: totals.recipients.toLocaleString('en-IN') }),
    },
    {
      icon: CheckCheck,
      label: t('sumDelivered'),
      value: `${percent(totals.delivered, totals.recipients)}%`,
      hint: t('hintReached', { count: totals.delivered.toLocaleString('en-IN') }),
    },
    {
      icon: Eye,
      label: t('sumRead'),
      value: `${percent(totals.read, totals.delivered)}%`,
      hint: t('hintOpened', { count: totals.read.toLocaleString('en-IN') }),
    },
    {
      icon: MessageCircle,
      label: t('sumReplied'),
      value: totals.replied.toLocaleString('en-IN'),
      hint: totals.replied > 0 ? t('hintWroteBack') : t('hintNoReplies'),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top indeterminate progress bar: only visible while a broadcast
          is mid-send. Pure CSS animation so no extra deps. */}
      {anySending && (
        <div
          role="progressbar"
          aria-label={t('broadcastInProgress')}
          className="broadcast-indeterminate fixed inset-x-0 top-0 z-40 h-0.5 overflow-hidden bg-muted"
        >
          <div className="broadcast-indeterminate-bar h-0.5 bg-primary" />
          <style jsx>{`
            .broadcast-indeterminate-bar {
              width: 33%;
              transform: translateX(-100%);
              animation: broadcast-slide 1.6s cubic-bezier(0.4, 0, 0.2, 1)
                infinite;
            }
            @keyframes broadcast-slide {
              0% {
                transform: translateX(-100%);
              }
              100% {
                transform: translateX(400%);
              }
            }
          `}</style>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[28px] font-semibold text-primary">{t("title")}</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {t('subtitle')} · {t('subtitleNote')}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/settings?tab=templates">
            <Button variant="outline" className="border-border text-foreground hover:bg-muted">
              <FileText className="h-4 w-4" />
              {t('manageTemplates')}
            </Button>
          </Link>
          <GatedButton
            canAct={canCreate}
            gateReason={tGate('reasons.createBroadcasts')}
            onClick={() => router.push('/broadcasts/new')}
            className="bg-primary text-primary-foreground hover:bg-primary-hover"
          >
            <Plus className="h-4 w-4" />
            {t('newBroadcast')}
          </GatedButton>
        </div>
      </div>

      {broadcasts.length > 0 && (
        <section
          aria-label={t('sumCampaigns')}
          className="grid grid-cols-2 gap-3 lg:grid-cols-4"
        >
          {summary.map((tile) => (
            <div
              key={tile.label}
              className="flex flex-col items-start gap-2 rounded-2xl border border-border bg-card p-4 shadow-[0_1px_3px_rgba(3,62,46,0.06),0_4px_16px_rgba(3,62,46,0.05)] sm:flex-row sm:items-center sm:gap-4 sm:p-5"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary sm:size-12">
                <tile.icon className="size-5 sm:size-6" strokeWidth={1.5} />
              </span>
              <div className="min-w-0">
                <p className="text-sm text-muted-foreground">{tile.label}</p>
                <p className="text-2xl font-bold leading-8 tabular-nums text-foreground">{tile.value}</p>
                <p className="text-xs text-muted-foreground sm:truncate">{tile.hint}</p>
              </div>
            </div>
          ))}
        </section>
      )}

      <div role="tablist" aria-label={t('tabsLabel')} className="inline-flex rounded-full bg-[#e4ecec] dark:bg-muted p-1">
        {(['all', 'shopify'] as const).map((k) => (
          <button
            key={k}
            type="button"
            role="tab"
            aria-selected={tab === k}
            onClick={() => setTab(k)}
            className={`h-10 cursor-pointer rounded-full px-5 text-[15px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              tab === k ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {k === 'all' ? t('tabAll') : t('tabShopify')}
          </button>
        ))}
      </div>

      {tab === 'shopify' ? (
        <div className="flex flex-col items-center rounded-2xl bg-card px-6 py-14 text-center shadow-[0_1px_3px_rgba(2,61,57,0.06),0_8px_24px_rgba(2,61,57,0.05)]">
          <ShoppingBag className="size-14 text-muted-foreground" strokeWidth={1} aria-hidden />
          <h3 className="mt-4 text-2xl font-bold text-foreground">{t('shopifyTitle')}</h3>
          <p className="mt-1 max-w-md text-base text-muted-foreground">{t('shopifyDesc')}</p>
          <Link
            href="/integrations"
            className="mt-6 inline-flex h-12 items-center rounded-lg bg-primary px-6 text-[15px] font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            {t('shopifyCta')}
          </Link>
        </div>
      ) : broadcasts.length === 0 ? (
        <EmptyState
          icon={Mail}
          title={t('noBroadcastsYet')}
          hint={t('createFirst')}
          className="rounded-2xl border border-border bg-card"
          action={
            <GatedButton
              canAct={canCreate}
              gateReason={tGate('reasons.createBroadcasts')}
              variant="outline"
              onClick={() => router.push('/broadcasts/new')}
            >
              <Plus className="h-4 w-4" />
              {t('newBroadcast')}
            </GatedButton>
          }
        />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-border/60 bg-card shadow-[0_1px_3px_rgba(3,62,46,0.06),0_4px_16px_rgba(3,62,46,0.05)]">
          <Table>
            <TableHeader className="bg-[#0b5d4f] [&_th]:text-white">
              <TableRow className="border-transparent hover:bg-transparent">
                <TableHead className="text-muted-foreground">{t('table.name')}</TableHead>
                <TableHead className="hidden md:table-cell">{t('table.template')}</TableHead>
                <TableHead className="hidden text-right sm:table-cell">
                  {t('table.recipients')}
                </TableHead>
                <TableHead className="hidden lg:table-cell">{t('table.delivery')}</TableHead>
                <TableHead className="hidden lg:table-cell">{t('table.read')}</TableHead>
                <TableHead className="hidden 2xl:table-cell">{t('colReplied')}</TableHead>
                <TableHead className="text-muted-foreground">{t('table.status')}</TableHead>
                <TableHead className="hidden sm:table-cell">{t('table.date')}</TableHead>
                <TableHead className="text-right">{t('table.action')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {broadcasts.map((broadcast) => {
                const status = getBroadcastStatus(broadcast.status);
                return (
                  <TableRow
                    key={broadcast.id}
                    className="cursor-pointer border-border hover:bg-muted/50"
                    onClick={() => router.push(`/broadcasts/${broadcast.id}`)}
                  >
                    <TableCell className="font-medium text-foreground">
                      {broadcast.name}
                    </TableCell>
                    <TableCell className="hidden text-muted-foreground md:table-cell">
                      {broadcast.template_name}
                    </TableCell>
                    <TableCell className="hidden text-right text-muted-foreground tabular-nums sm:table-cell">
                      {broadcast.total_recipients}
                    </TableCell>
                    <TableCell className="hidden lg:table-cell">
                      <RateCell
                        value={broadcast.delivered_count}
                        total={broadcast.total_recipients}
                        color="bg-primary"
                      />
                    </TableCell>
                    <TableCell className="hidden lg:table-cell">
                      <RateCell
                        value={broadcast.read_count}
                        total={broadcast.total_recipients}
                        color="bg-[#e8a020]"
                      />
                    </TableCell>
                    <TableCell className="hidden 2xl:table-cell">
                      <RateCell
                        value={broadcast.replied_count}
                        total={broadcast.total_recipients}
                        color="bg-amber-500"
                      />
                    </TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-xs font-medium ${status.classes}`}
                      >
                        {status.pulse && (
                          <span className="relative flex h-1.5 w-1.5">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-yellow-400 opacity-75" />
                            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-yellow-400" />
                          </span>
                        )}
                        {tStatus(status.label)}
                      </span>
                    </TableCell>
                    <TableCell className="hidden text-muted-foreground sm:table-cell">
                      {new Date(broadcast.created_at).toLocaleDateString()}
                    </TableCell>
                    <TableCell className="text-right" onClick={(e) => e.stopPropagation()}>
                      <Link
                        href={`/broadcasts/${broadcast.id}`}
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-primary/60 bg-card px-3 text-sm font-semibold text-primary transition-colors hover:bg-primary-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <Eye className="size-4" aria-hidden />
                        {t('view')}
                      </Link>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      )}

      {/* Module 6: Festive Templates (Indian Sale Triggers) */}
      <details open={broadcasts.length === 0} className="group"><summary className="mb-3 cursor-pointer list-none text-sm font-semibold text-foreground">{t('festiveSummary')} <span className="text-xs font-normal text-primary group-open:hidden">{t('show')}</span></summary>
      <section aria-label="Festive Templates" className="rounded-2xl border border-border/60 bg-card p-4 shadow-[0_1px_2px_rgba(11,20,26,0.06)]">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-amber-500" />
            <h2 className="text-sm font-semibold text-foreground">
              Festive Templates (Opt-In Customers Only)
            </h2>
          </div>
          <span className="text-xs text-muted-foreground">
            Ready-to-send Hinglish offers for Indian seasons
          </span>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {FESTIVE_TEMPLATES.map((ft) => (
            <div
              key={ft.id}
              className="flex flex-col justify-between rounded-xl border border-border bg-background/70 p-3"
            >
              <div>
                <div
                  className={`mb-2.5 flex h-16 items-center justify-between rounded-lg border bg-gradient-to-r px-3 ${ft.badgeColor}`}
                >
                  <span className="text-2xl">{ft.emoji}</span>
                  <span className="inline-flex items-center gap-1 rounded bg-background/70 px-2 py-0.5 text-xs font-medium text-muted-foreground">
                    <ImageIcon className="h-3 w-3" />
                    {ft.imageLabel}
                  </span>
                </div>
                <p className="text-sm font-bold text-foreground">
                  {ft.emoji} {ft.title}
                </p>
                <p className="mt-1 line-clamp-3 text-xs text-muted-foreground">
                  {ft.hinglishBody}
                </p>
              </div>
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={!canCreate}
                onClick={() => router.push(`/broadcasts/new?festive=${ft.id}`)}
                className="mt-3 w-full text-xs font-semibold"
              >
                Use This Template
              </Button>
            </div>
          ))}
        </div>
      </section>
      </details>
    </div>
  );
}
