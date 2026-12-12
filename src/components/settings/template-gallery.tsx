'use client';

import { useState } from 'react';
import { Plus, Sparkles } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { Button } from '@/components/ui/button';
import {
  DEMO_BUSINESS_COOKIE_NAME,
  decodeCustomDemoConfig,
} from '@/lib/demo/mode';
import {
  LIBRARY_INDUSTRIES,
  industryForBusinessType,
  libraryFor,
  type LibraryIndustry,
  type LibraryTemplate,
} from '@/lib/templates/library';
import { cn } from '@/lib/utils';

function initialIndustry(): LibraryIndustry {
  if (typeof document === 'undefined') return 'general';
  const raw = document.cookie
    .split('; ')
    .find((c) => c.startsWith(`${DEMO_BUSINESS_COOKIE_NAME}=`))
    ?.slice(DEMO_BUSINESS_COOKIE_NAME.length + 1);
  return industryForBusinessType(decodeCustomDemoConfig(raw)?.businessType);
}

/** Highlights {{1}} style variables so owners see what gets filled in. */
function renderBody(body: string, samples: string[]) {
  return body.split(/(\{\{\d+\}\})/g).map((part, i) => {
    const m = /^\{\{(\d+)\}\}$/.exec(part);
    if (!m) return <span key={i}>{part}</span>;
    return (
      <span key={i} className="rounded bg-[#d9fdd3] px-0.5 font-medium text-[#0b6b5a]">
        {samples[Number(m[1]) - 1] ?? part}
      </span>
    );
  });
}

function PhoneCard({
  tpl,
  onUse,
}: {
  tpl: LibraryTemplate;
  onUse: (tpl: LibraryTemplate) => void;
}) {
  const t = useTranslations('Settings');
  return (
    <div className="flex flex-col overflow-hidden rounded-3xl border border-border/60 bg-card shadow-[0_1px_2px_rgba(11,20,26,0.06),0_8px_24px_-12px_rgba(11,20,26,0.18)]">
      <div className="flex items-center justify-between gap-2 px-4 pt-3.5">
        <h3 className="min-w-0 truncate text-sm font-semibold text-foreground">{tpl.title}</h3>
        <span
          className={cn(
            'shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium',
            tpl.category === 'Marketing'
              ? 'bg-purple-500/10 text-purple-700 dark:text-purple-300'
              : 'bg-blue-500/10 text-blue-700 dark:text-blue-300',
          )}
        >
          {t(`templates.categoryLabels.${tpl.category}`)}
        </span>
      </div>

      <div className="mx-3 mt-3 rounded-2xl bg-[#efeae2] bg-[url('/inbox-doodle.svg')] bg-repeat p-3 dark:bg-[#0b141a]">
        <div className="max-w-[92%] rounded-xl rounded-tl-sm bg-white px-3 py-2 text-[13px] leading-snug text-[#111b21] shadow-[0_1px_0.5px_rgba(11,20,26,0.13)]">
          <p className="whitespace-pre-wrap">{renderBody(tpl.body, tpl.samples)}</p>
          {tpl.footer ? (
            <p className="mt-1.5 text-[11px] text-[#667781]">{tpl.footer}</p>
          ) : null}
          <p className="mt-0.5 text-right text-[10px] text-[#667781]">10:30</p>
        </div>
        {tpl.buttons?.map((b, i) => (
          <div
            key={i}
            className="mt-1 max-w-[92%] rounded-xl bg-white py-1.5 text-center text-[13px] font-medium text-[#027eb5] shadow-[0_1px_0.5px_rgba(11,20,26,0.13)]"
          >
            {b.text}
          </div>
        ))}
      </div>

      <div className="mt-auto p-3">
        <Button
          onClick={() => onUse(tpl)}
          className="w-full cursor-pointer bg-gradient-to-b from-[#09a37f] to-[#008069] text-white hover:opacity-95"
        >
          <Plus className="size-4" aria-hidden />
          {t('gallery.use')}
        </Button>
      </div>
    </div>
  );
}

export function TemplateGallery({
  onUse,
  hideHeading = false,
}: {
  onUse: (tpl: LibraryTemplate) => void;
  hideHeading?: boolean;
}) {
  const t = useTranslations('Settings');
  const [industry, setIndustry] = useState<LibraryIndustry>(initialIndustry);
  const list = libraryFor(industry);

  return (
    <section aria-label={t('gallery.sectionLabel')} className="space-y-3">
      <div className={cn('flex items-center gap-2', hideHeading && 'hidden')}>
        <span className="flex size-8 items-center justify-center rounded-full bg-gradient-to-br from-[#f5c451] to-[#e0a21c] text-white">
          <Sparkles className="size-4" aria-hidden />
        </span>
        <div>
          <h2 className="text-sm font-semibold text-foreground">{t('gallery.heading')}</h2>
          <p className="text-xs text-muted-foreground">
            {t('gallery.subheading')}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label={t('gallery.businessType')}>
        {LIBRARY_INDUSTRIES.map((i) => (
          <button
            key={i.id}
            type="button"
            role="tab"
            aria-selected={industry === i.id}
            onClick={() => setIndustry(i.id)}
            className={cn(
              'cursor-pointer rounded-full border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008069]/50',
              industry === i.id
                ? 'border-[#008069] bg-[#008069] text-white'
                : 'border-border bg-card text-muted-foreground hover:text-foreground',
            )}
          >
            {t(`gallery.industries.${i.id}`)}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-3">
        {list.map((tpl) => (
          <PhoneCard key={tpl.id} tpl={tpl} onUse={onUse} />
        ))}
      </div>
    </section>
  );
}
