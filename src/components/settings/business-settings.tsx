'use client';

import { useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';
import {
  Building2,
  Clock,
  Download,
  IndianRupee,
  Loader2,
  Palette,
  Phone,
  Trash2,
  Upload,
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { useAuth } from '@/hooks/use-auth';
import { CURRENCIES } from '@/lib/currency';
import { isValidUpiId, normalizeUpiId } from '@/lib/upi';
import { uploadAccountMedia } from '@/lib/storage/upload-media';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { SettingsPanelHead } from './settings-panel-head';

const COLOR_PRESETS = [
  { name: 'Mint Green', hex: '#0a5c42' },
  { name: 'Royal Violet', hex: '#7c3aed' },
  { name: 'WhatsApp Emerald', hex: '#059669' },
  { name: 'Zoho Blue', hex: '#2563eb' },
  { name: 'Saffron Gold', hex: '#d97706' },
  { name: 'Festive Rose', hex: '#e11d48' },
  { name: 'Slate Indigo', hex: '#4f46e5' },
];

const TIMEZONE_OPTIONS = [
  { value: 'Asia/Kolkata', label: 'Asia/Kolkata (IST +05:30)' },
  { value: 'Asia/Dubai', label: 'Asia/Dubai (GST +04:00)' },
  { value: 'Asia/Singapore', label: 'Asia/Singapore (SGT +08:00)' },
  { value: 'Europe/London', label: 'Europe/London (GMT/BST)' },
  { value: 'America/New_York', label: 'America/New_York (EST/EDT)' },
  { value: 'UTC', label: 'UTC' },
];

function csvCell(val: unknown): string {
  const s = val == null ? '' : String(val);
  if (/[",\n\r]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

function downloadCsv(filename: string, headers: string[], rows: unknown[][]) {
  const lines = [
    headers.map(csvCell).join(','),
    ...rows.map((r) => r.map(csvCell).join(',')),
  ];
  const blob = new Blob(['\uFEFF' + lines.join('\n')], {
    type: 'text/csv;charset=utf-8;',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function BusinessSettings() {
  const { account, accountId, canEditSettings, refreshProfile } = useAuth();
  const fileRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState('');
  const [logoUrl, setLogoUrl] = useState('');
  const [primaryColor, setPrimaryColor] = useState('#0a5c42');
  const [waNumber, setWaNumber] = useState('');
  const [upiId, setUpiId] = useState('');
  const [timezone, setTimezone] = useState('Asia/Kolkata');
  const [hoursStart, setHoursStart] = useState('09:00');
  const [hoursEnd, setHoursEnd] = useState('20:00');
  const [currency, setCurrency] = useState('INR');
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const [saving, setSaving] = useState(false);
  const [exportingContacts, setExportingContacts] = useState(false);
  const [exportingChats, setExportingChats] = useState(false);

  useEffect(() => {
    if (!account) return;
    setName(account.name || '');
    setLogoUrl(account.logo_url || '');
    setPrimaryColor(account.primary_color || '#0a5c42');
    setWaNumber(account.whatsapp_display_number || '');
    setUpiId(account.upi_id || '');
    setTimezone(account.timezone || 'Asia/Kolkata');
    setHoursStart(account.business_hours_start || '09:00');
    setHoursEnd(account.business_hours_end || '20:00');
    setCurrency(account.default_currency || 'INR');
  }, [account]);

  async function handleLogoUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      toast.error('Please pick a PNG, JPEG, or WebP image');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      toast.error('Logo must be under 2 MB');
      return;
    }
    setUploadingLogo(true);
    try {
      const { publicUrl } = await uploadAccountMedia('avatars', file);
      setLogoUrl(publicUrl);
      toast.success('Logo ready — click Save Business Profile to apply everywhere');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Logo upload failed');
    } finally {
      setUploadingLogo(false);
    }
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!accountId || !canEditSettings) return;
    const trimmedName = name.trim();
    if (!trimmedName) {
      toast.error('Business name is required');
      return;
    }
    const normalizedUpi = normalizeUpiId(upiId);
    if (normalizedUpi && !isValidUpiId(normalizedUpi)) {
      toast.error('UPI ID galat hai — format: name@bank (e.g. sharma@okhdfcbank)');
      return;
    }
    setSaving(true);
    const supabase = createClient();
    const { error } = await supabase
      .from('accounts')
      .update({
        name: trimmedName,
        logo_url: logoUrl.trim() || null,
        primary_color: /^#[0-9a-fA-F]{6}$/.test(primaryColor.trim())
          ? primaryColor.trim()
          : '#0a5c42',
        whatsapp_display_number: waNumber.trim() || null,
        upi_id: normalizedUpi || null,
        timezone,
        business_hours_start: hoursStart || '09:00',
        business_hours_end: hoursEnd || '20:00',
        default_currency: currency || 'INR',
      })
      .eq('id', accountId);

    if (error) {
      toast.error(error.message || 'Could not save business profile');
      setSaving(false);
      return;
    }

    await refreshProfile();
    setSaving(false);
    toast.success('Business branding & profile updated');
  }

  async function handleExportContacts() {
    setExportingContacts(true);
    try {
      const supabase = createClient();
      const { data, error } = await supabase
        .from('contacts')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw error;
      const rows = (data ?? []) as Array<Record<string, unknown>>;
      downloadCsv(
        `wacrm-contacts-${new Date().toISOString().slice(0, 10)}.csv`,
        [
          'Name',
          'Phone',
          'Email',
          'City',
          'Company',
          'Source',
          'Language',
          'Lifecycle Stage',
          'Opted In',
          'Last Contacted',
          'Created At',
        ],
        rows.map((c) => [
          c.name,
          c.phone,
          c.email,
          c.city,
          c.company,
          c.source,
          c.language,
          c.lifecycle_stage,
          c.opted_in === false ? 'No' : 'Yes',
          c.last_contacted_at,
          c.created_at,
        ]),
      );
      toast.success(`Exported ${rows.length} contacts`);
    } catch {
      toast.error('Failed to export contacts');
    } finally {
      setExportingContacts(false);
    }
  }

  async function handleExportConversations() {
    setExportingChats(true);
    try {
      const supabase = createClient();
      const [convRes, msgRes] = await Promise.all([
        supabase
          .from('conversations')
          .select('*, contact:contacts(name, phone)')
          .order('last_message_at', { ascending: false }),
        supabase
          .from('messages')
          .select('*')
          .order('created_at', { ascending: true }),
      ]);
      if (convRes.error) throw convRes.error;
      const convMap = new Map<string, Record<string, unknown>>();
      for (const c of (convRes.data ?? []) as Array<Record<string, unknown>>) {
        convMap.set(String(c.id), c);
      }
      const messages = (msgRes.data ?? []) as Array<Record<string, unknown>>;
      downloadCsv(
        `wacrm-conversations-${new Date().toISOString().slice(0, 10)}.csv`,
        [
          'Conversation ID',
          'Contact Name',
          'Contact Phone',
          'Conv Status',
          'Sender',
          'Internal Note',
          'Type',
          'Message',
          'Delivery Status',
          'Timestamp',
        ],
        messages.map((m) => {
          const conv = convMap.get(String(m.conversation_id));
          const contact = conv?.contact as
            | { name?: string; phone?: string }
            | undefined;
          return [
            m.conversation_id,
            contact?.name ?? '',
            contact?.phone ?? '',
            conv?.status ?? '',
            m.sender_type,
            m.is_internal ? 'Yes' : 'No',
            m.content_type,
            m.content_text,
            m.status,
            m.created_at,
          ];
        }),
      );
      toast.success(`Exported ${messages.length} messages across ${convMap.size} conversations`);
    } catch {
      toast.error('Failed to export conversations');
    } finally {
      setExportingChats(false);
    }
  }

  return (
    <section className="max-w-3xl space-y-6 animate-in fade-in-50 duration-200">
      <SettingsPanelHead
        title="Business Profile & Whitelabel"
        description="Customize your business logo, brand colour, WhatsApp display number, and IST business hours across the entire workspace."
      />

      <form onSubmit={handleSave} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="size-4 text-primary" />
              Identity & Whitelabel Branding
            </CardTitle>
            <CardDescription>
              Appears in the sidebar, login screen, and customer workspace headers.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-xl border border-border bg-muted">
                {logoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={logoUrl}
                    alt={name || 'Logo'}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span
                    className="flex h-full w-full items-center justify-center text-lg font-bold text-white"
                    style={{ backgroundColor: primaryColor }}
                  >
                    {(name || 'W').charAt(0).toUpperCase()}
                  </span>
                )}
              </div>

              <div className="space-y-2">
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  className="hidden"
                  onChange={handleLogoUpload}
                />
                <div className="flex flex-wrap gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={!canEditSettings || uploadingLogo}
                    onClick={() => fileRef.current?.click()}
                  >
                    {uploadingLogo ? (
                      <Loader2 className="size-4 animate-spin" />
                    ) : (
                      <Upload className="size-4" />
                    )}
                    Upload Logo
                  </Button>
                  {logoUrl && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      disabled={!canEditSettings}
                      onClick={() => setLogoUrl('')}
                    >
                      <Trash2 className="size-4" />
                      Remove
                    </Button>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">
                  PNG/JPG/WebP up to 2 MB, or paste a logo URL below.
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="biz-name">Business Name</Label>
                <Input
                  id="biz-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={!canEditSettings}
                  placeholder="Sharma Classes Nagpur"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="biz-logo-url">Logo URL (optional)</Label>
                <Input
                  id="biz-logo-url"
                  value={logoUrl}
                  onChange={(e) => setLogoUrl(e.target.value)}
                  disabled={!canEditSettings}
                  placeholder="https://..."
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Palette className="size-4 text-primary" />
                Primary Brand Colour
              </Label>
              <div className="flex flex-wrap items-center gap-3">
                <input
                  type="color"
                  aria-label="Primary Brand Colour"
                  value={/^#[0-9a-fA-F]{6}$/.test(primaryColor) ? primaryColor : '#0a5c42'}
                  onChange={(e) => setPrimaryColor(e.target.value)}
                  disabled={!canEditSettings}
                  className="h-9 w-12 cursor-pointer rounded border border-border bg-transparent p-0.5"
                />
                <Input
                  value={primaryColor}
                  onChange={(e) => setPrimaryColor(e.target.value)}
                  disabled={!canEditSettings}
                  className="w-28 font-mono text-xs"
                  maxLength={7}
                />
                <div className="flex flex-wrap gap-1.5">
                  {COLOR_PRESETS.map((preset) => (
                    <button
                      key={preset.hex}
                      type="button"
                      disabled={!canEditSettings}
                      onClick={() => setPrimaryColor(preset.hex)}
                      title={preset.name}
                      className="flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-1 text-xs font-medium hover:bg-muted"
                    >
                      <span
                        className="size-3 rounded-full"
                        style={{ backgroundColor: preset.hex }}
                      />
                      {preset.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="size-4 text-primary" />
              India Locale, WhatsApp Number & Business Hours
            </CardTitle>
            <CardDescription>
              Used for after-hours auto-replies, pipeline currency (INR ₹), and shared inbox display.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="biz-wa-number" className="flex items-center gap-1.5">
                <Phone className="size-3.5 text-muted-foreground" />
                WhatsApp Display Number
              </Label>
              <Input
                id="biz-wa-number"
                value={waNumber}
                onChange={(e) => setWaNumber(e.target.value)}
                disabled={!canEditSettings}
                placeholder="+91 98230 11223"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="biz-upi-id" className="flex items-center gap-1.5">
                <IndianRupee className="size-3.5 text-muted-foreground" />
                UPI ID (for Payment Links)
              </Label>
              <Input
                id="biz-upi-id"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                disabled={!canEditSettings}
                placeholder="yourshop@okhdfcbank"
                autoCapitalize="none"
                autoCorrect="off"
              />
              <p className="text-[11px] text-muted-foreground">
                Customer ka payment seedha isi UPI ID par jayega. Double-check kar lo.
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="biz-tz">Timezone</Label>
              <select
                id="biz-tz"
                value={timezone}
                onChange={(e) => setTimezone(e.target.value)}
                disabled={!canEditSettings}
                className="h-9 w-full rounded-lg border border-border bg-muted px-2.5 text-sm text-foreground outline-none focus:border-primary"
              >
                {TIMEZONE_OPTIONS.map((tz) => (
                  <option key={tz.value} value={tz.value}>
                    {tz.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="biz-hours-start">Business Hours Open</Label>
              <Input
                id="biz-hours-start"
                type="time"
                value={hoursStart}
                onChange={(e) => setHoursStart(e.target.value)}
                disabled={!canEditSettings}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="biz-hours-end">Business Hours Close</Label>
              <Input
                id="biz-hours-end"
                type="time"
                value={hoursEnd}
                onChange={(e) => setHoursEnd(e.target.value)}
                disabled={!canEditSettings}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="biz-currency">Default Pipeline Currency</Label>
              <select
                id="biz-currency"
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                disabled={!canEditSettings}
                className="h-9 w-full rounded-lg border border-border bg-muted px-2.5 text-sm text-foreground outline-none focus:border-primary"
              >
                {CURRENCIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.code} ({c.symbol}) — {c.label}
                  </option>
                ))}
              </select>
            </div>
          </CardContent>
        </Card>

        {canEditSettings && (
          <div className="flex justify-end">
            <Button type="submit" disabled={saving}>
              {saving ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Saving…
                </>
              ) : (
                'Save Business Profile'
              )}
            </Button>
          </div>
        )}
      </form>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Download className="size-4 text-primary" />
            Data Export (CSV)
          </CardTitle>
          <CardDescription>
            Download your CRM contacts or full conversation transcripts for backup or Tally/Excel reporting.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={handleExportContacts}
            disabled={exportingContacts}
          >
            {exportingContacts ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <Download className="size-4" />
            )}
            Export Contacts CSV
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={handleExportConversations}
            disabled={exportingChats}
          >
            {exportingChats ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <Download className="size-4" />
            )}
            Export Conversations CSV
          </Button>
        </CardContent>
      </Card>
    </section>
  );
}
