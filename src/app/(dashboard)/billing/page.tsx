"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Check, CreditCard, ExternalLink, Loader2, Plus } from "lucide-react";
import { useFormatter, useTranslations } from "next-intl";
import { toast } from "sonner";

import type { BillingSummary, PaymentRow } from "@/app/api/billing/route";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { CREDIT_PACKS, TERM_MONTHS, priceItem, termPriceInr, type PurchasableItem } from "@/lib/billing/catalogue";
import { CheckoutError, confirmPhonePeReturn, startCheckout } from "@/lib/billing/checkout-client";
import { CREDIT_PRICE_INR, CYCLES, PLANS, type BillingCycle, type Plan, type PlanId } from "@/lib/billing/plans";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

const CARD = "rounded-2xl border border-border bg-card shadow-[0_1px_3px_rgba(3,62,46,0.06),0_4px_16px_rgba(3,62,46,0.05)]";
const TABS = ["choose", "recharge", "invoices", "history"] as const;
const PLAN_RANK: Record<PlanId, number> = { starter: 0, pro: 1, enterprise: 2 };
const OUTLINE_CTA =
  "inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-primary bg-card text-[15px] font-semibold text-primary transition-colors hover:bg-primary-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-60";
const DISABLED_CTA = "h-12 w-full cursor-not-allowed rounded-lg border border-border bg-[#e9ecec] text-[15px] font-semibold text-[#9aa5a0]";

export default function BillingPage() {
  const t = useTranslations("Billing");
  const format = useFormatter();
  const [cycle, setCycle] = useState<BillingCycle>("monthly");
  const [tab, setTab] = useState<(typeof TABS)[number]>("choose");
  const [sent, setSent] = useState<number | null>(null);
  const [summary, setSummary] = useState<BillingSummary | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [rechargeOpen, setRechargeOpen] = useState(false);

  const loadSummary = useCallback(async () => {
    const res = await fetch("/api/billing").catch(() => null);
    const body = res?.ok ? ((await res.json().catch(() => null)) as BillingSummary | null) : null;
    if (body) setSummary(body);
  }, []);

  useEffect(() => {
    const start = new Date();
    start.setDate(1);
    start.setHours(0, 0, 0, 0);
    let cancelled = false;
    createClient()
      .from("messages")
      .select("id", { count: "exact", head: true })
      .in("sender_type", ["agent", "bot"])
      .gte("created_at", start.toISOString())
      .then(({ count, error }) => {
        if (!cancelled) setSent(error ? null : (count ?? 0));
      });
    fetch("/api/billing")
      .then((r) => (r.ok ? r.json() : null))
      .then((body) => {
        if (!cancelled && body) setSummary(body);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const inr = (n: number) => format.number(n, { style: "currency", currency: "INR", maximumFractionDigits: 0 });
  const date = (iso: string) => format.dateTime(new Date(iso), { dateStyle: "medium" });
  const enabled = summary?.paymentsEnabled ?? false;
  const currentPlan: PlanId = summary?.plan ?? "starter";
  const features = ["feat1", "feat2", "feat3", "feat4", "feat5"] as const;

  // Back from PhonePe's checkout page: /billing?phonepe_order=…
  useEffect(() => {
    const url = new URL(window.location.href);
    const orderId = url.searchParams.get("phonepe_order");
    if (!orderId) return;
    url.searchParams.delete("phonepe_order");
    window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    // Runs once per page load (the URL no longer has the order after this).
    void (async () => {
      // UPI can take a few seconds to settle; check a few times before
      // leaving it to the webhook.
      let outcome = await confirmPhonePeReturn(orderId);
      for (let i = 0; i < 4 && outcome === "pending"; i++) {
        await new Promise((r) => setTimeout(r, 3000));
        outcome = await confirmPhonePeReturn(orderId);
      }
      if (outcome === "paid") toast.success(t("paid"));
      else if (outcome === "failed") toast.error(t("payNotCompleted"));
      else if (outcome === "pending") toast.message(t("confirming"));
      else toast.message(t("payUnchecked"));
      await loadSummary();
    })();
  }, [loadSummary, t]);

  async function buy(item: PurchasableItem, key: string, description: string) {
    setBusy(key);
    let leaving = false;
    try {
      const outcome = await startCheckout(item, { description });
      // Leaving for PhonePe: keep the button spinning until the page unloads.
      if (outcome === "redirecting") {
        leaving = true;
        return;
      }
      if (outcome === "paid") {
        toast.success(t("paid"));
        setRechargeOpen(false);
      } else if (outcome === "confirming") {
        toast.message(t("confirming"));
        setRechargeOpen(false);
      }
      await loadSummary();
    } catch (err) {
      toast.error(err instanceof CheckoutError && err.message ? err.message : t("payFailed"));
    } finally {
      if (!leaving) setBusy(null);
    }
  }

  const describe = (p: PaymentRow) =>
    p.kind === "plan"
      ? t("itemPlan", { plan: t(`plan.${(p.planId ?? "pro") as PlanId}.name`), months: p.termMonths ?? 1 })
      : t("itemCredits", { credits: format.number(p.credits) });

  const paymentsFor = (k: (typeof TABS)[number]) =>
    (summary?.payments ?? []).filter((p) => (k === "recharge" ? p.kind === "credits" : k === "history" ? p.kind === "plan" : true));

  return (
    <div className="mx-auto w-full max-w-[1400px] space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="flex items-center gap-3 text-[28px] font-semibold tracking-tight text-primary">
          <span className="flex size-10 items-center justify-center rounded-lg bg-[#023d39] text-white">
            <CreditCard className="size-5" strokeWidth={1.5} aria-hidden />
          </span>
          {t("title")}
        </h1>
        <div className="flex flex-wrap gap-3">
          <Link
            href="https://business.facebook.com/billing_hub/payment_activity"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-lg border border-primary bg-card px-4 text-[15px] font-semibold text-primary transition-colors hover:bg-primary-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {t("checkMeta")} <ExternalLink className="size-4" aria-hidden />
          </Link>
          {enabled ? (
            <button
              type="button"
              onClick={() => setRechargeOpen(true)}
              className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-lg bg-primary px-4 text-[15px] font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Plus className="size-4" aria-hidden /> {t("recharge")}
            </button>
          ) : null}
        </div>
      </div>

      {summary && !enabled ? (
        <p className="rounded-lg border border-border bg-[#fef3c7] px-4 py-2.5 text-sm text-[#7a4a00]">{t("previewNote")}</p>
      ) : null}

      <section className={cn(CARD, "grid divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0")}>
        <div className="p-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{t("currentPlan")}</p>
          <p className="mt-2 flex items-center gap-3 text-xl font-bold text-foreground">
            {t(`plan.${currentPlan}.name`)}
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-2.5 py-0.5 text-xs font-semibold text-primary">
              <span className="size-1.5 rounded-full bg-status-good" aria-hidden />
              {summary?.trialEndsAt ? t("trial") : t("active")}
            </span>
          </p>
          {summary?.planExpiresAt ? (
            <p className="mt-1 text-[13px] text-muted-foreground">{t("activeUntil", { date: date(summary.planExpiresAt) })}</p>
          ) : summary?.trialEndsAt ? (
            <p className="mt-1 text-[13px] text-muted-foreground">{t("trialUntil", { date: date(summary.trialEndsAt) })}</p>
          ) : null}
        </div>
        <div className="p-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{t("creditBalance")}</p>
          <p className="mt-1 text-[32px] font-bold leading-10 text-primary tabular-nums">
            {summary ? format.number(summary.creditBalance) : "—"}
          </p>
          <p className="text-[13px] text-muted-foreground">
            {sent === null ? t("creditsAvailable") : t("sentThisMonth", { count: format.number(sent) })}
          </p>
        </div>
        <div className="p-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{t("pricing")}</p>
          <ul className="mt-2 space-y-1.5 text-sm text-foreground">
            <li className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-status-good" aria-hidden />
              {t("perCredit", { price: format.number(CREDIT_PRICE_INR, { style: "currency", currency: "INR", minimumFractionDigits: 2 }) })}
            </li>
            <li className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-muted-foreground/50" aria-hidden />
              {t("metaVaries")}
            </li>
          </ul>
        </div>
      </section>

      <div role="tablist" className="flex gap-6 overflow-x-auto border-b border-border">
        {TABS.map((k) => (
          <button
            key={k}
            type="button"
            role="tab"
            aria-selected={tab === k}
            onClick={() => setTab(k)}
            className={cn(
              "-mb-px cursor-pointer whitespace-nowrap border-b-2 px-1 pb-3 text-base font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              tab === k ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground",
            )}
          >
            {t(`tab.${k}`)}
          </button>
        ))}
      </div>

      {tab !== "choose" ? (
        <PaymentsTable
          rows={paymentsFor(tab)}
          note={tab === "invoices" ? t("receiptNote") : null}
          invoiceLabel={tab === "invoices" ? t("invoicePdf") : null}
          labels={{ date: t("colDate"), item: t("colItem"), amount: t("colAmount"), reference: tab === "invoices" ? t("invoicePdf") : t("colReference"), empty: t("nothingYet") }}
          describe={describe}
          date={date}
          amount={(paise) => format.number(paise / 100, { style: "currency", currency: "INR", maximumFractionDigits: 2 })}
        />
      ) : (
        <>
          <div className="flex flex-col items-center gap-3">
            <div role="radiogroup" aria-label={t("cycleLabel")} className="inline-flex rounded-full bg-[#e6f2ed] p-1.5">
              {CYCLES.map((c) => (
                <button
                  key={c}
                  type="button"
                  role="radio"
                  aria-checked={cycle === c}
                  onClick={() => setCycle(c)}
                  className={cn(
                    "h-10 cursor-pointer rounded-full px-5 text-[15px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    cycle === c ? "bg-[#023d39] text-white" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {t(`cycle.${c}`)}
                </button>
              ))}
            </div>
            <p className="text-center text-sm text-muted-foreground">{t("cycleNote")}</p>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {PLANS.map((plan: Plan) => {
              // During the trial Pro shows as current, but buying it starts the paid plan.
              const current = plan.id === currentPlan;
              const onTrial = Boolean(summary?.trialEndsAt);
              const free = plan.monthlyInr === 0;
              const lower = PLAN_RANK[plan.id] < PLAN_RANK[currentPlan];
              const key = `${plan.id}:${cycle}`;
              const name = t(`plan.${plan.id}.name`);
              const price = inr(termPriceInr(plan.monthlyInr, cycle));
              return (
                <article
                  key={plan.id}
                  className={cn(CARD, "flex flex-col p-7", current && "border-2 border-primary")}
                >
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="text-[22px] font-bold text-foreground">{name}</h2>
                    {current ? (
                      <span className="rounded-full bg-primary-soft px-2.5 py-0.5 text-xs font-semibold text-primary">{t("current")}</span>
                    ) : null}
                  </div>
                  <p className="mt-1 text-[15px] font-semibold text-primary">{t(`plan.${plan.id}.tagline`)}</p>
                  <p className="mt-4 text-5xl font-bold leading-[3.25rem] tracking-tight text-primary tabular-nums">
                    {free ? t("free") : price}
                    {free ? null : <span className="ml-1 text-lg font-semibold text-foreground">{t(`per.${cycle}`)}</span>}
                  </p>
                  {!free && cycle !== "monthly" ? (
                    <p className="mt-1 text-sm text-muted-foreground">{t("equivalent", { amount: inr(Math.round(termPriceInr(plan.monthlyInr, cycle) / TERM_MONTHS[cycle])) })}{cycle === "yearly" ? ` · ${t("yearlySaving")}` : null}</p>
                  ) : null}
                  <div className="mt-4 space-y-2 text-sm font-semibold text-primary">
                    <p>{t("perConversation", { price: format.number(CREDIT_PRICE_INR, { style: "currency", currency: "INR", minimumFractionDigits: 2 }) })}</p>
                    {plan.freeCredits ? (
                      <p>
                        {t(`freeCreditsPer.${cycle}`, {
                          // freeCredits is per year; show it for the selected term.
                          count: format.number(Math.round((plan.freeCredits / 12) * TERM_MONTHS[cycle])),
                        })}
                      </p>
                    ) : null}
                    {plan.unlimited ? (
                      <p>
                        <span className="rounded-full bg-[#023d39] px-3 py-1 text-xs font-semibold text-white">{t("unlimited")}</span>
                      </p>
                    ) : null}
                  </div>
                  <div className="mt-auto pt-6">
                    {free ? (
                      <button type="button" disabled className={DISABLED_CTA}>
                        {current ? t("currentPlan") : t("includedInPlan")}
                      </button>
                    ) : !enabled ? (
                      <button type="button" disabled title={t("soon")} className={DISABLED_CTA}>
                        {t("soon")}
                      </button>
                    ) : lower ? (
                      <button type="button" disabled className={DISABLED_CTA}>
                        {t("includedInPlan")}
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled={busy !== null}
                        onClick={() =>
                          buy(
                            { kind: "plan", planId: plan.id as "pro" | "enterprise", cycle },
                            key,
                            t("itemPlan", { plan: name, months: TERM_MONTHS[cycle] }),
                          )
                        }
                        className={OUTLINE_CTA}
                      >
                        {busy === key ? <Loader2 className="size-4 animate-spin" aria-hidden /> : null}
                        {current && !onTrial ? t("extend", { price }) : t("buyPlan", { plan: name, price })}
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          <section className={cn(CARD, "p-6")}>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{t("included")}</h2>
            <ul className="mt-3 grid gap-2 text-[15px] text-foreground sm:grid-cols-2">
              {features.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <Check className="size-4 shrink-0 text-primary" aria-hidden />
                  {t(f)}
                </li>
              ))}
            </ul>
          </section>
        </>
      )}

      <Dialog open={rechargeOpen} onOpenChange={(open) => busy === null && setRechargeOpen(open)}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>{t("rechargeTitle")}</DialogTitle>
            <DialogDescription>
              {t("rechargeDesc", { price: format.number(CREDIT_PRICE_INR, { style: "currency", currency: "INR", minimumFractionDigits: 2 }) })}
            </DialogDescription>
          </DialogHeader>
          <ul className="space-y-3">
            {CREDIT_PACKS.map((credits) => {
              const amount = (priceItem({ kind: "credits", credits })?.amountPaise ?? 0) / 100;
              const key = `credits:${credits}`;
              const label = t("itemCredits", { credits: format.number(credits) });
              return (
                <li key={credits} className="flex items-center justify-between gap-3 rounded-xl border border-border p-4">
                  <div>
                    <p className="text-base font-bold text-foreground tabular-nums">{label}</p>
                    <p className="text-sm text-muted-foreground tabular-nums">{inr(amount)}</p>
                  </div>
                  <button
                    type="button"
                    disabled={busy !== null}
                    onClick={() => buy({ kind: "credits", credits }, key, label)}
                    className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {busy === key ? <Loader2 className="size-4 animate-spin" aria-hidden /> : null}
                    {t("payAmount", { amount: inr(amount) })}
                  </button>
                </li>
              );
            })}
          </ul>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function PaymentsTable({
  rows,
  note,
  invoiceLabel,
  labels,
  describe,
  date,
  amount,
}: {
  rows: PaymentRow[];
  note: string | null;
  /** When set, the last column links to each payment's invoice PDF. */
  invoiceLabel: string | null;
  labels: { date: string; item: string; amount: string; reference: string; empty: string };
  describe: (p: PaymentRow) => string;
  date: (iso: string) => string;
  amount: (paise: number) => string;
}) {
  return (
    <div className={cn(CARD, "overflow-hidden")}>
      {note ? <p className="border-b border-border bg-muted px-5 py-3 text-[13px] text-muted-foreground">{note}</p> : null}
      <div className="grid grid-cols-4 gap-3 bg-[#023d39] px-5 py-3 text-[13px] font-semibold uppercase tracking-wide text-white">
        <span>{labels.date}</span>
        <span>{labels.item}</span>
        <span className="text-right">{labels.amount}</span>
        <span className="text-right">{labels.reference}</span>
      </div>
      {rows.length === 0 ? (
        <p className="px-6 py-14 text-center text-[15px] text-muted-foreground">{labels.empty}</p>
      ) : (
        <ul>
          {rows.map((p) => (
            <li key={p.id} className="grid grid-cols-4 items-center gap-3 border-b border-border px-5 py-3.5 text-sm last:border-0">
              <span className="text-muted-foreground">{date(p.paidAt ?? p.createdAt)}</span>
              <span className="truncate font-medium text-foreground">{describe(p)}</span>
              <span className="text-right tabular-nums text-foreground">{amount(p.amountPaise)}</span>
              {invoiceLabel ? (
                <a
                  href={`/api/billing/payments/${p.id}/invoice`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-right text-sm font-semibold text-primary hover:underline"
                >
                  {invoiceLabel}
                </a>
              ) : (
                <span className="truncate text-right font-mono text-xs text-muted-foreground">{p.razorpayPaymentId ?? "—"}</span>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
