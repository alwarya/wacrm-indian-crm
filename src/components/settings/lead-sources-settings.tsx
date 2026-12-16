'use client';

import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import {
  Check,
  Copy,
  Download,
  Loader2,
  Megaphone,
  Plus,
  QrCode,
  Trash2,
} from 'lucide-react';
import { toast } from 'sonner';

import { useAuth } from '@/hooks/use-auth';
import { createClient } from '@/lib/supabase/client';
import {
  META_AD_CODE,
  META_POST_CODE,
  buildWaLink,
  uniqueCode,
} from '@/lib/leads/lead-source';
import { Button, buttonVariants } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { SettingsPanelHead } from './settings-panel-head';

interface SourceRow {
  id: string;
  code: string;
  label: string;
}

interface LoadResult {
  sources: SourceRow[];
  counts: Record<string, number>;
  /** True when the lead_sources table is missing (migration 063 not applied). */
  needsMigration: boolean;
}

const SUGGESTIONS = [
  'Shop Poster',
  'Instagram Bio',
  'Visiting Card',
  'Google Maps',
  'Diwali Offer',
];

async function fetchLeadSources(accountId: string): Promise<LoadResult> {
  const supabase = createClient();
  const [srcRes, contactRes] = await Promise.all([
    supabase
      .from('lead_sources')
      .select('id, code, label')
      .eq('account_id', accountId)
      .order('created_at', { ascending: true }),
    supabase
      .from('contacts')
      .select('lead_source_code')
      .eq('account_id', accountId)
      .limit(5000),
  ]);

  if (srcRes.error) {
    return { sources: [], counts: {}, needsMigration: true };
  }

  const counts: Record<string, number> = {};
  for (const row of (contactRes.data ?? []) as Array<{ lead_source_code?: string | null }>) {
    const code = row.lead_source_code;
    if (code) counts[code] = (counts[code] ?? 0) + 1;
  }
  return {
    sources: (srcRes.data ?? []) as SourceRow[],
    counts,
    needsMigration: false,
  };
}

function QrBlock({ link, code }: { link: string; code: string }) {
  const [url, setUrl] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    QRCode.toDataURL(link, { width: 480, margin: 2, errorCorrectionLevel: 'M' })
      .then((u) => {
        if (alive) setUrl(u);
      })
      .catch(() => {
        if (alive) setUrl(null);
      });
    return () => {
      alive = false;
    };
  }, [link]);

  if (!url) {
    return (
      <div className="flex h-40 items-center justify-center text-xs text-muted-foreground">
        <Loader2 className="mr-2 size-4 animate-spin" /> QR ban raha hai…
      </div>
    );
  }

  return (
    <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={url}
        alt={`QR code for ${code}`}
        className="size-40 rounded-lg border border-border bg-white p-1"
      />
      <div className="space-y-2 text-xs text-muted-foreground">
        <p>
          Isko poster, visiting card ya shop ke counter par print karo. Scan karte hi
          customer ka WhatsApp chat khulega.
        </p>
        <a
          href={url}
          download={`qr-${code}.png`}
          className={buttonVariants({ size: 'sm', variant: 'outline' })}
        >
          <Download className="mr-1.5 size-3.5" />
          Download PNG
        </a>
      </div>
    </div>
  );
}

export function LeadSourcesSettings() {
  const { account, accountId, user, canEditSettings } = useAuth();
  const [data, setData] = useState<LoadResult | null>(null);
  const [label, setLabel] = useState('');
  const [saving, setSaving] = useState(false);
  const [qrFor, setQrFor] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    if (!accountId) return;
    let alive = true;
    fetchLeadSources(accountId).then((res) => {
      if (alive) setData(res);
    });
    return () => {
      alive = false;
    };
  }, [accountId]);

  const sources = data?.sources ?? [];
  const counts = data?.counts ?? {};
  const displayNumber = account?.whatsapp_display_number;
  const hasNumber = Boolean(buildWaLink(displayNumber, 'test'));
  const adLeads = (counts[META_AD_CODE] ?? 0) + (counts[META_POST_CODE] ?? 0);
  const taggedTotal = Object.values(counts).reduce((a, b) => a + b, 0);

  async function refresh() {
    if (accountId) setData(await fetchLeadSources(accountId));
  }

  async function addSource(raw: string) {
    const trimmed = raw.trim().slice(0, 80);
    if (!trimmed || !accountId || saving) return;
    const code = uniqueCode(trimmed, [
      ...sources.map((s) => s.code),
      META_AD_CODE,
      META_POST_CODE,
    ]);
    setSaving(true);
    const supabase = createClient();
    const { error } = await supabase.from('lead_sources').insert({
      account_id: accountId,
      code,
      label: trimmed,
      created_by: user?.id ?? null,
    });
    setSaving(false);
    if (error) {
      toast.error(error.message || 'Source save nahi hua');
      return;
    }
    setLabel('');
    toast.success(`"${trimmed}" add ho gaya — ab link/QR copy karo`);
    await refresh();
  }

  async function removeSource(row: SourceRow) {
    if (
      !window.confirm(
        `"${row.label}" delete karna hai? Jin leads par yeh tag lag chuka hai wo waise hi rahenge.`,
      )
    ) {
      return;
    }
    const supabase = createClient();
    const { error } = await supabase.from('lead_sources').delete().eq('id', row.id);
    if (error) {
      toast.error(error.message || 'Delete nahi hua');
      return;
    }
    if (qrFor === row.code) setQrFor(null);
    await refresh();
  }

  async function copyLink(row: SourceRow) {
    const link = buildWaLink(displayNumber, row.code);
    if (!link) return;
    try {
      await navigator.clipboard.writeText(link);
      setCopied(row.code);
      window.setTimeout(() => setCopied((c) => (c === row.code ? null : c)), 2000);
    } catch {
      toast.error('Copy nahi hua — link manually select karo');
    }
  }

  return (
    <div>
      <SettingsPanelHead
        title="Lead sources"
        description="Har poster, QR, Instagram bio ya ad ke liye alag link banao. Customer pehla message bhejte hi CRM me dikh jayega ki lead kahan se aayi."
      />

      {data?.needsMigration && (
        <div className="mb-4 rounded-xl border border-orange-500/40 bg-orange-500/10 p-3 text-xs text-orange-700 dark:text-orange-300">
          ⚠️ Lead sources abhi database me enable nahi hain. Supabase par migration{' '}
          <code>063_lead_sources.sql</code> run karo.
        </div>
      )}

      {!hasNumber && (
        <div className="mb-4 rounded-xl border border-orange-500/40 bg-orange-500/10 p-3 text-xs text-orange-700 dark:text-orange-300">
          ⚠️ Pehle <b>Settings → Business &amp; branding</b> me apna WhatsApp Display Number
          daalo — uske bina link/QR nahi ban sakta.
        </div>
      )}

      <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-border bg-card px-4 py-3">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Tagged leads
          </p>
          <p className="mt-1 text-2xl font-bold tabular-nums">{taggedTotal}</p>
        </div>
        <div className="rounded-xl border border-border bg-card px-4 py-3">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Sources
          </p>
          <p className="mt-1 text-2xl font-bold tabular-nums">{sources.length}</p>
        </div>
        <div className="rounded-xl border border-border bg-card px-4 py-3">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            From Meta ads
          </p>
          <p className="mt-1 text-2xl font-bold tabular-nums">{adLeads}</p>
        </div>
      </div>

      {canEditSettings && (
        <Card className="mb-4">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Megaphone className="size-4 text-primary" />
              Naya source banao
            </CardTitle>
            <CardDescription>
              Naam rakho jaise &quot;Diwali Poster&quot;. Hum automatically ek chhota tag (#diwali-poster)
              bana denge jo customer ke pehle message me chhupa hota hai.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <form
              className="flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                void addSource(label);
              }}
            >
              <Input
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                placeholder="e.g. Shop Poster"
                maxLength={80}
                aria-label="Source name"
              />
              <Button type="submit" disabled={saving || !label.trim() || data?.needsMigration}>
                {saving ? (
                  <Loader2 className="mr-1.5 size-4 animate-spin" />
                ) : (
                  <Plus className="mr-1.5 size-4" />
                )}
                Add
              </Button>
            </form>
            <div className="flex flex-wrap gap-1.5">
              {SUGGESTIONS.filter(
                (s) => !sources.some((r) => r.label.toLowerCase() === s.toLowerCase()),
              ).map((s) => (
                <button
                  key={s}
                  type="button"
                  disabled={saving || data?.needsMigration}
                  onClick={() => void addSource(s)}
                  className="rounded-full border border-border bg-muted px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:border-primary hover:text-foreground disabled:opacity-50"
                >
                  + {s}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardContent className="divide-y divide-border p-0">
          {data === null && (
            <div className="flex items-center justify-center p-8 text-sm text-muted-foreground">
              <Loader2 className="mr-2 size-4 animate-spin" /> Loading…
            </div>
          )}

          {data !== null && sources.length === 0 && !data.needsMigration && (
            <p className="p-6 text-center text-sm text-muted-foreground">
              Abhi koi source nahi hai. Upar se pehla source add karo — jaise &quot;Shop Poster&quot;.
            </p>
          )}

          {sources.map((row) => {
            const link = buildWaLink(displayNumber, row.code);
            return (
              <div key={row.id} className="space-y-3 p-4">
                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                  <div className="min-w-0 basis-full sm:basis-0 sm:flex-1">
                    <p className="truncate text-sm font-semibold text-foreground">{row.label}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      <code>#{row.code}</code> · {counts[row.code] ?? 0}{' '}
                      {(counts[row.code] ?? 0) === 1 ? 'lead' : 'leads'}
                    </p>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={!link}
                    onClick={() => void copyLink(row)}
                  >
                    {copied === row.code ? (
                      <Check className="mr-1.5 size-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="mr-1.5 size-3.5" />
                    )}
                    {copied === row.code ? 'Copied' : 'Copy link'}
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={!link}
                    onClick={() => setQrFor((c) => (c === row.code ? null : row.code))}
                  >
                    <QrCode className="mr-1.5 size-3.5" />
                    QR
                  </Button>
                  {canEditSettings && (
                    <Button
                      size="sm"
                      variant="ghost"
                      className="ml-auto sm:ml-0"
                      aria-label={`Delete ${row.label}`}
                      onClick={() => void removeSource(row)}
                    >
                      <Trash2 className="size-4 text-muted-foreground hover:text-red-500" />
                    </Button>
                  )}
                </div>
                {qrFor === row.code && link && <QrBlock link={link} code={row.code} />}
              </div>
            );
          })}

          {data !== null && !data.needsMigration && (
            <div className="flex items-center gap-3 bg-muted/30 p-4">
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-foreground">
                  Meta Ads &amp; Posts (click-to-WhatsApp)
                </p>
                <p className="text-xs text-muted-foreground">
                  Automatic — Facebook/Instagram ad se aane wali leads par tag lag jata hai. ·{' '}
                  {adLeads} leads
                </p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <p className="mt-3 text-xs text-muted-foreground">
        Tag sirf customer ke <b>pehle</b> message se lagta hai. Customer agar message se{' '}
        <code>#tag</code> hata de, to lead &quot;untracked&quot; rahegi.
      </p>
    </div>
  );
}
