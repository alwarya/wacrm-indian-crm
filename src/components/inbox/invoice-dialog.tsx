'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { Loader2, Plus, Receipt, Send, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

import { useAuth } from '@/hooks/use-auth';
import { createClient } from '@/lib/supabase/client';
import {
  computeInvoice,
  formatRupees,
  type InvoiceKind,
  type InvoiceLineInput,
  type InvoiceTotals,
} from '@/lib/invoices/gst';
import { GST_STATES, gstinStateCode, isValidGstin, normalizeGstin } from '@/lib/invoices/states';
import { indiaMorningAfter } from '@/lib/invoices/follow-through';
import { GST_RATES, type ProductRow } from '@/components/settings/invoice-settings';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { displayMediaUrl } from '@/lib/storage/chat-media-url';

const FOLLOW_UP_CHOICES = [
  { days: 1, labelKey: 'followUpTomorrow' },
  { days: 3, labelKey: 'followUp3Days' },
  { days: 7, labelKey: 'followUpWeek' },
  { days: 0, labelKey: 'followUpNone' },
] as const;

const selectClass =
  'h-10 w-full rounded-[10px] border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2';

interface Seller {
  gstin: string | null;
  stateCode: string | null;
  configured: boolean;
}

interface Row {
  key: number;
  description: string;
  sku: string;
  hsnSac: string;
  unit: string;
  quantity: string;
  unitPrice: string;
  gstRate: string;
  discount: string;
  priceIncludesGst: boolean;
}

let rowKey = 0;
const blankRow = (): Row => ({
  key: ++rowKey,
  description: '',
  sku: '',
  hsnSac: '',
  unit: 'pcs',
  quantity: '1',
  unitPrice: '',
  gstRate: '18',
  discount: '',
  priceIncludesGst: false,
});

const toLine = (r: Row): InvoiceLineInput => ({
  description: r.description,
  sku: r.sku || null,
  hsnSac: r.hsnSac || null,
  unit: r.unit || 'pcs',
  quantity: Number(r.quantity),
  unitPrice: r.unitPrice === '' ? NaN : Number(r.unitPrice),
  gstRate: Number(r.gstRate),
  discount: r.discount === '' ? 0 : Number(r.discount),
  priceIncludesGst: r.priceIncludesGst,
});

export interface InvoiceDialogContact {
  name: string | null;
  phone: string | null;
  address: string | null;
  gstin?: string | null;
}

export function InvoiceDialog({
  open,
  onOpenChange,
  conversationId,
  contact,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  conversationId: string;
  contact: InvoiceDialogContact;
}) {
  const t = useTranslations('Invoices.dialog');
  const { accountId } = useAuth();
  const [loading, setLoading] = useState(false);
  const [seller, setSeller] = useState<Seller | null>(null);
  const [products, setProducts] = useState<ProductRow[]>([]);
  const [kind, setKind] = useState<InvoiceKind>('proforma');
  const [buyerName, setBuyerName] = useState('');
  const [buyerAddress, setBuyerAddress] = useState('');
  const [buyerGstin, setBuyerGstin] = useState('');
  const [buyerState, setBuyerState] = useState('');
  const [rows, setRows] = useState<Row[]>([blankRow()]);
  const [notes, setNotes] = useState('');
  // Quote chase: days until the follow-up (0 = none).
  const [followUpDays, setFollowUpDays] = useState<number>(1);
  const [saveToContact, setSaveToContact] = useState(true);
  const [sending, setSending] = useState(false);

  // Reset and load each time the dialog opens.
  useEffect(() => {
    if (!open) return;
    setBuyerName(contact.name ?? '');
    setBuyerAddress(contact.address ?? '');
    setBuyerGstin(contact.gstin ?? '');
    setBuyerState('');
    setRows([blankRow()]);
    setNotes('');
    setLoading(true);
    let cancelled = false;
    (async () => {
      const supabase = createClient();
      const [acct, prods] = await Promise.all([
        supabase
          .from('accounts')
          .select('gstin, invoice_state_code, invoice_legal_name, invoice_address')
          .eq('id', accountId ?? '')
          .maybeSingle(),
        supabase
          .from('products')
          .select('id, name, sku, hsn_sac, unit, unit_price, gst_rate, price_includes_gst')
          .eq('is_active', true)
          .order('name'),
      ]);
      if (cancelled) return;
      const a = (acct.data ?? {}) as Record<string, string | null>;
      const gstin = a.gstin ?? null;
      const stateCode = (gstin ? gstinStateCode(gstin) : null) ?? a.invoice_state_code ?? null;
      setSeller({
        gstin,
        stateCode,
        configured: !acct.error && !!(a.invoice_legal_name || a.invoice_address || gstin),
      });
      setKind(gstin ? 'tax_invoice' : 'invoice');
      setBuyerState(stateCode ?? '');
      setProducts((prods.data ?? []) as ProductRow[]);
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [open, accountId, contact.name, contact.address, contact.gstin]);

  const gstin = normalizeGstin(buyerGstin);
  const gstinError = gstin !== '' && !isValidGstin(gstin);
  const placeOfSupply = (!gstinError && gstinStateCode(gstin)) || buyerState || seller?.stateCode || '';
  const chargesGst = !!seller?.gstin;
  const intraState = !placeOfSupply || !seller?.stateCode || placeOfSupply === seller.stateCode;

  const totals: InvoiceTotals | null = useMemo(() => {
    try {
      return computeInvoice(rows.map(toLine), { chargesGst, intraState });
    } catch {
      return null;
    }
  }, [rows, chargesGst, intraState]);

  const updateRow = (key: number, patch: Partial<Row>) =>
    setRows((list) => list.map((r) => (r.key === key ? { ...r, ...patch } : r)));

  function addProduct(id: string) {
    const p = products.find((x) => x.id === id);
    if (!p) return;
    const row: Row = {
      key: ++rowKey,
      description: p.name,
      sku: p.sku ?? '',
      hsnSac: p.hsn_sac ?? '',
      unit: p.unit,
      quantity: '1',
      unitPrice: String(p.unit_price),
      gstRate: String(Number(p.gst_rate)),
      discount: '',
      priceIncludesGst: p.price_includes_gst,
    };
    // Replace the untouched starter row instead of leaving it blank.
    setRows((list) =>
      list.length === 1 && !list[0].description && !list[0].unitPrice ? [row] : [...list, row],
    );
  }

  async function send() {
    if (sending || !totals || gstinError) return;
    setSending(true);
    try {
      const res = await fetch('/api/invoices', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          conversation_id: conversationId,
          kind,
          buyer: {
            name: buyerName,
            address: buyerAddress,
            phone: contact.phone,
            gstin: gstin || null,
            state_code: buyerState || null,
          },
          place_of_supply_state_code: placeOfSupply || null,
          notes,
          save_buyer_to_contact: saveToContact,
          ...(kind === 'proforma'
            ? {
                follow_up_at:
                  followUpDays > 0 ? indiaMorningAfter(new Date(), followUpDays).toISOString() : null,
              }
            : {}),
          items: rows.map((r) => ({
            description: r.description,
            sku: r.sku || null,
            hsn_sac: r.hsnSac || null,
            unit: r.unit,
            quantity: Number(r.quantity),
            unit_price: Number(r.unitPrice),
            gst_rate: Number(r.gstRate),
            discount: r.discount === '' ? 0 : Number(r.discount),
            price_includes_gst: r.priceIncludesGst,
          })),
        }),
      });
      const body = (await res.json().catch(() => ({}))) as {
        error?: string;
        invoice_number?: string;
        pdf_url?: string;
        sent?: boolean;
        send_error?: { message: string } | null;
      };
      if (!res.ok) {
        toast.error(body.error || t('failed'));
        return;
      }
      const action = body.pdf_url
        ? { label: t('openPdf'), onClick: () => window.open(displayMediaUrl(body.pdf_url), '_blank', 'noopener') }
        : undefined;
      if (body.sent) {
        toast.success(t('sent', { number: body.invoice_number ?? '' }), { action });
      } else {
        toast.warning(
          t('savedNotSent', { number: body.invoice_number ?? '', reason: body.send_error?.message ?? '' }),
          { action, duration: 10000 },
        );
      }
      onOpenChange(false);
    } catch {
      toast.error(t('failed'));
    } finally {
      setSending(false);
    }
  }

  const kinds: InvoiceKind[] = chargesGst ? ['tax_invoice', 'proforma'] : ['invoice', 'proforma'];
  const kindLabel = (k: InvoiceKind) =>
    k === 'tax_invoice' ? t('kindTax') : k === 'invoice' ? t('kindInvoice') : t('kindProforma');

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Receipt className="h-4 w-4 text-primary" />
            {t('title')}
          </DialogTitle>
          <DialogDescription>{t('desc')}</DialogDescription>
        </DialogHeader>

        {loading || !seller ? (
          <div className="flex items-center justify-center gap-2 py-12 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" />
            {t('loading')}
          </div>
        ) : (
          <div className="space-y-6">
            {!seller.configured ? (
              <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-200">
                <p className="font-semibold">{t('setupTitle')}</p>
                <p className="mt-1">{t('setupDesc')}</p>
                <Link href="/settings?tab=invoices" className="mt-2 inline-block font-semibold underline">
                  {t('setupLink')}
                </Link>
              </div>
            ) : null}

            {/* Kind */}
            <div className="flex flex-wrap gap-2" role="radiogroup">
              {kinds.map((k) => (
                <button
                  key={k}
                  type="button"
                  role="radio"
                  aria-checked={kind === k}
                  onClick={() => setKind(k)}
                  className={
                    kind === k
                      ? 'rounded-[10px] border border-primary bg-primary/10 px-4 py-2 text-sm font-semibold text-primary'
                      : 'rounded-[10px] border border-border bg-background px-4 py-2 text-sm font-semibold text-muted-foreground hover:border-primary/50'
                  }
                >
                  {kindLabel(k)}
                </button>
              ))}
            </div>
            {kind === 'proforma' ? (
              <p className="-mt-4 text-xs text-muted-foreground">{t('kindProformaHint')}</p>
            ) : null}

            {/* Customer */}
            <section className="space-y-3">
              <h3 className="text-sm font-bold">{t('customer')}</h3>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <Label htmlFor="inv-buyer-name" className="mb-1.5 block text-xs font-semibold">
                    {t('name')}
                  </Label>
                  <Input
                    id="inv-buyer-name"
                    className="h-10"
                    value={buyerName}
                    maxLength={200}
                    onChange={(e) => setBuyerName(e.target.value)}
                  />
                </div>
                <div>
                  <Label className="mb-1.5 block text-xs font-semibold">{t('phone')}</Label>
                  <p className="flex h-10 items-center rounded-[10px] bg-muted px-3 text-sm tabular-nums text-muted-foreground">
                    {contact.phone ? formatPhone(contact.phone) : '—'}
                  </p>
                </div>
                <div className="sm:col-span-2">
                  <Label htmlFor="inv-buyer-address" className="mb-1.5 block text-xs font-semibold">
                    {t('address')}
                  </Label>
                  <Textarea
                    id="inv-buyer-address"
                    rows={2}
                    value={buyerAddress}
                    maxLength={500}
                    onChange={(e) => setBuyerAddress(e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="inv-buyer-gstin" className="mb-1.5 block text-xs font-semibold">
                    {t('gstin')}
                  </Label>
                  <Input
                    id="inv-buyer-gstin"
                    className="h-10 font-mono uppercase"
                    value={buyerGstin}
                    maxLength={20}
                    aria-invalid={gstinError}
                    onChange={(e) => setBuyerGstin(e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="inv-buyer-state" className="mb-1.5 block text-xs font-semibold">
                    {t('placeOfSupply')}
                  </Label>
                  <select
                    id="inv-buyer-state"
                    className={selectClass}
                    value={placeOfSupply}
                    disabled={!gstinError && !!gstinStateCode(gstin)}
                    onChange={(e) => setBuyerState(e.target.value)}
                  >
                    <option value="">—</option>
                    {GST_STATES.map((s) => (
                      <option key={s.code} value={s.code}>
                        {s.name} ({s.code})
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  className="h-4 w-4 accent-[var(--primary)]"
                  checked={saveToContact}
                  onChange={(e) => setSaveToContact(e.target.checked)}
                />
                {t('saveToContact')}
              </label>
            </section>

            {/* Items */}
            <section className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold">{t('items')}</h3>
                <div className="flex flex-wrap gap-2">
                  {products.length > 0 ? (
                    <select
                      aria-label={t('pickProduct')}
                      className={`${selectClass} w-auto min-w-[200px]`}
                      value=""
                      onChange={(e) => addProduct(e.target.value)}
                    >
                      <option value="">{t('pickProduct')}</option>
                      {products.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                          {p.sku ? ` (${p.sku})` : ''}
                        </option>
                      ))}
                    </select>
                  ) : null}
                  <Button
                    type="button"
                    variant="outline"
                    className="h-10"
                    onClick={() => setRows((list) => [...list, blankRow()])}
                  >
                    <Plus className="mr-1.5 h-4 w-4" />
                    {t('addCustomItem')}
                  </Button>
                </div>
              </div>

              <div className="space-y-3">
                {rows.map((r, i) => (
                  <div key={r.key} className="rounded-2xl border border-border bg-muted/30 p-3">
                    <div
                      className={
                        chargesGst
                          ? 'grid grid-cols-2 gap-2 sm:grid-cols-[minmax(0,1fr)_72px_104px_84px_96px_36px]'
                          : 'grid grid-cols-2 gap-2 sm:grid-cols-[minmax(0,1fr)_72px_104px_96px_36px]'
                      }
                    >
                      <Input
                        aria-label={`${t('description')} ${i + 1}`}
                        placeholder={t('description')}
                        className="col-span-2 h-10 sm:col-span-1"
                        value={r.description}
                        maxLength={300}
                        onChange={(e) => updateRow(r.key, { description: e.target.value })}
                      />
                      <Input
                        aria-label={t('qty')}
                        placeholder={t('qty')}
                        className="h-10 tabular-nums"
                        inputMode="decimal"
                        value={r.quantity}
                        onChange={(e) => updateRow(r.key, { quantity: e.target.value })}
                      />
                      <Input
                        aria-label={t('price')}
                        placeholder={t('price')}
                        className="h-10 tabular-nums"
                        inputMode="decimal"
                        value={r.unitPrice}
                        onChange={(e) => updateRow(r.key, { unitPrice: e.target.value })}
                      />
                      {chargesGst ? (
                        <select
                          aria-label={t('gst')}
                          className={selectClass}
                          value={r.gstRate}
                          onChange={(e) => updateRow(r.key, { gstRate: e.target.value })}
                        >
                          {GST_RATES.map((rate) => (
                            <option key={rate} value={String(rate)}>
                              {rate}%
                            </option>
                          ))}
                        </select>
                      ) : null}
                      <Input
                        aria-label={t('discount')}
                        placeholder={t('discount')}
                        className="h-10 tabular-nums"
                        inputMode="decimal"
                        value={r.discount}
                        onChange={(e) => updateRow(r.key, { discount: e.target.value })}
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        aria-label={t('remove')}
                        disabled={rows.length === 1}
                        className="h-10 w-9 text-destructive hover:text-destructive"
                        onClick={() => setRows((list) => list.filter((x) => x.key !== r.key))}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                      <span>
                        {[r.sku && `SKU ${r.sku}`, r.hsnSac && `HSN ${r.hsnSac}`].filter(Boolean).join(' · ')}
                      </span>
                      {chargesGst ? (
                        <label className="flex items-center gap-1.5">
                          <input
                            type="checkbox"
                            className="h-3.5 w-3.5 accent-[var(--primary)]"
                            checked={r.priceIncludesGst}
                            onChange={(e) => updateRow(r.key, { priceIncludesGst: e.target.checked })}
                          />
                          {t('inclusive')}
                        </label>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>
              {!chargesGst ? (
                <p className="text-xs text-muted-foreground">{t('noTaxWithoutGstin')}</p>
              ) : null}
            </section>

            {/* Notes + totals */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="inv-notes" className="mb-1.5 block text-xs font-semibold">
                  {t('notes')}
                </Label>
                <Textarea
                  id="inv-notes"
                  rows={4}
                  value={notes}
                  maxLength={1000}
                  placeholder={t('notesPlaceholder')}
                  onChange={(e) => setNotes(e.target.value)}
                />
                {kind === 'proforma' ? (
                  <div className="mt-3">
                    <p className="mb-1.5 text-xs font-semibold">{t('followUpLabel')}</p>
                    <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label={t('followUpLabel')}>
                      {FOLLOW_UP_CHOICES.map((c) => (
                        <button
                          key={c.days}
                          type="button"
                          role="radio"
                          aria-checked={followUpDays === c.days}
                          onClick={() => setFollowUpDays(c.days)}
                          className={
                            followUpDays === c.days
                              ? 'rounded-full border border-primary bg-primary/10 px-3 py-1 text-xs font-semibold text-primary'
                              : 'rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold text-muted-foreground hover:border-primary/50'
                          }
                        >
                          {t(c.labelKey)}
                        </button>
                      ))}
                    </div>
                    <p className="mt-1 text-[11px] text-muted-foreground">{t('followUpHint')}</p>
                  </div>
                ) : null}
              </div>
              <dl className="space-y-1.5 rounded-2xl border border-border p-4 text-sm tabular-nums">
                <TotalRow label={t('taxable')} value={totals ? formatRupees(totals.taxablePaise) : '—'} />
                {chargesGst && intraState ? (
                  <>
                    <TotalRow label={t('cgst')} value={totals ? formatRupees(totals.cgstPaise) : '—'} />
                    <TotalRow label={t('sgst')} value={totals ? formatRupees(totals.sgstPaise) : '—'} />
                  </>
                ) : null}
                {chargesGst && !intraState ? (
                  <TotalRow label={t('igst')} value={totals ? formatRupees(totals.igstPaise) : '—'} />
                ) : null}
                {totals && totals.roundOffPaise !== 0 ? (
                  <TotalRow label={t('roundOff')} value={formatRupees(totals.roundOffPaise)} />
                ) : null}
                <div className="mt-2 flex justify-between border-t border-border pt-2 text-base font-bold text-primary">
                  <dt>{t('total')}</dt>
                  <dd>{totals ? formatRupees(totals.grandTotalPaise) : '—'}</dd>
                </div>
              </dl>
            </div>
          </div>
        )}

        <DialogFooter>
          <Button
            type="button"
            className="h-11 px-6"
            disabled={loading || sending || !totals || gstinError || !buyerName.trim()}
            onClick={() => void send()}
          >
            {sending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
            {sending ? t('sending') : t('send')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/** "919765432109" → "+91 97654 32109"; other numbers just get a "+". */
function formatPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }
  return `+${digits}`;
}

function TotalRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <dt className="text-muted-foreground">{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}
