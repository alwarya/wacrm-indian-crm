'use client';

import { useEffect, useMemo, useState } from 'react';
import { CalendarClock, IndianRupee, QrCode, ShoppingBag } from 'lucide-react';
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
  return 'boutique';
}

interface CatalogueDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSendCard: (text: string) => void;
}

export function CatalogueDialog({
  open,
  onOpenChange,
  onSendCard,
}: CatalogueDialogProps) {
  const { account } = useAuth();
  const [sendingIdx, setSendingIdx] = useState<number | null>(null);

  const blueprint = useMemo(() => {
    const type = detectBusinessTypeFromBrowser(account?.name);
    return BUSINESS_BLUEPRINTS[type] ?? BUSINESS_BLUEPRINTS.boutique;
  }, [account?.name]);

  const businessName = account?.name || 'Our Shop';

  function handlePick(idx: number, product: { name: string; price: number }) {
    if (sendingIdx !== null) return;
    setSendingIdx(idx);
    const text = `🛍️ *${product.name}*\n💰 Price: ₹${product.price.toLocaleString('en-IN')}\n✨ Available at ${businessName}. Reply YES to book or ask for photos!`;
    onSendCard(text);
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
        <div className="space-y-2.5">
          {blueprint.products.map((product, idx) => (
            <div
              key={product.name}
              className="flex items-center justify-between gap-3 rounded-xl border border-border bg-muted/30 p-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-xl">
                  {blueprint.emoji}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-foreground">
                    {product.name}
                  </p>
                  <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    ₹{product.price.toLocaleString('en-IN')}
                  </p>
                </div>
              </div>
              <Button
                type="button"
                size="sm"
                disabled={sendingIdx !== null}
                onClick={() => handlePick(idx, product)}
              >
                Send Card
              </Button>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}

interface PaymentLinkDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  contactName: string;
  onSendPayment: (text: string) => void;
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
  const businessName = account?.name || 'WACRM Shop';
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
    onSendPayment(text);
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
  const [date, setDate] = useState('');
  const [time, setTime] = useState('11:00');
  const [purpose, setPurpose] = useState('Shop Visit / Trial');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (open && !date) {
      const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000);
      setDate(tomorrow.toISOString().slice(0, 10));
    }
  }, [open, date]);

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
