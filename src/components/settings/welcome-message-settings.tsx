'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { useTranslations } from 'next-intl';
import { Loader2 } from 'lucide-react';

import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import {
  DEMO_BUSINESS_COOKIE_NAME,
  decodeCustomDemoConfig,
} from '@/lib/demo/mode';
import { industryForBusinessType } from '@/lib/templates/library';
import {
  WELCOME_LANGS,
  WELCOME_MAX,
  previewWelcome,
  welcomeDefault,
  type WelcomeLang,
} from '@/lib/templates/welcome-defaults';
import { cn } from '@/lib/utils';
import { SettingsPanelHead } from './settings-panel-head';

const WELCOME_MAX_MESSAGES = 3;
const AUTOMATION_NAME = 'Welcome message';

interface AutomationRow {
  id: string;
  name: string;
  trigger_type: string;
  is_active: boolean;
}

function demoIndustry() {
  if (typeof document === 'undefined') return industryForBusinessType(null);
  const raw = document.cookie
    .split('; ')
    .find((c) => c.startsWith(`${DEMO_BUSINESS_COOKIE_NAME}=`))
    ?.slice(DEMO_BUSINESS_COOKIE_NAME.length + 1);
  return industryForBusinessType(decodeCustomDemoConfig(raw)?.businessType);
}

/**
 * Friendly wrapper over one automation: "first message from a new contact
 * → send this text". Uses the existing automations engine, so no new
 * backend. WhatsApp allows a free-form reply here because the customer
 * has just written to us (24-hour service window is open).
 */
export function WelcomeMessageSettings() {
  const t = useTranslations('Settings.welcomeEditor');
  const { account, canEditSettings, profileLoading } = useAuth();
  const shopName = account?.name ?? '';

  const [loading, setLoading] = useState(true);
  const [automationId, setAutomationId] = useState<string | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [text, setText] = useState('');
  const [extra, setExtra] = useState<string[]>([]);
  const [saved, setSaved] = useState<{ enabled: boolean; text: string; extra: string[] } | null>(null);
  const [saving, setSaving] = useState(false);
  const [lang, setLang] = useState<WelcomeLang>('hinglish');
  const industry = useMemo(() => demoIndustry(), []);

  const load = useCallback(async () => {
    try {
      const res = await fetch('/api/automations');
      const json = await res.json();
      const rows = (json.automations ?? []) as AutomationRow[];
      const row = rows.find(
        (a) => a.trigger_type === 'first_inbound_message' && a.name === AUTOMATION_NAME,
      );
      if (row) {
        const detail = await (await fetch(`/api/automations/${row.id}`)).json();
        const sends = (detail.steps ?? []).filter(
          (s: { step_type: string }) => s.step_type === 'send_message',
        ) as { step_config?: { text?: string } }[];
        const existing = String(sends[0]?.step_config?.text ?? '');
        const more = sends.slice(1, WELCOME_MAX_MESSAGES).map((s) => String(s.step_config?.text ?? ''));
        setExtra(more);
        setAutomationId(row.id);
        setEnabled(row.is_active);
        setText(existing);
        setSaved({ enabled: row.is_active, text: existing, extra: more });
      } else {
        setSaved({ enabled: false, text: '', extra: [] });
      }
    } catch {
      toast.error(t('loadFailed'));
    } finally {
      setLoading(false);
    }
  }, [t]);

  useEffect(() => {
    void load();
  }, [load]);

  const dirty =
    saved !== null &&
    (saved.enabled !== enabled || saved.text !== text || JSON.stringify(saved.extra) !== JSON.stringify(extra));
  const tooLong = text.length > WELCOME_MAX || extra.some((x) => x.length > WELCOME_MAX);
  const extraBlank = extra.some((x) => x.trim().length === 0);
  const canSave = canEditSettings && dirty && !tooLong && !saving && !extraBlank && (!enabled || text.trim().length > 0);

  function applyPreset(next: WelcomeLang) {
    setLang(next);
    setText(welcomeDefault(industry, next, shopName));
  }

  async function handleSave() {
    setSaving(true);
    try {
      const steps = [text, ...extra].map((m) => ({ step_type: 'send_message', step_config: { text: m.trim() } }));
      const res = automationId
        ? await fetch(`/api/automations/${automationId}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ is_active: enabled, steps }),
          })
        : await fetch('/api/automations', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              name: AUTOMATION_NAME,
              description: 'Greets a new customer on their first message.',
              trigger_type: 'first_inbound_message',
              trigger_config: {},
              is_active: enabled,
              steps,
            }),
          });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error ?? t('saveFailed'));
      if (!automationId && json.automation?.id) setAutomationId(json.automation.id);
      setSaved({ enabled, text: text.trim(), extra: extra.map((x) => x.trim()) });
      setText(text.trim());
      setExtra(extra.map((x) => x.trim()));
      toast.success(enabled ? t('savedOn') : t('savedOff'));
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t('saveFailed'));
    } finally {
      setSaving(false);
    }
  }

  const disabled = !canEditSettings || profileLoading || loading;

  return (
    <section className="max-w-3xl animate-in fade-in-50 duration-200">
      <SettingsPanelHead
        title={t('title')}
        description={t('description')}
      />

      <div className="overflow-hidden rounded-2xl bg-card shadow-[0_1px_3px_rgba(2,61,57,0.06),0_8px_24px_rgba(2,61,57,0.05)]">
        <div className="flex items-center justify-between gap-4 bg-gradient-to-r from-[#0b5d4f] to-[#128c7e] px-6 py-5 text-white">
          <div>
            <h2 className="text-lg font-semibold">
              {enabled ? t('statusOn') : t('statusOff')}
            </h2>
            <p className="mt-0.5 text-xs text-white/80">
              {enabled ? t('onHint') : t('offHint')}
            </p>
          </div>
          <Switch
            checked={enabled}
            onCheckedChange={setEnabled}
            disabled={disabled}
            aria-label={t('toggleLabel')}
          />
        </div>

        {loading ? (
          <div className="flex items-center gap-2 p-6 text-sm text-muted-foreground">
            <Loader2 className="size-4 animate-spin" aria-hidden /> {t('loading')}
          </div>
        ) : (
          <div className="grid gap-6 p-5 md:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
            <div className="space-y-3">
              <div>
                <p className="text-xs font-medium text-muted-foreground">{t('startFrom')}</p>
                <div className="mt-1.5 flex flex-wrap gap-1.5" role="group" aria-label={t('language')}>
                  {WELCOME_LANGS.map((l) => (
                    <button
                      key={l.id}
                      type="button"
                      disabled={disabled}
                      onClick={() => applyPreset(l.id)}
                      className={cn(
                        'cursor-pointer rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b5d4f]/50 disabled:cursor-not-allowed disabled:opacity-50',
                        lang === l.id && text === welcomeDefault(industry, l.id, shopName)
                          ? 'border-[#0b5d4f] bg-[#0b5d4f] text-white'
                          : 'border-border bg-card text-muted-foreground hover:text-foreground',
                      )}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              </div>

              <Textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                disabled={disabled}
                rows={7}
                placeholder={t('placeholder')}
                aria-label={t('textLabel')}
                aria-invalid={tooLong}
              />
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <button
                  type="button"
                  disabled={disabled}
                  onClick={() => setText((t) => `${t}${t && !t.endsWith(' ') ? ' ' : ''}{{name}}`)}
                  className="cursor-pointer rounded-md bg-muted px-2 py-1 font-medium text-foreground hover:bg-muted/70 disabled:opacity-50"
                >
                  {t('addName')}
                </button>
                <span className={cn(tooLong && 'text-destructive')}>
                  {text.length}/{WELCOME_MAX}
                </span>
              </div>
              {extra.map((m, i) => (
                <div key={i} className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-medium text-muted-foreground">{t('messageN', { n: i + 2 })}</p>
                    <button
                      type="button"
                      disabled={disabled}
                      onClick={() => setExtra((xs) => xs.filter((_, j) => j !== i))}
                      className="cursor-pointer text-xs font-medium text-destructive hover:underline disabled:opacity-50"
                    >
                      {t('removeMessage')}
                    </button>
                  </div>
                  <Textarea
                    value={m}
                    onChange={(e) => setExtra((xs) => xs.map((x, j) => (j === i ? e.target.value : x)))}
                    disabled={disabled}
                    rows={3}
                    placeholder={t('placeholder')}
                    aria-label={t('messageN', { n: i + 2 })}
                    aria-invalid={m.length > WELCOME_MAX}
                  />
                </div>
              ))}
              {extra.length + 1 < WELCOME_MAX_MESSAGES && (
                <button
                  type="button"
                  disabled={disabled}
                  onClick={() => setExtra((xs) => [...xs, ''])}
                  className="cursor-pointer rounded-lg border border-dashed border-primary/50 px-3 py-2 text-sm font-semibold text-primary hover:bg-primary-soft disabled:opacity-50"
                >
                  + {t('addMessage')}
                </button>
              )}
              <p className="text-xs text-muted-foreground">
                <code className="rounded bg-muted px-1">{'{{name}}'}</code> {t('nameHelp')}
              </p>
              {!canEditSettings && (
                <p className="text-xs text-muted-foreground">{t('adminOnly')}</p>
              )}
              {canEditSettings && (
                <Button
                  onClick={handleSave}
                  disabled={!canSave}
                  size="lg"
                >
                  {saving ? (
                    <>
                      <Loader2 className="size-4 animate-spin" aria-hidden /> {t('saving')}
                    </>
                  ) : (
                    t('save')
                  )}
                </Button>
              )}
            </div>

            <div>
              <p className="text-xs font-medium text-muted-foreground">{t('customerSees')}</p>
              <div className="mt-1.5 min-h-56 rounded-2xl bg-[#efeae2] bg-[url('/inbox-doodle.svg')] bg-repeat p-3 dark:bg-[#0b141a]">
                <div className="ml-auto mb-2 max-w-[75%] rounded-xl rounded-tr-sm bg-[#d9fdd3] px-3 py-2 text-[13px] text-[#111b21] shadow-[0_1px_0.5px_rgba(11,20,26,0.13)]">
                  Hi
                  <p className="text-right text-xs text-[#667781]">10:30</p>
                </div>
                {extra.map((m, i) =>
                  m.trim() ? (
                    <div key={i} className="mt-2 max-w-[88%] rounded-xl rounded-tl-sm bg-white px-3 py-2 text-[13px] leading-snug text-[#111b21] shadow-[0_1px_0.5px_rgba(11,20,26,0.13)]">
                      <p className="whitespace-pre-wrap">{previewWelcome(m)}</p>
                    </div>
                  ) : null,
                )}
                {text.trim() ? (
                  <div className="max-w-[88%] rounded-xl rounded-tl-sm bg-white px-3 py-2 text-[13px] leading-snug text-[#111b21] shadow-[0_1px_0.5px_rgba(11,20,26,0.13)]">
                    <p className="whitespace-pre-wrap">{previewWelcome(text)}</p>
                    <p className="mt-0.5 text-right text-xs text-[#667781]">10:30</p>
                  </div>
                ) : (
                  <p className="mt-6 text-center text-xs text-[#667781]">
                    {t('previewEmpty')}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
