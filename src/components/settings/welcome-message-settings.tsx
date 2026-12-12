'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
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
  const { account, canEditSettings, profileLoading } = useAuth();
  const shopName = account?.name ?? '';

  const [loading, setLoading] = useState(true);
  const [automationId, setAutomationId] = useState<string | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [text, setText] = useState('');
  const [saved, setSaved] = useState<{ enabled: boolean; text: string } | null>(null);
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
        const step = (detail.steps ?? []).find(
          (s: { step_type: string }) => s.step_type === 'send_message',
        );
        const existing = String(step?.step_config?.text ?? '');
        setAutomationId(row.id);
        setEnabled(row.is_active);
        setText(existing);
        setSaved({ enabled: row.is_active, text: existing });
      } else {
        setSaved({ enabled: false, text: '' });
      }
    } catch {
      toast.error('Could not load your welcome message');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const dirty = saved !== null && (saved.enabled !== enabled || saved.text !== text);
  const tooLong = text.length > WELCOME_MAX;
  const canSave = canEditSettings && dirty && !tooLong && !saving && (!enabled || text.trim().length > 0);

  function applyPreset(next: WelcomeLang) {
    setLang(next);
    setText(welcomeDefault(industry, next, shopName));
  }

  async function handleSave() {
    setSaving(true);
    try {
      const steps = [{ step_type: 'send_message', step_config: { text: text.trim() } }];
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
      if (!res.ok) throw new Error(json.error ?? 'Save failed');
      if (!automationId && json.automation?.id) setAutomationId(json.automation.id);
      setSaved({ enabled, text: text.trim() });
      setText(text.trim());
      toast.success(enabled ? 'Welcome message is ON' : 'Welcome message saved (OFF)');
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Save failed');
    } finally {
      setSaving(false);
    }
  }

  const disabled = !canEditSettings || profileLoading || loading;

  return (
    <section className="max-w-3xl animate-in fade-in-50 duration-200">
      <SettingsPanelHead
        title="Welcome message"
        description="Greet every new customer the moment they message you for the first time."
      />

      <div className="overflow-hidden rounded-3xl border border-border/60 bg-card shadow-[0_1px_2px_rgba(11,20,26,0.06),0_8px_24px_-12px_rgba(11,20,26,0.18)]">
        <div className="flex items-center justify-between gap-4 bg-gradient-to-r from-[#0b6b5a] to-[#008069] px-5 py-4 text-white">
          <div>
            <h2 className="text-base font-semibold">
              Welcome message is {enabled ? 'ON' : 'OFF'}
            </h2>
            <p className="mt-0.5 text-xs text-white/80">
              {enabled
                ? 'New customers get this reply automatically.'
                : 'Switch on to reply to new customers automatically.'}
            </p>
          </div>
          <Switch
            checked={enabled}
            onCheckedChange={setEnabled}
            disabled={disabled}
            aria-label="Welcome message on or off"
          />
        </div>

        {loading ? (
          <div className="flex items-center gap-2 p-6 text-sm text-muted-foreground">
            <Loader2 className="size-4 animate-spin" aria-hidden /> Loading…
          </div>
        ) : (
          <div className="grid gap-6 p-5 md:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
            <div className="space-y-3">
              <div>
                <p className="text-xs font-medium text-muted-foreground">Start from a ready-made message</p>
                <div className="mt-1.5 flex flex-wrap gap-1.5" role="group" aria-label="Language">
                  {WELCOME_LANGS.map((l) => (
                    <button
                      key={l.id}
                      type="button"
                      disabled={disabled}
                      onClick={() => applyPreset(l.id)}
                      className={cn(
                        'cursor-pointer rounded-full border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008069]/50 disabled:cursor-not-allowed disabled:opacity-50',
                        lang === l.id && text === welcomeDefault(industry, l.id, shopName)
                          ? 'border-[#008069] bg-[#008069] text-white'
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
                placeholder="Pick a ready-made message above, or write your own."
                aria-label="Welcome message text"
                aria-invalid={tooLong}
              />
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <button
                  type="button"
                  disabled={disabled}
                  onClick={() => setText((t) => `${t}${t && !t.endsWith(' ') ? ' ' : ''}{{name}}`)}
                  className="cursor-pointer rounded-md bg-muted px-2 py-1 font-medium text-foreground hover:bg-muted/70 disabled:opacity-50"
                >
                  + Customer name
                </button>
                <span className={cn(tooLong && 'text-destructive')}>
                  {text.length}/{WELCOME_MAX}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                <code className="rounded bg-muted px-1">{'{{name}}'}</code> becomes the customer&apos;s name.
                Sent only on a customer&apos;s very first message, as a normal chat reply (no template needed).
              </p>
              {!canEditSettings && (
                <p className="text-xs text-muted-foreground">Only admins can change this.</p>
              )}
              {canEditSettings && (
                <Button
                  onClick={handleSave}
                  disabled={!canSave}
                  className="bg-gradient-to-b from-[#09a37f] to-[#008069] text-white hover:opacity-95"
                >
                  {saving ? (
                    <>
                      <Loader2 className="size-4 animate-spin" aria-hidden /> Saving…
                    </>
                  ) : (
                    'Save'
                  )}
                </Button>
              )}
            </div>

            <div>
              <p className="text-xs font-medium text-muted-foreground">What your customer sees</p>
              <div className="mt-1.5 min-h-56 rounded-2xl bg-[#efeae2] bg-[url('/inbox-doodle.svg')] bg-repeat p-3 dark:bg-[#0b141a]">
                <div className="ml-auto mb-2 max-w-[75%] rounded-xl rounded-tr-sm bg-[#d9fdd3] px-3 py-2 text-[13px] text-[#111b21] shadow-[0_1px_0.5px_rgba(11,20,26,0.13)]">
                  Hi
                  <p className="text-right text-[10px] text-[#667781]">10:30</p>
                </div>
                {text.trim() ? (
                  <div className="max-w-[88%] rounded-xl rounded-tl-sm bg-white px-3 py-2 text-[13px] leading-snug text-[#111b21] shadow-[0_1px_0.5px_rgba(11,20,26,0.13)]">
                    <p className="whitespace-pre-wrap">{previewWelcome(text)}</p>
                    <p className="mt-0.5 text-right text-[10px] text-[#667781]">10:30</p>
                  </div>
                ) : (
                  <p className="mt-6 text-center text-xs text-[#667781]">
                    Your message will appear here as you type.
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
