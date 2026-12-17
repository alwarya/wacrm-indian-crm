'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { CalendarClock, IndianRupee, Loader2, Package, QrCode, ShoppingBag } from 'lucide-react';
import { toast } from 'sonner';
import { createClient } from '@/lib/supabase/client';
import { useAuth } from '@/hooks/use-auth';
import { isDemoModeBrowser } from '@/lib/demo/mode';
import { buildUpiLink, isValidUpiId, normalizeUpiId } from '@/lib/upi';
import {
  BUSINESS_BLUEPRINTS,
} from '@/lib/demo/custom-business';
import {
  decodeCustomDemoConfig,
  DEMO_BUSINESS_COOKIE_NAME,
  type DemoBusinessType,
} from '@/lib/demo/mode';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

function detectBusinessTypeFromBrowser(accountName?: string | null): DemoBusinessType {
  if (typeof document !== 'undefined') {
    for (const part of document.cookie.split(';')) {
      const [k, v] = part.trim().split('=');
      if (k === DEMO_BUSINESS_COOKIE_NAME && v) {
        const cfg = decodeCustomDemoConfig(v);
        if (cfg?.businessType) return cfg.businessType;
      }
    }
  }
  const lower = (accountName || '').toLowerCase();
  if (lower.includes('boutique') || lower.includes('saree') || lower.includes('lehenga')) return 'boutique';
  if (lower.includes('cake') || lower.includes('bakery')) return 'bakery';
  if (lower.includes('class') || lower.includes('academy') || lower.includes('coach')) return 'coaching';
  if (lower.includes('salon') || lower.includes('parlour')) return 'salon';
  if (lower.includes('clinic') || lower.includes('dental')) return 'clinic';
  if (lower.includes('jewel')) return 'jewellery';
  if (lower.includes('gym') || lower.includes('fit')) return 'gym';
  if (lower.includes('hotel') || lower.includes('restaur') || lower.includes('biryani')) return 'restaurant';
  if (lower.includes('mobile') || lower.includes('phone')) return 'mobile_shop';
  if (lower.includes('estate') || lower.includes('property')) return 'real_estate';
  if (lower.includes('agro') || lower.includes('krishi') || lower.includes('seed') || lower.includes('fertili')) return 'agro';
  if (lower.includes('print') || lower.includes('flex') || lower.includes('graphics')) return 'printing';
  return 'boutique';
}

interface CatalogueDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSendCard: (text: string) => void;
}

interface CatalogueItem {
  key: string;
  name: string;
  /** Rupees. */
  price: number;
  /** Shown after the price, e.g. "+ 18% GST"; empty for demo items. */
  taxNote: string;
  sku: string | null;
}

/** Text of the product card sent in the chat. */
export function catalogueCardText(item: CatalogueItem, businessName: string): string {
  const price = `₹${item.price.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;
  return `🛍️ *${item.name}*\n💰 Price: ${price}${item.taxNote ? ` (${item.taxNote})` : ''}\n✨ Available at ${businessName}. Reply YES to book or ask for photos!`;
}

export function CatalogueDialog({
  open,
  onOpenChange,
  onSendCard,
}: CatalogueDialogProps) {
  const t = useTranslations('Invoices.catalogue');
  const { account, accountId, isDemoMode } = useAuth();
  const demo = isDemoMode || isDemoModeBrowser();
  const [sendingIdx, setSendingIdx] = useState<number | null>(null);
  // Real products (Settings → Invoices & products); null while loading.
  const [products, setProducts] = useState<CatalogueItem[] | null>(null);

  const blueprint = useMemo(() => {
    const type = detectBusinessTypeFromBrowser(account?.name);
    return BUSINESS_BLUEPRINTS[type] ?? BUSINESS_BLUEPRINTS.boutique;
  }, [account?.name]);

  // A real account sends its own products. The sample products below
  // belong to Demo Mode only: sent from a real account they put made-up
  // items and prices in front of customers (and into the AI's context).
  useEffect(() => {
    if (!open || demo || !accountId) return;
    let cancelled = false;
    createClient()
      .from('products')
      .select('id, name, sku, unit_price, gst_rate, price_includes_gst')
      .eq('account_id', accountId)
      .eq('is_active', true)
      .order('name')
      .then(({ data }) => {
        if (cancelled) return;
        const rows = (data ?? []) as {
          id: string;
          name: string;
          sku: string | null;
          unit_price: number | string;
          gst_rate: number | string;
          price_includes_gst: boolean;
        }[];
        setProducts(
          rows.map((r) => {
            const rate = Number(r.gst_rate);
            return {
              key: r.id,
              name: r.name,
              price: Number(r.unit_price),
              sku: r.sku,
              taxNote: rate === 0 ? '' : r.price_includes_gst ? `incl. ${rate}% GST` : `+ ${rate}% GST`,
            };
          }),
        );
      });
    return () => {
      cancelled = true;
    };
  }, [open, demo, accountId]);

  const items: CatalogueItem[] | null = demo
    ? blueprint.products.map((p) => ({ key: p.name, name: p.name, price: p.price, taxNote: '', sku: null }))
    : products;

  const businessName = account?.name || 'Our Shop';

  function handlePick(idx: number, item: CatalogueItem) {
    if (sendingIdx !== null) return;
    setSendingIdx(idx);
    onSendCard(catalogueCardText(item, businessName));
    onOpenChange(false);
    setSendingIdx(null);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <ShoppingBag className="h-4 w-4 text-primary" />
            Send Product Catalogue Card
          </DialogTitle>
          <DialogDescription>
            Pick a product to send with price &amp; details in WhatsApp chat.
          </DialogDescription>
        </DialogHeader>
        {items === null ? (
          <div className="flex items-center justify-center gap-2 py-8 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" />
            {t('loading')}
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-col items-center py-6 text-center">
            <Package className="h-10 w-10 text-muted-foreground/50" />
            <p className="mt-3 text-sm font-semibold">{t('emptyTitle')}</p>
            <p className="mt-1 text-sm text-muted-foreground">{t('emptyDesc')}</p>
            <Link
              href="/settings?tab=invoices"
              className="mt-3 text-sm font-semibold text-primary underline"
              onClick={() => onOpenChange(false)}
            >
              {t('addProducts')}
            </Link>
          </div>
        ) : (
          <div className="max-h-[60vh] space-y-2.5 overflow-y-auto">
            {items.map((item, idx) => (
              <div
                key={item.key}
                className="flex items-center justify-between gap-3 rounded-xl border border-border bg-muted/30 p-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-xl">
                    {demo ? blueprint.emoji : <Package className="h-5 w-5 text-primary" />}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-foreground">
                      {item.name}
                    </p>
                    <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                      ₹{item.price.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
                      {item.taxNote ? (
                        <span className="ml-1 font-normal text-muted-foreground">{item.taxNote}</span>
                      ) : null}
                    </p>
                  </div>
                </div>
                <Button
                  type="button"
                  size="sm"
                  disabled={sendingIdx !== null}
                  onClick={() => handlePick(idx, item)}
                >
                  Send Card
                </Button>
              </div>
            ))}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

interface PaymentLinkDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  contactName: string;
  onSendPayment: (
    text: string,
    details: { amount: number; note: string; alreadyPaid: boolean },
  ) => void;
}

export function PaymentLinkDialog({
  open,
  onOpenChange,
  contactName,
  onSendPayment,
}: PaymentLinkDialogProps) {
  const { account } = useAuth();
  const [amount, setAmount] = useState('18500');
  const [note, setNote] = useState('Order Booking');
  const [status, setStatus] = useState<'Pending' | 'Paid'>('Pending');
  const [submitting, setSubmitting] = useState(false);

  const numericAmount = Math.max(1, Number(amount) || 0);
  const businessName = account?.name || 'FolloUp Shop';
  // Demo Mode keeps working without setup; live mode requires the business's
  // own UPI ID so payments never go to a placeholder address.
  const configuredUpi = normalizeUpiId(account?.upi_id);
  const upiId =
    configuredUpi || (isDemoModeBrowser() ? 'demoshop@okhdfcbank' : '');
  const upiReady = isValidUpiId(upiId);
  const upiLink = upiReady
    ? buildUpiLink({ upiId, payeeName: businessName, amount: numericAmount, note })
    : '';

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting || numericAmount <= 0 || !upiReady) return;
    setSubmitting(true);
    const badge = status === 'Paid' ? '✅ Paid' : '⏳ Pending';
    const text = `💳 *UPI Payment Link — ${businessName}*\n👤 Customer: ${contactName}\n💰 Amount: ₹${numericAmount.toLocaleString('en-IN')}\n📝 For: ${note || 'Order'}\n📌 Status: ${badge}\n🔗 Pay via GPay / PhonePe / Paytm: ${upiLink}`;
    onSendPayment(text, { amount: numericAmount, note, alreadyPaid: status === 'Paid' });
    onOpenChange(false);
    setSubmitting(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <IndianRupee className="h-4 w-4 text-emerald-600" />
            Send UPI Payment Link / QR
          </DialogTitle>
          <DialogDescription>
            Generate a UPI payment link &amp; QR for {contactName}.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <Label htmlFor="upi-amount" className="text-xs">
                Amount (₹)
              </Label>
              <Input
                id="upi-amount"
                type="number"
                min={1}
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="upi-status" className="text-xs">
                Payment Status
              </Label>
              <select
                id="upi-status"
                value={status}
                onChange={(e) => setStatus(e.target.value as 'Pending' | 'Paid')}
                className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm"
              >
                <option value="Pending">⏳ Pending</option>
                <option value="Paid">✅ Paid</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <Label htmlFor="upi-note" className="text-xs">
              Note / Item
            </Label>
            <Input
              id="upi-note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g. Bridal Lehenga Advance"
            />
          </div>

          {!upiReady && (
            <div className="rounded-xl border border-orange-500/40 bg-orange-500/10 p-3 text-xs text-orange-700 dark:text-orange-300">
              ⚠️ Pehle apna UPI ID set karo — Settings → Business → <b>UPI ID</b>.
              Bina UPI ID ke payment link nahi bhej sakte.
            </div>
          )}

          <div className="flex items-center gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-3">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-border bg-white text-slate-900">
              <QrCode className="h-9 w-9" />
            </div>
            <div className="min-w-0 flex-1 text-xs">
              <p className="font-semibold text-foreground">
                ₹{numericAmount.toLocaleString('en-IN')} • UPI QR Ready
              </p>
              <p className="truncate text-muted-foreground">
                {upiReady ? `Pay to: ${upiId}` : 'UPI ID not set'}
              </p>
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={submitting || !upiReady} className="bg-emerald-600 text-white hover:bg-emerald-700">
              Send Payment Link
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

interface AppointmentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  contactId: string;
  contactName: string;
  onSendAppointment: (text: string) => void;
}

export function AppointmentDialog({
  open,
  onOpenChange,
  contactId,
  contactName,
  onSendAppointment,
}: AppointmentDialogProps) {
  const { accountId, account, user } = useAuth();
  // Default to tomorrow (IST-agnostic ISO date) once, when the dialog mounts.
  const [date, setDate] = useState(() =>
    new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
  );
  const [time, setTime] = useState('11:00');
  const [purpose, setPurpose] = useState('Shop Visit / Trial');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting || !date || !time) return;
    setSubmitting(true);

    const apptDate = new Date(`${date}T${time}:00+05:30`);
    const oneDayBefore = new Date(apptDate.getTime() - 24 * 60 * 60 * 1000).toISOString();
    const twoHoursBefore = new Date(apptDate.getTime() - 2 * 60 * 60 * 1000).toISOString();
    const businessName = account?.name || 'Our Shop';

    const text = `📅 *Appointment Confirmed — ${businessName}*\n👤 ${contactName}\n🗓️ Date: ${date} at ${time} IST\n📌 Purpose: ${purpose}\n🙏 Reminders set 1 day & 2 hours before. See you soon!`;
    onSendAppointment(text);
    onOpenChange(false);
    setSubmitting(false);

    // Auto-create 2 follow-up reminder tasks in background
    if (accountId) {
      const supabase = createClient();
      void Promise.all([
        supabase.from('follow_up_tasks').insert({
          account_id: accountId,
          contact_id: contactId,
          assigned_to: user?.id ?? null,
          title: `1-day reminder: ${contactName} (${purpose})`,
          due_at: oneDayBefore,
          status: 'open',
          created_by: user?.id ?? null,
        }),
        supabase.from('follow_up_tasks').insert({
          account_id: accountId,
          contact_id: contactId,
          assigned_to: user?.id ?? null,
          title: `2-hour reminder: ${contactName} (${purpose})`,
          due_at: twoHoursBefore,
          status: 'open',
          created_by: user?.id ?? null,
        }),
      ]).then(
        () => toast.success('2 follow-up reminders auto-created (1 day & 2h before)'),
        () => undefined,
      );
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <CalendarClock className="h-4 w-4 text-primary" />
            Book Appointment &amp; Auto-Reminders
          </DialogTitle>
          <DialogDescription>
            Sends confirmation to {contactName} and creates reminders 1 day &amp; 2 hours before.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <Label htmlFor="appt-date" className="text-xs">
                Date
              </Label>
              <Input
                id="appt-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="appt-time" className="text-xs">
                Time (IST)
              </Label>
              <Input
                id="appt-time"
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-1">
            <Label htmlFor="appt-purpose" className="text-xs">
              Purpose
            </Label>
            <Input
              id="appt-purpose"
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              placeholder="e.g. Lehenga Trial / Coaching Demo"
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={submitting}>
              Send Confirmation
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
