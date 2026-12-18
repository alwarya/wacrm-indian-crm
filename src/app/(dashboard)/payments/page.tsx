"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { CheckCircle2, IndianRupee, Loader2, MessageSquare, X } from "lucide-react";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { formatRupees } from "@/lib/invoices/gst";
import {
  PAYMENT_REQUEST_COLUMNS,
  daysSince,
  groupOutstanding,
  setPaymentStatus,
  type PaymentRequestRow,
  type PaymentStatus,
} from "@/lib/payments/requests";

/**
 * Who still owes: every payment link and sent invoice that hasn't been
 * marked paid, grouped by customer. One tap marks a payment paid (with
 * Undo). Customers who wrote "paid" or sent a payment screenshot are
 * listed first with a badge, because staff still need to check the money
 * arrived before tapping.
 */
export default function PaymentsPage() {
  const t = useTranslations("Payments");
  const { accountId, user } = useAuth();
  const [rows, setRows] = useState<PaymentRequestRow[] | null>(null);
  const [names, setNames] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!accountId) return;
    const supabase = createClient();
    const { data, error: fetchErr } = await supabase
      .from("payment_requests")
      .select(PAYMENT_REQUEST_COLUMNS)
      .eq("account_id", accountId)
      .eq("status", "pending")
      .order("created_at", { ascending: true })
      .limit(500);
    if (fetchErr) {
      setError(fetchErr.message);
      return;
    }
    const list = (data ?? []) as PaymentRequestRow[];
    const contactIds = [...new Set(list.flatMap((r) => (r.contact_id ? [r.contact_id] : [])))];
    if (contactIds.length > 0) {
      const { data: contacts } = await supabase
        .from("contacts")
        .select("id, name, phone")
        .eq("account_id", accountId)
        .in("id", contactIds);
      setNames(
        Object.fromEntries(
          (contacts ?? []).map((c) => [c.id, c.name?.trim() || c.phone || ""]),
        ),
      );
    }
    setError(null);
    setRows(list);
  }, [accountId]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, [load]);

  // Live: a payment recorded from a chat, or a customer saying "paid",
  // shows up without a refresh.
  useEffect(() => {
    if (!accountId) return;
    const supabase = createClient();
    const channel = supabase
      .channel(`payments-page:${accountId}`)
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "payment_requests", filter: `account_id=eq.${accountId}` },
        () => void load(),
      )
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
  }, [accountId, load]);

  const { groups, totalPaise } = useMemo(() => groupOutstanding(rows ?? []), [rows]);

  const changeStatus = useCallback(
    async (row: PaymentRequestRow, status: PaymentStatus) => {
      setBusyId(row.id);
      // Optimistic: drop it from the list straight away.
      setRows((prev) => prev?.filter((r) => r.id !== row.id) ?? prev);
      const supabase = createClient();
      const res = await setPaymentStatus(supabase, row.id, status, user?.id ?? null);
      setBusyId(null);
      if (res.error) {
        toast.error(t("updateFailed"));
        void load();
        return;
      }
      toast.success(status === "paid" ? t("markedPaid") : t("cancelled"), {
        action: {
          label: t("undo"),
          onClick: async () => {
            await setPaymentStatus(createClient(), row.id, "pending", null);
            void load();
          },
        },
      });
    },
    [load, t, user?.id],
  );

  if (error) {
    return (
      <div className="flex h-64 flex-col items-center justify-center gap-2">
        <p className="text-sm text-destructive">{t("loadFailed")}</p>
        <Button variant="outline" onClick={() => void load()}>
          {t("retry")}
        </Button>
      </div>
    );
  }

  if (rows === null) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-[28px] font-semibold tracking-tight text-primary">{t("title")}</h1>
          <p className="text-sm text-muted-foreground">{t("subtitle")}</p>
        </div>
        <div className="rounded-2xl border border-border bg-card px-4 py-3 text-right">
          <p className="text-xs text-muted-foreground">{t("totalOwed")}</p>
          <p className="text-2xl font-bold tabular-nums text-foreground">{formatRupees(totalPaise)}</p>
          <p className="text-xs text-muted-foreground">{t("customerCount", { count: groups.length })}</p>
        </div>
      </div>

      {groups.length === 0 ? (
        <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-border p-10 text-center">
          <CheckCircle2 className="h-8 w-8 text-emerald-600" />
          <p className="font-semibold">{t("emptyTitle")}</p>
          <p className="max-w-sm text-sm text-muted-foreground">{t("emptyBody")}</p>
        </div>
      ) : (
        <ul className="space-y-3">
          {groups.map((g) => {
            const name = (g.contactId && names[g.contactId]) || t("unknownCustomer");
            const days = daysSince(g.oldestAt);
            return (
              <li
                key={g.contactId ?? g.requests[0].id}
                className="rounded-2xl border border-border bg-card p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-foreground">{name}</p>
                    <p className="text-xs text-muted-foreground">
                      {days === 0 ? t("sinceToday") : t("sinceDays", { count: days })}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {g.customerSaysPaid ? (
                      <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                        {t("customerSaysPaid")}
                      </span>
                    ) : null}
                    <span className="text-lg font-bold tabular-nums">{formatRupees(g.totalPaise)}</span>
                  </div>
                </div>
                {g.customerSaysPaid ? (
                  <p className="mt-1 text-xs text-muted-foreground">{t("customerSaysPaidHint")}</p>
                ) : null}

                <ul className="mt-3 divide-y divide-border rounded-xl border border-border">
                  {g.requests.map((r) => (
                    <li key={r.id} className="flex flex-wrap items-center justify-between gap-2 px-3 py-2">
                      <div className="min-w-0 text-sm">
                        <span className="font-medium tabular-nums">
                          {formatRupees(Math.round(Number(r.amount) * 100))}
                        </span>
                        <span className="ml-2 text-muted-foreground">
                          {r.note || (r.source === "invoice" ? t("sourceInvoice") : t("sourceLink"))}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Button
                          type="button"
                          size="sm"
                          disabled={busyId === r.id}
                          onClick={() => void changeStatus(r, "paid")}
                          className="gap-1"
                        >
                          <IndianRupee className="h-3.5 w-3.5" />
                          {t("markPaid")}
                        </Button>
                        <Button
                          type="button"
                          size="sm"
                          variant="ghost"
                          disabled={busyId === r.id}
                          onClick={() => void changeStatus(r, "cancelled")}
                          aria-label={t("cancel")}
                          title={t("cancel")}
                        >
                          <X className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </li>
                  ))}
                </ul>

                {g.conversationId ? (
                  <Link
                    href={`/inbox?c=${g.conversationId}`}
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                  >
                    <MessageSquare className="h-3.5 w-3.5" />
                    {t("openChat")}
                  </Link>
                ) : null}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
