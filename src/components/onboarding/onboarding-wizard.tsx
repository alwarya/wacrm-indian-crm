'use client'

import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { Check, ChevronLeft, Circle, MessageCircle, Plus, Trash2 } from 'lucide-react'

import { BrandLogo } from '@/components/brand/brand-logo'
import { Button, buttonVariants } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { writeLocaleCookie } from '@/i18n/locales'
import {
  BUSINESS_LABELS,
  fill,
  ONB,
  REMINDER_LABELS,
  REPLY_LANG_LABELS,
} from '@/lib/onboarding/copy'
import {
  BUSINESS_TYPES,
  MAX_CATALOGUE_ITEMS,
  ONBOARDING_STEPS,
  OPTIONAL_STEPS,
  REMINDER_PREFS,
  REPLY_LANGS,
  stepNumber,
  UI_LANGS,
  validateStep,
  type FieldErrors,
  type OnboardingProgress,
  type OnboardingStep,
  type UiLang,
} from '@/lib/onboarding/steps'
import type { GoLiveChecklist } from '@/lib/onboarding/store'
import { cn } from '@/lib/utils'

export interface WizardInitial {
  progress: OnboardingProgress
  resumeAt: OnboardingStep
  checklist: GoLiveChecklist
  canEdit: boolean
}

type Draft = {
  type: string
  otherText: string
  shopName: string
  ownerName: string
  city: string
  number: string
  replyLang: string
  items: Array<{ name: string; price: string }>
  pref: string
}

const UI_LANG_LABEL: Record<UiLang, string> = { en: 'English', hi: 'हिंदी', mr: 'मराठी' }

function draftFrom(p: OnboardingProgress, uiLang: UiLang, phoneHint: string | null): Draft {
  const d = p.data
  return {
    type: d.business?.type ?? '',
    otherText: d.business?.otherText ?? '',
    shopName: d.shop?.shopName ?? '',
    ownerName: d.shop?.ownerName ?? '',
    city: d.shop?.city ?? '',
    number: (d.whatsapp?.number ?? phoneHint ?? '').replace(/^\+91/, ''),
    replyLang: d.whatsapp?.replyLang ?? (uiLang === 'en' ? 'en' : uiLang),
    items: d.catalogue?.items.length
      ? d.catalogue.items.map((i) => ({ name: i.name, price: i.price == null ? '' : String(i.price) }))
      : [{ name: '', price: '' }],
    pref: d.reminders?.pref ?? '',
  }
}

function payloadFor(step: OnboardingStep, d: Draft): unknown {
  switch (step) {
    case 'business':
      return { type: d.type, otherText: d.otherText }
    case 'shop':
      return { shopName: d.shopName, ownerName: d.ownerName, city: d.city }
    case 'whatsapp':
      return { number: d.number, replyLang: d.replyLang }
    case 'catalogue':
      return { items: d.items }
    case 'reminders':
      return { pref: d.pref }
    case 'golive':
      return {}
  }
}

export function OnboardingWizard({
  initial,
  initialLang,
  phoneHint,
  startAt,
}: {
  initial: WizardInitial
  initialLang: UiLang
  phoneHint: string | null
  startAt: OnboardingStep | null
}) {
  const [lang, setLang] = useState<UiLang>(initialLang)
  const [progress, setProgress] = useState(initial.progress)
  const [checklist, setChecklist] = useState(initial.checklist)
  const [step, setStep] = useState<OnboardingStep>(startAt ?? initial.resumeAt)
  const [view, setView] = useState<'steps' | 'success'>(
    initial.progress.completedAt && !startAt ? 'success' : 'steps',
  )
  const [draft, setDraft] = useState<Draft>(() => draftFrom(initial.progress, initialLang, phoneHint))
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const resumed = useRef(initial.progress.doneSteps.length > 0 && !initial.progress.completedAt)
  const headingRef = useRef<HTMLHeadingElement>(null)

  const t = useCallback(<T extends Record<UiLang, string>>(rec: T) => rec[lang], [lang])

  // Keep the step in the address bar so the phone's back button and a
  // reload land on the same step.
  useEffect(() => {
    const url = new URL(window.location.href)
    if (view === 'success') url.searchParams.delete('step')
    else url.searchParams.set('step', step)
    window.history.replaceState(null, '', url.toString())
    headingRef.current?.focus()
  }, [step, view])

  const total = ONBOARDING_STEPS.length
  const n = stepNumber(step)
  const optional = OPTIONAL_STEPS.has(step)
  const readOnly = !initial.canEdit

  const chooseLang = (l: UiLang) => {
    setLang(l)
    writeLocaleCookie(l)
  }

  const set = <K extends keyof Draft>(key: K, value: Draft[K]) => {
    setDraft((d) => ({ ...d, [key]: value }))
    setErrors((e) => {
      const next = { ...e }
      delete next[key as string]
      return next
    })
  }

  const send = async (body: Record<string, unknown>): Promise<boolean> => {
    setSaving(true)
    setFormError(null)
    try {
      const res = await fetch('/api/onboarding', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      const json = (await res.json().catch(() => ({}))) as {
        progress?: OnboardingProgress
        checklist?: GoLiveChecklist
        errors?: FieldErrors
      }
      if (!res.ok || !json.progress) {
        if (json.errors && !json.errors.form) setErrors(json.errors)
        setFormError(json.errors?.form ?? (json.errors ? null : 'saveFailed'))
        return false
      }
      setProgress(json.progress)
      if (json.checklist) setChecklist(json.checklist)
      resumed.current = false
      return true
    } catch {
      setFormError('saveFailed')
      return false
    } finally {
      setSaving(false)
    }
  }

  const goNext = () => {
    const i = ONBOARDING_STEPS.indexOf(step)
    setErrors({})
    setStep(ONBOARDING_STEPS[Math.min(i + 1, total - 1)])
  }

  const onSave = async () => {
    if (readOnly) return goNext()
    if (step === 'golive') {
      if (await send({ step: 'golive', finish: true })) setView('success')
      return
    }
    const local = validateStep(step, payloadFor(step, draft))
    if (!local.ok) {
      setErrors(local.errors)
      return
    }
    if (await send({ step, data: payloadFor(step, draft) })) goNext()
  }

  const onSkip = async () => {
    if (await send({ step, skip: true })) goNext()
  }

  const onBack = () => {
    const i = ONBOARDING_STEPS.indexOf(step)
    setErrors({})
    setFormError(null)
    if (i > 0) setStep(ONBOARDING_STEPS[i - 1])
  }

  const errText = (key: string | undefined) =>
    key && key in ONB.errors ? t(ONB.errors[key as keyof typeof ONB.errors]) : null

  return (
    <div className="min-h-dvh bg-[#f4f7f5] dark:bg-background">
      <header className="bg-[#0b5d4f] px-4 pb-4 pt-3 text-white">
        <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
          <BrandLogo onDark className="h-7" />
          <div role="group" aria-label={t(ONB.language)} className="flex rounded-full bg-white/15 p-0.5 text-xs">
            {UI_LANGS.map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => chooseLang(l)}
                aria-pressed={lang === l}
                className={cn(
                  'min-h-9 rounded-full px-3 font-medium transition-colors',
                  lang === l ? 'bg-white text-[#0b5d4f]' : 'text-white/90 hover:bg-white/10',
                )}
              >
                {UI_LANG_LABEL[l]}
              </button>
            ))}
          </div>
        </div>
        {view === 'steps' ? (
          <div className="mx-auto mt-4 max-w-lg">
            <p className="text-sm font-medium">{t(ONB.title)}</p>
            <p className="mt-0.5 text-xs text-white/80">{fill(t(ONB.stepOf), { n, total })}</p>
            <div
              className="mt-2 flex gap-1"
              role="progressbar"
              aria-valuemin={1}
              aria-valuemax={total}
              aria-valuenow={n}
              aria-label={fill(t(ONB.stepOf), { n, total })}
            >
              {ONBOARDING_STEPS.map((s, i) => (
                <span
                  key={s}
                  className={cn('h-1.5 flex-1 rounded-full', i < n ? 'bg-[#25d366]' : 'bg-white/25')}
                />
              ))}
            </div>
          </div>
        ) : null}
      </header>

      <main className="mx-auto max-w-lg px-4 pb-32 pt-5">
        {view === 'success' ? (
          <SuccessScreen lang={lang} progress={progress} checklist={checklist} onEdit={() => { setView('steps'); setStep('business') }} />
        ) : (
          <form
            noValidate
            onSubmit={(e) => {
              e.preventDefault()
              void onSave()
            }}
          >
            {resumed.current ? (
              <p className="mb-4 rounded-2xl bg-[#e3f2ec] px-4 py-3 text-sm text-[#0b5d4f] dark:bg-primary/15 dark:text-primary">
                {t(ONB.resumed)}
              </p>
            ) : null}
            {readOnly ? (
              <p className="mb-4 rounded-2xl bg-muted px-4 py-3 text-sm text-muted-foreground">{t(ONB.viewOnly)}</p>
            ) : null}

            <section className="rounded-3xl bg-card p-5 shadow-[0_1px_2px_rgba(11,20,26,0.06),0_8px_24px_-12px_rgba(11,20,26,0.18)]">
              {optional ? (
                <span className="mb-2 inline-block rounded-full bg-muted px-2.5 py-0.5 text-xs text-muted-foreground">
                  {t(ONB.optional)}
                </span>
              ) : null}
              <h1 ref={headingRef} tabIndex={-1} className="text-xl font-semibold text-foreground outline-none">
                {t(ONB[step].title)}
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">{t(ONB[step].why)}</p>

              <fieldset disabled={readOnly || saving} className="mt-5 space-y-4">
                {step === 'business' ? (
                  <BusinessStep lang={lang} draft={draft} set={set} errors={errors} errText={errText} />
                ) : null}
                {step === 'shop' ? (
                  <ShopStep lang={lang} draft={draft} set={set} errors={errors} errText={errText} />
                ) : null}
                {step === 'whatsapp' ? (
                  <WhatsAppStep lang={lang} draft={draft} set={set} errors={errors} errText={errText} />
                ) : null}
                {step === 'catalogue' ? (
                  <CatalogueStep lang={lang} draft={draft} set={set} errors={errors} errText={errText} />
                ) : null}
                {step === 'reminders' ? (
                  <RemindersStep lang={lang} draft={draft} set={set} errors={errors} errText={errText} />
                ) : null}
                {step === 'golive' ? (
                  <GoLiveStep lang={lang} checklist={checklist} onRefresh={async () => {
                    const res = await fetch('/api/onboarding').catch(() => null)
                    const json = res && res.ok ? await res.json() : null
                    if (json?.checklist) setChecklist(json.checklist)
                  }} />
                ) : null}
              </fieldset>

              {formError ? (
                <p role="alert" className="mt-4 rounded-xl bg-destructive/10 px-3 py-2 text-sm text-destructive">
                  {errText(formError) ?? t(ONB.errors.saveFailed)}
                </p>
              ) : null}
            </section>

            <div className="fixed inset-x-0 bottom-0 border-t border-border bg-background/95 px-4 py-3 backdrop-blur">
              <div className="mx-auto flex max-w-lg flex-col gap-2">
                <Button type="submit" size="lg" className="w-full" disabled={saving}>
                  {saving ? t(ONB.saving) : step === 'golive' ? t(ONB.golive.finish) : t(ONB.saveContinue)}
                </Button>
                <div className="flex items-center justify-between gap-2">
                  {n > 1 ? (
                    <Button type="button" variant="ghost" size="sm" onClick={onBack} disabled={saving}>
                      <ChevronLeft aria-hidden /> {t(ONB.back)}
                    </Button>
                  ) : (
                    <span />
                  )}
                  <div className="flex items-center gap-1">
                    {optional && !readOnly ? (
                      <Button type="button" variant="ghost" size="sm" onClick={() => void onSkip()} disabled={saving}>
                        {t(ONB.skip)}
                      </Button>
                    ) : null}
                    <Link href="/dashboard" className={buttonVariants({ variant: 'ghost', size: 'sm' })}>
                      {t(ONB.finishLater)}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </form>
        )}
      </main>
    </div>
  )
}

interface StepProps {
  lang: UiLang
  draft: Draft
  set: <K extends keyof Draft>(key: K, value: Draft[K]) => void
  errors: FieldErrors
  errText: (key: string | undefined) => string | null
}

function FieldError({ id, text }: { id: string; text: string | null }) {
  if (!text) return null
  return (
    <p id={id} className="mt-1 text-sm text-destructive">
      {text}
    </p>
  )
}

function TextField(props: {
  label: string
  value: string
  onChange: (v: string) => void
  placeholder?: string
  error: string | null
  inputMode?: 'text' | 'tel' | 'decimal'
  autoComplete?: string
  prefix?: string
}) {
  const id = useId()
  const errId = `${id}-err`
  return (
    <div>
      <Label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {props.label}
      </Label>
      <div className="flex items-center gap-2">
        {props.prefix ? <span className="text-sm text-muted-foreground">{props.prefix}</span> : null}
        <Input
          id={id}
          value={props.value}
          onChange={(e) => props.onChange(e.target.value)}
          placeholder={props.placeholder}
          inputMode={props.inputMode}
          autoComplete={props.autoComplete}
          aria-invalid={props.error ? true : undefined}
          aria-describedby={props.error ? errId : undefined}
          className="h-12 text-base"
        />
      </div>
      <FieldError id={errId} text={props.error} />
    </div>
  )
}

function ChoiceGrid<T extends string>(props: {
  name: string
  options: readonly T[]
  value: string
  onChange: (v: T) => void
  label: (v: T) => string
  error: string | null
  columns?: 1 | 2
}) {
  const errId = `${props.name}-err`
  return (
    <div>
      <div
        role="radiogroup"
        aria-describedby={props.error ? errId : undefined}
        className={cn('grid gap-2', props.columns === 1 ? 'grid-cols-1' : 'grid-cols-2')}
      >
        {props.options.map((o) => {
          const on = props.value === o
          return (
            <button
              key={o}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => props.onChange(o)}
              className={cn(
                'flex min-h-12 items-center gap-2 rounded-2xl border px-3 py-2 text-left text-sm font-medium transition-colors',
                on
                  ? 'border-[#0b5d4f] bg-[#e3f2ec] text-[#0b5d4f] dark:border-primary dark:bg-primary/15 dark:text-primary'
                  : 'border-border bg-card text-foreground hover:bg-muted',
              )}
            >
              {on ? <Check className="size-4 shrink-0" aria-hidden /> : <Circle className="size-4 shrink-0 text-muted-foreground/50" aria-hidden />}
              <span>{props.label(o)}</span>
            </button>
          )
        })}
      </div>
      <FieldError id={errId} text={props.error} />
    </div>
  )
}

function BusinessStep({ lang, draft, set, errors, errText }: StepProps) {
  return (
    <>
      <ChoiceGrid
        name="business"
        options={BUSINESS_TYPES}
        value={draft.type}
        onChange={(v) => set('type', v)}
        label={(v) => BUSINESS_LABELS[v][lang]}
        error={errText(errors.type)}
      />
      {draft.type === 'other' ? (
        <TextField
          label={ONB.business.otherLabel[lang]}
          value={draft.otherText}
          onChange={(v) => set('otherText', v)}
          placeholder={ONB.business.otherPlaceholder[lang]}
          error={errText(errors.otherText)}
        />
      ) : null}
    </>
  )
}

function ShopStep({ lang, draft, set, errors, errText }: StepProps) {
  return (
    <>
      <TextField
        label={ONB.shop.shopName[lang]}
        value={draft.shopName}
        onChange={(v) => set('shopName', v)}
        placeholder={ONB.shop.shopNamePh[lang]}
        autoComplete="organization"
        error={errText(errors.shopName)}
      />
      <TextField
        label={ONB.shop.ownerName[lang]}
        value={draft.ownerName}
        onChange={(v) => set('ownerName', v)}
        placeholder={ONB.shop.ownerNamePh[lang]}
        autoComplete="name"
        error={errText(errors.ownerName)}
      />
      <TextField
        label={ONB.shop.city[lang]}
        value={draft.city}
        onChange={(v) => set('city', v)}
        placeholder={ONB.shop.cityPh[lang]}
        autoComplete="address-level2"
        error={errText(errors.city)}
      />
    </>
  )
}

function WhatsAppStep({ lang, draft, set, errors, errText }: StepProps) {
  return (
    <>
      <TextField
        label={ONB.whatsapp.number[lang]}
        value={draft.number}
        onChange={(v) => set('number', v)}
        placeholder={ONB.whatsapp.numberPh[lang]}
        inputMode="tel"
        autoComplete="tel-national"
        prefix="+91"
        error={errText(errors.number)}
      />
      <div>
        <p className="mb-1.5 text-sm font-medium">{ONB.whatsapp.replyLang[lang]}</p>
        <ChoiceGrid
          name="replyLang"
          options={REPLY_LANGS}
          value={draft.replyLang}
          onChange={(v) => set('replyLang', v)}
          label={(v) => REPLY_LANG_LABELS[v]}
          error={errText(errors.replyLang)}
        />
        <p className="mt-2 text-xs text-muted-foreground">{ONB.whatsapp.replyLangWhy[lang]}</p>
      </div>
    </>
  )
}

function CatalogueStep({ lang, draft, set, errors, errText }: StepProps) {
  const update = (i: number, key: 'name' | 'price', v: string) => {
    set(
      'items',
      draft.items.map((it, j) => (j === i ? { ...it, [key]: v } : it)),
    )
  }
  return (
    <>
      <ul className="space-y-3">
        {draft.items.map((it, i) => (
          <li key={i} className="flex items-start gap-2">
            <div className="min-w-0 flex-[2]">
              <TextField
                label={`${ONB.catalogue.item[lang]} ${i + 1}`}
                value={it.name}
                onChange={(v) => update(i, 'name', v)}
                placeholder={ONB.catalogue.itemPh[lang]}
                error={errText(errors[`items.${i}.name`])}
              />
            </div>
            <div className="min-w-0 flex-1">
              <TextField
                label={ONB.catalogue.price[lang]}
                value={it.price}
                onChange={(v) => update(i, 'price', v)}
                placeholder={ONB.catalogue.pricePh[lang]}
                inputMode="decimal"
                error={errText(errors[`items.${i}.price`])}
              />
            </div>
            {draft.items.length > 1 ? (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="mt-7 shrink-0"
                aria-label={`${ONB.catalogue.remove[lang]} ${i + 1}`}
                onClick={() => set('items', draft.items.filter((_, j) => j !== i))}
              >
                <Trash2 aria-hidden />
              </Button>
            ) : null}
          </li>
        ))}
      </ul>
      {draft.items.length < MAX_CATALOGUE_ITEMS ? (
        <Button type="button" variant="outline" size="sm" onClick={() => set('items', [...draft.items, { name: '', price: '' }])}>
          <Plus aria-hidden /> {ONB.catalogue.add[lang]}
        </Button>
      ) : null}
      <FieldError id="items-err" text={errText(errors.items)} />
      <p className="text-xs text-muted-foreground">{ONB.catalogue.noPriceNote[lang]}</p>
    </>
  )
}

function RemindersStep({ lang, draft, set, errors, errText }: StepProps) {
  return (
    <ChoiceGrid
      name="pref"
      options={REMINDER_PREFS}
      value={draft.pref}
      onChange={(v) => set('pref', v)}
      label={(v) => REMINDER_LABELS[v][lang]}
      error={errText(errors.pref)}
      columns={1}
    />
  )
}

function waLink(checklist: GoLiveChecklist): string | null {
  return checklist.testNumber ? `https://wa.me/${checklist.testNumber}?text=${encodeURIComponent('Hi')}` : null
}

function GoLiveStep({ lang, checklist, onRefresh }: { lang: UiLang; checklist: GoLiveChecklist; onRefresh: () => Promise<void> }) {
  const g = ONB.golive
  const rows: Array<{ key: string; label: string; done: boolean; href?: string | null; action?: string; hint?: string }> = [
    { key: 'wa', label: g.whatsapp[lang], done: checklist.whatsappConnected, href: '/settings?tab=whatsapp', action: g.whatsappAction[lang] },
    { key: 'ai', label: g.ai[lang], done: checklist.aiRepliesOn, href: '/agents', action: g.aiAction[lang] },
    { key: 'products', label: g.products[lang], done: checklist.hasProducts, href: '/settings?tab=invoices', action: g.productsAction[lang] },
    { key: 'test', label: g.test[lang], done: checklist.hasConversations, href: waLink(checklist), action: g.testAction[lang], hint: g.testHow[lang] },
  ]
  return (
    <>
      <ul className="divide-y divide-border rounded-2xl border border-border">
        {rows.map((r) => (
          <li key={r.key} className="flex items-center gap-3 px-3 py-3">
            <span
              className={cn(
                'flex size-6 shrink-0 items-center justify-center rounded-full border',
                r.done ? 'border-status-good bg-status-good text-white' : 'border-border',
              )}
            >
              {r.done ? <Check className="size-3.5" aria-hidden /> : null}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium">{r.label}</p>
              <p className="text-xs text-muted-foreground">{r.done ? g.done[lang] : (r.hint ?? g.open[lang])}</p>
            </div>
            {!r.done && r.href ? (
              <a
                href={r.href}
                target={r.href.startsWith('http') ? '_blank' : undefined}
                rel={r.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className={buttonVariants({ variant: 'outline', size: 'sm' })}
              >
                {r.action}
              </a>
            ) : null}
          </li>
        ))}
      </ul>
      <Button type="button" variant="ghost" size="sm" onClick={() => void onRefresh()}>
        {g.refresh[lang]}
      </Button>
    </>
  )
}

function SuccessScreen({
  lang,
  progress,
  checklist,
  onEdit,
}: {
  lang: UiLang
  progress: OnboardingProgress
  checklist: GoLiveChecklist
  onEdit: () => void
}) {
  const s = ONB.success
  const d = progress.data
  const replyLang = d.whatsapp ? REPLY_LANG_LABELS[d.whatsapp.replyLang] : REPLY_LANG_LABELS.hl
  const ready = useMemo(() => {
    const out: string[] = []
    if (d.shop) out.push(fill(s.readyShop[lang], { shop: d.shop.shopName, city: d.shop.city }))
    if (d.whatsapp) out.push(fill(s.readyNumber[lang], { number: d.whatsapp.number }))
    if (d.whatsapp) out.push(fill(s.readyLang[lang], { lang: replyLang }))
    if (d.catalogue?.items.length) out.push(fill(s.readyItems[lang], { count: d.catalogue.items.length }))
    if (d.reminders) out.push(fill(s.readyReminders[lang], { pref: REMINDER_LABELS[d.reminders.pref][lang] }))
    return out
  }, [d, lang, replyLang, s])
  const first = [fill(s.firstReply[lang], { lang: replyLang }), d.catalogue?.items.length ? s.firstPrices[lang] : null, s.firstHandoff[lang]].filter(
    (x): x is string => Boolean(x),
  )
  const link = waLink(checklist)
  const headingRef = useRef<HTMLHeadingElement>(null)
  useEffect(() => headingRef.current?.focus(), [])

  return (
    <section className="space-y-4">
      <div className="rounded-3xl bg-card p-5 text-center shadow-[0_1px_2px_rgba(11,20,26,0.06),0_8px_24px_-12px_rgba(11,20,26,0.18)]">
        <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-[#e3f2ec] text-[#0b5d4f]">
          <Check className="size-7" aria-hidden />
        </div>
        <h1 ref={headingRef} tabIndex={-1} className="mt-3 text-xl font-semibold outline-none">
          {fill(s.title[lang], { name: d.shop?.ownerName ?? '' }).replace(' , ', ', ')}
        </h1>
      </div>
      <div className="rounded-3xl bg-card p-5">
        <h2 className="text-sm font-semibold">{s.readyHeading[lang]}</h2>
        <ul className="mt-2 space-y-1.5 text-sm">
          {ready.map((r) => (
            <li key={r} className="flex gap-2">
              <Check className="mt-0.5 size-4 shrink-0 text-status-good" aria-hidden /> {r}
            </li>
          ))}
        </ul>
        <h2 className="mt-4 text-sm font-semibold">{s.firstHeading[lang]}</h2>
        <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-sm">
          {first.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ol>
        {!checklist.aiRepliesOn ? <p className="mt-3 text-xs text-muted-foreground">{s.needsAi[lang]}</p> : null}
      </div>
      <a
        href={link ?? '/settings?tab=whatsapp'}
        target={link ? '_blank' : undefined}
        rel={link ? 'noopener noreferrer' : undefined}
        className={cn(buttonVariants({ size: 'lg' }), 'w-full')}
      >
        <MessageCircle aria-hidden /> {s.test[lang]}
      </a>
      <div className="flex justify-between">
        <Button type="button" variant="ghost" size="sm" onClick={onEdit}>
          <ChevronLeft aria-hidden /> {ONB.back[lang]}
        </Button>
        <Link href="/dashboard" className={buttonVariants({ variant: 'ghost', size: 'sm' })}>
          {s.dashboard[lang]}
        </Link>
      </div>
    </section>
  )
}
