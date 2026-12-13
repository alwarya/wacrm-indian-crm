'use client';

import { Copy, ExternalLink } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { SettingsPanelHead } from './settings-panel-head';

/**
 * Developer configuration → Webhooks. Shows the one webhook this app
 * exposes (Meta's WhatsApp Cloud API callback) with the values to paste
 * into the Meta developer dashboard. The verify token itself is managed on
 * the WhatsApp number screen, so it is linked rather than duplicated.
 */
export function WebhooksSettings() {
  const t = useTranslations('Settings.webhooks');
  const url = typeof window === 'undefined' ? '' : `${window.location.origin}/api/webhook/whatsapp`;

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      toast.success(t('copied'));
    } catch {
      toast.error(t('copyFailed'));
    }
  }

  const steps = ['step1', 'step2', 'step3'] as const;

  return (
    <section className="max-w-3xl animate-in fade-in-50 duration-200">
      <SettingsPanelHead title={t('title')} description={t('description')} />
      <div className="space-y-5 rounded-2xl bg-card p-6 shadow-[0_1px_3px_rgba(2,61,57,0.06),0_8px_24px_rgba(2,61,57,0.05)]">
        <label className="block space-y-2 text-sm font-medium text-foreground">
          <span>{t('urlLabel')}</span>
          <div className="flex gap-2">
            <Input readOnly value={url} className="font-mono text-sm" />
            <Button type="button" variant="outline" size="icon" onClick={copy} aria-label={t('copy')} className="size-12 shrink-0">
              <Copy className="size-4" aria-hidden />
            </Button>
          </div>
        </label>
        <div className="rounded-xl border border-dashed border-primary/50 bg-[#eaf4f1] px-5 py-4">
          <p className="mb-2 text-[15px] font-bold text-foreground">{t('stepsTitle')}</p>
          <ol className="list-decimal space-y-2 pl-5 text-[15px] text-muted-foreground marker:font-semibold marker:text-primary">
            {steps.map((k) => (
              <li key={k}>{t(k)}</li>
            ))}
          </ol>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href="/settings?tab=whatsapp"
            className="inline-flex h-12 items-center rounded-lg bg-primary px-5 text-[15px] font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            {t('openWhatsApp')}
          </a>
          <a
            href="https://developers.facebook.com/docs/whatsapp/cloud-api/guides/set-up-webhooks"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center gap-2 rounded-lg border-[1.5px] border-primary bg-card px-5 text-[15px] font-semibold text-primary transition-colors hover:bg-primary-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {t('docs')} <ExternalLink className="size-4" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
