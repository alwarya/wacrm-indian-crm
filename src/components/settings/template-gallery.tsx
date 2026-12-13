'use client';

import { useState } from 'react';
import {
  Award,
  BookOpen,
  Building2,
  Cake,
  CakeSlice,
  CalendarCheck,
  CalendarClock,
  Gift,
  GraduationCap,
  HandHeart,
  Heart,
  House,
  IndianRupee,
  PackageCheck,
  Plus,
  Scissors,
  Shirt,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  Store,
  Wallet,
  type LucideIcon,
} from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';

import { Button } from '@/components/ui/button';
import {
  DEMO_BUSINESS_COOKIE_NAME,
  decodeCustomDemoConfig,
} from '@/lib/demo/mode';
import {
  LIBRARY_INDUSTRIES,
  LIBRARY_LANGUAGES,
  industryForBusinessType,
  libraryFor,
  libraryLanguageForLocale,
  templateIn,
  type LibraryIndustry,
  type LibraryContent,
  type LibraryLanguage,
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
      <span key={i} className="rounded bg-[#eaf4f1] px-0.5 font-medium text-[#0b5d4f]">
        {samples[Number(m[1]) - 1] ?? part}
      </span>
    );
  });
}

/** Cover art per business type: a tinted panel with the trade's icon. */
const COVERS: Record<LibraryIndustry, { icon: LucideIcon; bg: string; fg: string }> = {
  general: { icon: Store, bg: '#E6F2ED', fg: '#0A5C42' },
  coaching: { icon: GraduationCap, bg: '#E8EEF9', fg: '#1D6FB8' },
  food: { icon: CakeSlice, bg: '#F9F1E8', fg: '#B7791F' },
  fashion: { icon: Shirt, bg: '#F7ECF2', fg: '#9D2F6B' },
  clinic: { icon: Stethoscope, bg: '#E7F5F6', fg: '#0E7C86' },
  realestate: { icon: Building2, bg: '#EEF0F3', fg: '#3F4B5B' },
  salon: { icon: Scissors, bg: '#F4EEFA', fg: '#6D4BA6' },
};

/** A picture per template, so cards in one business type differ. */
const TEMPLATE_ICONS: Record<string, LucideIcon> = {
  'g-welcome': HandHeart,
  'g-payment': IndianRupee,
  'g-festival': Gift,
  'g-thanks': Heart,
  'c-demo': BookOpen,
  'c-fee': Wallet,
  'c-result': Award,
  'f-order': ShoppingBag,
  'f-menu': CakeSlice,
  'f-birthday': Cake,
  'b-new': Shirt,
  'b-ready': PackageCheck,
  'cl-appt': CalendarClock,
  'cl-followup': Stethoscope,
  'r-visit': House,
  'r-price': Building2,
  's-appt': CalendarCheck,
  's-offer': Sparkles,
};

/**
 * The card picture: a phone, styled like the one on the WhatsApp Forms
 * page, showing this template exactly as the customer receives it.
 */
function TemplatePhone({ tpl, content, businessLabel }: { tpl: LibraryTemplate; content: LibraryContent; businessLabel: string }) {
  const { icon: industryIcon, bg, fg } = COVERS[tpl.industry];
  const Icon = TEMPLATE_ICONS[tpl.id] ?? industryIcon;
  return (
    <div className="flex flex-1 items-end justify-center px-4 pt-5" style={{ backgroundColor: bg }}>
      <div
        role="img"
        aria-label={content.title}
        className="w-[230px] rounded-t-[28px] border-[6px] border-b-0 border-[#023d39] bg-[#efeae2] shadow-[0_8px_24px_rgba(2,61,57,0.2)]"
      >
        <div className="mx-auto mt-2 h-1.5 w-12 rounded-full bg-[#023d39]/30" aria-hidden />
        {/* Chat header: the business, as WhatsApp shows it. */}
        <div className="mt-2 flex items-center gap-2 bg-[#023d39] px-3 py-2 text-white" aria-hidden>
          <span className="flex size-6 items-center justify-center rounded-full bg-white">
            <Icon className="size-3.5" style={{ color: fg }} strokeWidth={2} />
          </span>
          <span className="truncate text-xs font-semibold">{businessLabel}</span>
        </div>
        <div className="space-y-1 p-2.5 pb-4">
          <div className="max-w-[94%] rounded-xl rounded-tl-sm bg-white px-2.5 py-2 text-xs leading-normal text-[#111b21] shadow-[0_1px_0.5px_rgba(11,20,26,0.13)]">
            <p className="whitespace-pre-wrap">{renderBody(content.body, content.samples)}</p>
            {content.footer ? <p className="mt-1 text-[11px] text-[#667781]">{content.footer}</p> : null}
            <p className="mt-0.5 text-right text-[11px] text-[#667781]">10:30</p>
          </div>
          {content.buttons?.map((b, i) => (
            <div
              key={i}
              className="max-w-[94%] rounded-xl bg-white py-1.5 text-center text-xs font-medium text-[#027eb5] shadow-[0_1px_0.5px_rgba(11,20,26,0.13)]"
            >
              {b.text}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TemplateCard({
  tpl,
  language,
  onUse,
}: {
  tpl: LibraryTemplate;
  language: LibraryLanguage;
  onUse: (tpl: LibraryTemplate, language: LibraryLanguage) => void;
}) {
  const t = useTranslations('Settings');
  const content = templateIn(tpl, language);
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl bg-card shadow-[0_1px_3px_rgba(2,61,57,0.06),0_8px_24px_rgba(2,61,57,0.05)]">
      <TemplatePhone tpl={tpl} content={content} businessLabel={t('gallery.yourBusiness')} />

      <div className="flex items-center justify-between gap-2 px-4 pt-3.5">
        <h3 className="min-w-0 truncate text-sm font-semibold text-foreground">{content.title}</h3>
        <span
          className={cn(
            'shrink-0 rounded-full px-2 py-0.5 text-xs font-medium',
            tpl.category === 'Marketing'
              ? 'bg-purple-500/10 text-purple-700 dark:text-purple-300'
              : 'bg-blue-500/10 text-blue-700 dark:text-blue-300',
          )}
        >
          {t(`templates.categoryLabels.${tpl.category}`)}
        </span>
      </div>

      <div className="mt-auto p-3">
        <Button
          onClick={() => onUse(tpl, language)}
          className="w-full cursor-pointer bg-primary hover:bg-primary-hover text-white hover:opacity-95"
        >
          <Plus className="size-4" aria-hidden />
          {t('gallery.use')}
        </Button>
      </div>
    </div>
  );
}

/**
 * Ready-made templates, shown first on the Templates page: cards with a
 * cover picture and a WhatsApp preview in the chosen language, then the
 * business-type filter below them.
 */
export function TemplateGallery({
  onUse,
}: {
  onUse: (tpl: LibraryTemplate, language: LibraryLanguage) => void;
}) {
  const t = useTranslations('Settings');
  const locale = useLocale();
  const [industry, setIndustry] = useState<LibraryIndustry>(initialIndustry);
  const [language, setLanguage] = useState<LibraryLanguage>(() => libraryLanguageForLocale(locale));
  const list = libraryFor(industry);

  return (
    <section aria-label={t('gallery.sectionLabel')} className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-full bg-[#f5a623] text-white">
            <Sparkles className="size-4" aria-hidden />
          </span>
          <div>
            <h2 className="text-base font-bold text-foreground">{t('gallery.heading')}</h2>
            <p className="text-xs text-muted-foreground">{t('gallery.subheading')}</p>
          </div>
        </div>
        <div
          role="radiogroup"
          aria-label={t('gallery.language')}
          className="inline-flex flex-wrap rounded-full bg-[#e6f2ed] p-1 dark:bg-muted"
        >
          {LIBRARY_LANGUAGES.map((l) => (
            <button
              key={l.id}
              type="button"
              role="radio"
              aria-checked={language === l.id}
              onClick={() => setLanguage(l.id)}
              className={cn(
                'h-8 cursor-pointer rounded-full px-3.5 text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                language === l.id ? 'bg-[#023d39] text-white' : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {list.map((tpl) => (
          <TemplateCard key={tpl.id} tpl={tpl} language={language} onUse={onUse} />
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-border bg-card px-4 py-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {t('gallery.showFor')}
        </span>
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label={t('gallery.businessType')}>
          {LIBRARY_INDUSTRIES.map((i) => (
            <button
              key={i.id}
              type="button"
              role="tab"
              aria-selected={industry === i.id}
              onClick={() => setIndustry(i.id)}
              className={cn(
                'cursor-pointer rounded-full border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b5d4f]/50',
                industry === i.id
                  ? 'border-[#0b5d4f] bg-[#0b5d4f] text-white'
                  : 'border-border bg-card text-muted-foreground hover:text-foreground',
              )}
            >
              {t(`gallery.industries.${i.id}`)}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
