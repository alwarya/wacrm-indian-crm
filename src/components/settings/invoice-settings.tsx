'use client';

import { useCallback, useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Copy, Loader2, Package, Pencil, Plus, Receipt, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

import { useAuth } from '@/hooks/use-auth';
import { createClient } from '@/lib/supabase/client';
import { formatInvoiceNumber, financialYear } from '@/lib/invoices/gst';
import { GST_STATES, gstinStateCode, isValidGstin, normalizeGstin } from '@/lib/invoices/states';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { SettingsPanelHead } from './settings-panel-head';

export const GST_RATES = [0, 0.25, 3, 5, 12, 18, 28, 40];

const selectClass =
  'h-11 w-full rounded-[10px] border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60';

interface Details {
  invoice_legal_name: string;
  invoice_address: string;
  invoice_phone: string;
  invoice_email: string;
  gstin: string;
  invoice_state_code: string;
  invoice_prefix: string;
  invoice_bank_details: string;
  invoice_terms: string;
}

const EMPTY_DETAILS: Details = {
  invoice_legal_name: '',
  invoice_address: '',
  invoice_phone: '',
  invoice_email: '',
  gstin: '',
  invoice_state_code: '',
  invoice_prefix: 'INV',
  invoice_bank_details: '',
  invoice_terms: '',
};

export interface ProductRow {
  id: string;
  name: string;
  sku: string | null;
  hsn_sac: string | null;
  unit: string;
  unit_price: number;
  gst_rate: number;
  price_includes_gst: boolean;
}

const isMissingSchema = (message: string | undefined) =>
  !!message && /does not exist|schema cache|could not find/i.test(message);

export function InvoiceSettings() {
  const t = useTranslations('Invoices.settings');
  const { accountId, canEditSettings } = useAuth();
  const [details, setDetails] = useState<Details>(EMPTY_DETAILS);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [needsMigration, setNeedsMigration] = useState(false);

  useEffect(() => {
    if (!accountId) return;
    let cancelled = false;
    (async () => {
      const supabase = createClient();
      const { data, error } = await supabase
        .from('accounts')
        .select(
          'name, invoice_legal_name, invoice_address, invoice_phone, invoice_email, gstin, invoice_state_code, invoice_prefix, invoice_bank_details, invoice_terms',
        )
        .eq('id', accountId)
        .single();
      if (cancelled) return;
      if (error) {
        if (isMissingSchema(error.message)) setNeedsMigration(true);
        else toast.error(error.message);
      } else if (data) {
        const row = data as Record<string, string | null>;
        setDetails({
          invoice_legal_name: row.invoice_legal_name ?? row.name ?? '',
          invoice_address: row.invoice_address ?? '',
          invoice_phone: row.invoice_phone ?? '',
          invoice_email: row.invoice_email ?? '',
          gstin: row.gstin ?? '',
          invoice_state_code: row.invoice_state_code ?? '',
          invoice_prefix: row.invoice_prefix ?? 'INV',
          invoice_bank_details: row.invoice_bank_details ?? '',
          invoice_terms: row.invoice_terms ?? '',
        });
      }
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [accountId]);

  const set = (key: keyof Details) => (value: string) =>
    setDetails((d) => ({ ...d, [key]: value }));

  const gstin = normalizeGstin(details.gstin);
  const gstinError = gstin !== '' && !isValidGstin(gstin);
  const stateFromGstin = gstin && !gstinError ? gstinStateCode(gstin) : null;
  const prefix = details.invoice_prefix.trim().toUpperCase();
  const prefixError = !/^[A-Z0-9]{1,5}$/.test(prefix);
  const disabled = !canEditSettings || saving || loading || needsMigration;

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!accountId || disabled || gstinError || prefixError) return;
    setSaving(true);
    const clean = (v: string) => v.trim() || null;
    const supabase = createClient();
    const { error } = await supabase
      .from('accounts')
      .update({
        invoice_legal_name: clean(details.invoice_legal_name),
        invoice_address: clean(details.invoice_address),
        invoice_phone: clean(details.invoice_phone),
        invoice_email: clean(details.invoice_email),
        gstin: gstin || null,
        invoice_state_code: stateFromGstin ?? (details.invoice_state_code || null),
        invoice_prefix: prefix,
        invoice_bank_details: clean(details.invoice_bank_details),
        invoice_terms: clean(details.invoice_terms),
      })
      .eq('id', accountId);
    setSaving(false);
    if (error) {
      toast.error(`${t('saveFailed')}: ${error.message}`);
      return;
    }
    toast.success(t('saved'));
  }

  const example = formatInvoiceNumber(prefixError ? 'INV' : prefix, financialYear(new Date()), 1);

  return (
    <div className="space-y-6">
      <SettingsPanelHead title={t('title')} description={t('desc')} />

      {needsMigration ? (
        <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-200">
          {t('needsMigration')}
        </div>
      ) : null}

      <form
        onSubmit={handleSave}
        className="rounded-2xl border border-border bg-card p-6 shadow-sm"
      >
        <div className="mb-6 flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-primary/10 text-primary">
            <Receipt className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-foreground">{t('detailsTitle')}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{t('detailsDesc')}</p>
          </div>
        </div>

        {!canEditSettings ? (
          <p className="mb-4 text-sm text-muted-foreground">{t('adminOnly')}</p>
        ) : null}

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label={t('legalName')} htmlFor="inv-legal-name" className="sm:col-span-2">
            <Input
              id="inv-legal-name"
              className="h-11"
              value={details.invoice_legal_name}
              placeholder={t('legalNamePlaceholder')}
              maxLength={200}
              disabled={disabled}
              onChange={(e) => set('invoice_legal_name')(e.target.value)}
            />
          </Field>
          <Field label={t('address')} htmlFor="inv-address" className="sm:col-span-2">
            <Textarea
              id="inv-address"
              rows={2}
              value={details.invoice_address}
              placeholder={t('addressPlaceholder')}
              maxLength={500}
              disabled={disabled}
              onChange={(e) => set('invoice_address')(e.target.value)}
            />
          </Field>
          <Field label={t('phone')} htmlFor="inv-phone">
            <Input
              id="inv-phone"
              className="h-11"
              type="tel"
              value={details.invoice_phone}
              placeholder="+91 98765 43210"
              maxLength={40}
              disabled={disabled}
              onChange={(e) => set('invoice_phone')(e.target.value)}
            />
          </Field>
          <Field label={t('email')} htmlFor="inv-email">
            <Input
              id="inv-email"
              className="h-11"
              type="email"
              value={details.invoice_email}
              maxLength={200}
              disabled={disabled}
              onChange={(e) => set('invoice_email')(e.target.value)}
            />
          </Field>
          <Field
            label={t('gstin')}
            htmlFor="inv-gstin"
            hint={gstinError ? undefined : t('gstinHint')}
            error={gstinError ? t('gstinInvalid') : undefined}
          >
            <Input
              id="inv-gstin"
              className="h-11 font-mono uppercase tabular-nums"
              value={details.gstin}
              placeholder="27AAPFU0939F1ZV"
              maxLength={20}
              aria-invalid={gstinError}
              disabled={disabled}
              onChange={(e) => set('gstin')(e.target.value)}
            />
          </Field>
          <Field
            label={t('state')}
            htmlFor="inv-state"
            hint={stateFromGstin ? t('stateFromGstin') : undefined}
          >
            <select
              id="inv-state"
              className={selectClass}
              value={stateFromGstin ?? details.invoice_state_code}
              disabled={disabled || !!stateFromGstin}
              onChange={(e) => set('invoice_state_code')(e.target.value)}
            >
              <option value="">{t('statePlaceholder')}</option>
              {GST_STATES.map((s) => (
                <option key={s.code} value={s.code}>
                  {s.name} ({s.code})
                </option>
              ))}
            </select>
          </Field>
          <Field
            label={t('prefix')}
            htmlFor="inv-prefix"
            hint={prefixError ? undefined : t('prefixHint', { example })}
            error={prefixError ? t('prefixInvalid') : undefined}
          >
            <Input
              id="inv-prefix"
              className="h-11 uppercase"
              value={details.invoice_prefix}
              maxLength={5}
              aria-invalid={prefixError}
              disabled={disabled}
              onChange={(e) => set('invoice_prefix')(e.target.value)}
            />
          </Field>
          <Field label={t('bankDetails')} htmlFor="inv-bank" hint={t('upiNote')} className="sm:col-span-2">
            <Textarea
              id="inv-bank"
              rows={2}
              value={details.invoice_bank_details}
              placeholder={t('bankDetailsPlaceholder')}
              maxLength={500}
              disabled={disabled}
              onChange={(e) => set('invoice_bank_details')(e.target.value)}
            />
          </Field>
          <Field label={t('terms')} htmlFor="inv-terms" className="sm:col-span-2">
            <Textarea
              id="inv-terms"
              rows={3}
              value={details.invoice_terms}
              placeholder={t('termsPlaceholder')}
              maxLength={1000}
              disabled={disabled}
              onChange={(e) => set('invoice_terms')(e.target.value)}
            />
          </Field>
        </div>

        {canEditSettings ? (
          <div className="mt-6 flex justify-end">
            <Button type="submit" className="h-11 px-6" disabled={disabled || gstinError || prefixError}>
              {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              {saving ? t('saving') : t('save')}
            </Button>
          </div>
        ) : null}
      </form>

      {needsMigration ? null : <ProductsCard canEdit={canEditSettings} accountId={accountId} />}
    </div>
  );
}

function Field({
  label,
  htmlFor,
  hint,
  error,
  className,
  children,
}: {
  label: string;
  htmlFor: string;
  hint?: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <Label htmlFor={htmlFor} className="mb-2 block text-sm font-semibold">
        {label}
      </Label>
      {children}
      {error ? (
        <p className="mt-1.5 text-xs text-destructive">{error}</p>
      ) : hint ? (
        <p className="mt-1.5 text-xs text-muted-foreground">{hint}</p>
      ) : null}
    </div>
  );
}

const formatPrice = (n: number) =>
  `₹${Number(n).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

async function fetchProducts(): Promise<ProductRow[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from('products')
    .select('id, name, sku, hsn_sac, unit, unit_price, gst_rate, price_includes_gst')
    .eq('is_active', true)
    .order('name');
  if (error) toast.error(error.message);
  return (data ?? []) as ProductRow[];
}

function ProductsCard({ canEdit, accountId }: { canEdit: boolean; accountId: string | null }) {
  const t = useTranslations('Invoices.products');
  const [products, setProducts] = useState<ProductRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<ProductRow | 'new' | null>(null);
  // Product whose details pre-fill a new one (the row's Duplicate button).
  const [copySource, setCopySource] = useState<ProductRow | null>(null);
  const openNew = (source: ProductRow | null = null) => {
    setCopySource(source);
    setEditing('new');
  };

  const load = useCallback(() => fetchProducts().then((rows) => {
    setProducts(rows);
    setLoading(false);
  }), []);

  useEffect(() => {
    let cancelled = false;
    fetchProducts().then((rows) => {
      if (cancelled) return;
      setProducts(rows);
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  async function remove(p: ProductRow) {
    if (!window.confirm(t('deleteConfirm', { name: p.name }))) return;
    const supabase = createClient();
    // Soft delete: keeps the row for history; it just stops being offered.
    const { error } = await supabase.from('products').update({ is_active: false }).eq('id', p.id);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success(t('deleted'));
    setProducts((list) => list.filter((x) => x.id !== p.id));
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-primary/10 text-primary">
            <Package className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-foreground">{t('title')}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{t('desc')}</p>
          </div>
        </div>
        {canEdit ? (
          <Button className="h-10 shrink-0" onClick={() => openNew()}>
            <Plus className="mr-2 h-4 w-4" />
            {t('add')}
          </Button>
        ) : null}
      </div>

      {loading ? (
        <div className="flex justify-center py-10">
          <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
        </div>
      ) : products.length === 0 ? (
        <div className="flex flex-col items-center py-10 text-center">
          <Package className="h-12 w-12 text-muted-foreground/50" />
          <p className="mt-3 text-base font-semibold">{t('emptyTitle')}</p>
          <p className="mt-1 max-w-sm text-sm text-muted-foreground">{t('emptyDesc')}</p>
          {canEdit ? (
            <Button className="mt-4 h-10" onClick={() => openNew()}>
              <Plus className="mr-2 h-4 w-4" />
              {t('add')}
            </Button>
          ) : null}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full min-w-[560px] text-sm">
            <thead>
              <tr className="bg-primary text-left text-[13px] font-semibold uppercase tracking-wide text-primary-foreground">
                <th className="px-4 py-3">{t('colName')}</th>
                <th className="px-4 py-3">{t('colSku')}</th>
                <th className="px-4 py-3">{t('colHsn')}</th>
                <th className="px-4 py-3 text-right">{t('colPrice')}</th>
                <th className="px-4 py-3 text-right">{t('colGst')}</th>
                {canEdit ? <th className="px-4 py-3 text-right">{t('colActions')}</th> : null}
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-t border-border">
                  <td className="px-4 py-3 font-medium">{p.name}</td>
                  <td className="px-4 py-3 text-muted-foreground">{p.sku || '—'}</td>
                  <td className="px-4 py-3 tabular-nums text-muted-foreground">{p.hsn_sac || '—'}</td>
                  <td className="px-4 py-3 text-right tabular-nums">
                    {formatPrice(p.unit_price)}
                    <span className="ml-1 text-xs text-muted-foreground">/{p.unit}</span>
                    {p.price_includes_gst ? (
                      <span className="block text-xs text-muted-foreground">{t('inclusive')}</span>
                    ) : null}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums">{Number(p.gst_rate)}%</td>
                  {canEdit ? (
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          aria-label={t('edit')}
                          onClick={() => setEditing(p)}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          aria-label={t('duplicate')}
                          title={t('duplicate')}
                          onClick={() => openNew(p)}
                        >
                          <Copy className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          aria-label={t('delete')}
                          className="text-destructive hover:text-destructive"
                          onClick={() => void remove(p)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  ) : null}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ProductDialog
        // Remount per product so the form starts from that product's values.
        key={
          editing === null
            ? 'closed'
            : editing === 'new'
              ? `new-${copySource?.id ?? ''}`
              : editing.id
        }
        product={editing}
        products={products}
        copySource={copySource}
        accountId={accountId}
        onClose={() => setEditing(null)}
        onSaved={() => {
          setEditing(null);
          void load();
        }}
      />
    </div>
  );
}

type ProductForm = {
  name: string;
  sku: string;
  hsn_sac: string;
  unit: string;
  unit_price: string;
  gst_rate: string;
  price_includes_gst: boolean;
};

const BLANK_FORM: ProductForm = {
  name: '',
  sku: '',
  hsn_sac: '',
  unit: 'pcs',
  unit_price: '',
  gst_rate: '18',
  price_includes_gst: false,
};

function formFromProduct(p: ProductRow): ProductForm {
  return {
    name: p.name,
    sku: p.sku ?? '',
    hsn_sac: p.hsn_sac ?? '',
    unit: p.unit,
    unit_price: String(p.unit_price),
    gst_rate: String(Number(p.gst_rate)),
    price_includes_gst: p.price_includes_gst,
  };
}

function ProductDialog({
  product,
  products,
  copySource,
  accountId,
  onClose,
  onSaved,
}: {
  product: ProductRow | 'new' | null;
  /** Existing products, offered as a starting point for a new one. */
  products: ProductRow[];
  /** Pre-fill a new product from this one (Duplicate). */
  copySource: ProductRow | null;
  accountId: string | null;
  onClose: () => void;
  onSaved: () => void;
}) {
  const t = useTranslations('Invoices.products');
  const isNew = product === 'new';
  const [form, setForm] = useState<ProductForm>(() =>
    product && product !== 'new'
      ? formFromProduct(product)
      : copySource
        ? formFromProduct(copySource)
        : BLANK_FORM,
  );
  // Which product the new one's details were copied from ('' = blank).
  const [copiedFromId, setCopiedFromId] = useState(isNew && copySource ? copySource.id : '');
  const copiedFrom = products.find((p) => p.id === copiedFromId) ?? null;

  function copyFrom(id: string) {
    setCopiedFromId(id);
    const source = products.find((p) => p.id === id);
    setForm(source ? formFromProduct(source) : BLANK_FORM);
    // Straight to the name: it is the field that always changes.
    requestAnimationFrame(() => {
      const el = document.getElementById('prod-name') as HTMLInputElement | null;
      el?.focus();
      el?.select();
    });
  }
  const [saving, setSaving] = useState(false);

  const price = Number(form.unit_price);
  const priceError = form.unit_price !== '' && (!Number.isFinite(price) || price < 0);
  const hsnError = form.hsn_sac !== '' && !/^[0-9]{4,8}$/.test(form.hsn_sac.trim());

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!accountId || saving) return;
    if (!form.name.trim()) {
      toast.error(t('nameRequired'));
      return;
    }
    if (form.unit_price === '' || priceError) {
      toast.error(t('priceInvalid'));
      return;
    }
    if (hsnError) return;
    // SKUs are unique per account; catch a copied SKU before the round trip.
    const sku = form.sku.trim();
    const editingId = product && product !== 'new' ? product.id : null;
    if (sku && products.some((p) => p.sku === sku && p.id !== editingId)) {
      toast.error(t('skuTaken'));
      document.getElementById('prod-sku')?.focus();
      return;
    }
    setSaving(true);
    const row = {
      name: form.name.trim(),
      sku: form.sku.trim() || null,
      hsn_sac: form.hsn_sac.trim() || null,
      unit: form.unit.trim() || 'pcs',
      unit_price: Math.round(price * 100) / 100,
      gst_rate: Number(form.gst_rate),
      price_includes_gst: form.price_includes_gst,
      updated_at: new Date().toISOString(),
    };
    const supabase = createClient();
    const { error } =
      product && product !== 'new'
        ? await supabase.from('products').update(row).eq('id', product.id)
        : await supabase.from('products').insert({ ...row, account_id: accountId, is_active: true });
    setSaving(false);
    if (error) {
      toast.error(error.code === '23505' ? t('skuTaken') : error.message);
      return;
    }
    toast.success(t('savedProduct'));
    onSaved();
  }

  return (
    <Dialog open={product !== null} onOpenChange={(open) => (!open ? onClose() : undefined)}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{product === 'new' ? t('dialogAdd') : t('dialogEdit')}</DialogTitle>
        </DialogHeader>
        <form onSubmit={save} className="space-y-4">
          {isNew && products.length > 0 ? (
            <Field
              label={t('copyFrom')}
              htmlFor="prod-copy-from"
              hint={copiedFrom ? t('copiedHint', { name: copiedFrom.name }) : t('copyFromHint')}
            >
              <select
                id="prod-copy-from"
                className={selectClass}
                value={copiedFromId}
                onChange={(e) => copyFrom(e.target.value)}
              >
                <option value="">{t('copyFromNone')}</option>
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                    {p.sku ? ` (${p.sku})` : ''}
                  </option>
                ))}
              </select>
            </Field>
          ) : null}
          <Field label={t('name')} htmlFor="prod-name">
            <Input
              id="prod-name"
              className="h-11"
              value={form.name}
              placeholder={t('namePlaceholder')}
              maxLength={200}
              autoFocus
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label={t('sku')} htmlFor="prod-sku">
              <Input
                id="prod-sku"
                className="h-11"
                value={form.sku}
                maxLength={40}
                onChange={(e) => setForm((f) => ({ ...f, sku: e.target.value }))}
              />
            </Field>
            <Field label={t('hsn')} htmlFor="prod-hsn" error={hsnError ? t('hsnInvalid') : undefined}>
              <Input
                id="prod-hsn"
                className="h-11 tabular-nums"
                inputMode="numeric"
                value={form.hsn_sac}
                maxLength={8}
                aria-invalid={hsnError}
                onChange={(e) => setForm((f) => ({ ...f, hsn_sac: e.target.value }))}
              />
            </Field>
            <Field label={t('price')} htmlFor="prod-price" error={priceError ? t('priceInvalid') : undefined}>
              <Input
                id="prod-price"
                className="h-11 tabular-nums"
                inputMode="decimal"
                value={form.unit_price}
                placeholder="2495"
                aria-invalid={priceError}
                onChange={(e) => setForm((f) => ({ ...f, unit_price: e.target.value }))}
              />
            </Field>
            <Field label={t('unit')} htmlFor="prod-unit">
              <Input
                id="prod-unit"
                className="h-11"
                value={form.unit}
                maxLength={12}
                onChange={(e) => setForm((f) => ({ ...f, unit: e.target.value }))}
              />
            </Field>
            <Field label={t('gstRate')} htmlFor="prod-gst">
              <select
                id="prod-gst"
                className={selectClass}
                value={form.gst_rate}
                onChange={(e) => setForm((f) => ({ ...f, gst_rate: e.target.value }))}
              >
                {GST_RATES.map((r) => (
                  <option key={r} value={String(r)}>
                    {r}%
                  </option>
                ))}
              </select>
            </Field>
            <label className="mt-7 flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                className="h-4 w-4 accent-[var(--primary)]"
                checked={form.price_includes_gst}
                onChange={(e) => setForm((f) => ({ ...f, price_includes_gst: e.target.checked }))}
              />
              {t('priceIncludesGst')}
            </label>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" className="h-11" onClick={onClose}>
              {t('cancel')}
            </Button>
            <Button type="submit" className="h-11" disabled={saving}>
              {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              {t('saveProduct')}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
