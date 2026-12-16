"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Check, CreditCard, Download, ExternalLink, Loader2, Plus, ReceiptIndianRupee } from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton, SkeletonGroup } from "@/components/ui/skeleton";
import { useFormatter, useLocale, useTranslations } from "next-intl";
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
const DISABLED_CTA = "h-12 w-full cursor-not-allowed rounded-lg border border-border bg-[#e9ecec] dark:bg-muted text-[15px] font-semibold text-[#9aa5a0] dark:text-muted-foreground";

export default function BillingPage() {
  const t = useTranslations("Billing");
  const format = useFormatter();
  const locale = useLocale();
  const tabsRef = useRef<HTMLDivElement>(null);
  const [tabsFade, setTabsFade] = useState(false);
  const [cycle, setCycle] = useState<BillingCycle>("monthly");
  const [tab, setTab] = useState<(typeof TABS)[number]>("choose");
  const [sent, setSent] = useState<number | null>(null);
  const [summary, setSummary] = useState<BillingSummary | null>(null);
  // True once the first /api/billing call has finished, ok or not, so the
  // skeletons never spin forever when the call fails.
  const [summaryDone, setSummaryDone] = useState(false);
  const loadingSummary = !summary && !summaryDone;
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
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setSummaryDone(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const inr = (n: number) => format.number(n, { style: "currency", currency: "INR", maximumFractionDigits: 0 });
  // "29 Dec 2026": English in India is day-first; keep 0-9 digits in Marathi.
  const date = (iso: string) =>
    new Intl.DateTimeFormat(locale === "en" ? "en-IN" : locale, {
      day: "numeric",
      month: "short",
      year: "numeric",
      numberingSystem: "latn",
    }).format(new Date(iso));

  // Phones: the four tabs don't fit, so the row scrolls. Fade the cut edge
  // while more tabs sit off-screen, and bring a tapped tab fully into view.
  useEffect(() => {
    const el = tabsRef.current;
    if (!el) return;
    const update = () => setTabsFade(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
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
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="flex items-center gap-3 text-[28px] font-semibold tracking-tight text-primary">
          <span className="flex size-10 items-center justify-center rounded-lg bg-[#023d39] text-white">
            <CreditCard className="size-5" strokeWidth={1.5} aria-hidden />
          </span>
          {t("title")}
        </h1>
        {/* Side by side on every width; on phones they share the row equally. */}
        <div className={cn("grid gap-3 sm:flex", enabled ? "grid-cols-2" : "grid-cols-1")}>
          <Link
            href="https://business.facebook.com/billing_hub/payment_activity"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg border border-primary bg-card px-2 py-2 text-center text-sm font-semibold leading-tight text-primary transition-colors hover:bg-primary-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-4 sm:text-[15px]"
          >
            {t("checkMeta")} <ExternalLink className="size-4 shrink-0" aria-hidden />
          </Link>
          {enabled ? (
            <button
              type="button"
              onClick={() => setRechargeOpen(true)}
              className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg bg-primary px-3 py-2 text-center text-sm font-semibold leading-tight text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:px-4 sm:text-[15px]"
            >
              <Plus className="size-4 shrink-0" aria-hidden /> {t("recharge")}
            </button>
          ) : null}
        </div>
      </div>

      {summary && !enabled ? (
        <p className="rounded-lg border border-border bg-[#fef3c7] dark:bg-amber-500/15 px-4 py-2.5 text-sm text-[#7a4a00] dark:text-amber-200">{t("previewNote")}</p>
      ) : null}

      {/* Phones: plan and balance share a row so the history tabs come into view sooner. */}
      <section className={cn(CARD, "grid grid-cols-2 md:grid-cols-3")}>
        <div className="border-r border-border p-4 sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{t("currentPlan")}</p>
          {loadingSummary ? (
            <SkeletonGroup label={t("loading")} className="mt-2 space-y-2">
              <Skeleton className="h-7 w-24" />
              <Skeleton className="h-4 w-32" />
            </SkeletonGroup>
          ) : (
          <>
          <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xl font-bold text-foreground">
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
          </>
          )}
        </div>
        <div className="p-4 sm:p-6 md:border-r md:border-border">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{t("creditBalance")}</p>
          {loadingSummary ? (
            <Skeleton className="mt-1.5 h-8 w-20 sm:h-9" />
          ) : (
            <p className="mt-1 text-[28px] font-bold leading-9 text-primary tabular-nums sm:text-[32px] sm:leading-10">
              {summary ? format.number(summary.creditBalance) : "—"}
            </p>
          )}
          <p className="text-[13px] text-muted-foreground">
            {sent === null ? t("creditsAvailable") : t("sentThisMonth", { count: format.number(sent) })}
          </p>
        </div>
        <div className="col-span-2 border-t border-border p-4 sm:p-6 md:col-span-1 md:border-t-0">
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

      <div
        ref={tabsRef}
        role="tablist"
        className={cn(
          "flex gap-6 overflow-x-auto border-b border-border [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          tabsFade && "[mask-image:linear-gradient(to_right,black_80%,transparent)]",
        )}
      >
        {TABS.map((k) => (
          <button
            key={k}
            type="button"
            role="tab"
            aria-selected={tab === k}
            onClick={(e) => {
              setTab(k);
              e.currentTarget.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });
            }}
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
          loading={loadingSummary}
          loadingLabel={t("loading")}
          emptyAction={
            enabled ? (
              <Button variant="outline" onClick={() => setRechargeOpen(true)}>
                <Plus aria-hidden />
                {t("recharge")}
              </Button>
            ) : (
              <Button variant="outline" onClick={() => setTab("choose")}>
                {t("tab.choose")}
              </Button>
            )
          }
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
            <div role="radiogroup" aria-label={t("cycleLabel")} className="inline-flex rounded-full bg-[#e6f2ed] p-1.5 dark:bg-muted">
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
              const current = !loadingSummary && plan.id === currentPlan;
              const onTrial = Boolean(summary?.trialEndsAt);
              const free = plan.monthlyInr === 0;
              const lower = PLAN_RANK[plan.id] < PLAN_RANK[currentPlan];
              const key = `${plan.id}:${cycle}`;
              const name = t(`plan.${plan.id}.name`);
              const price = inr(termPriceInr(plan.monthlyInr, cycle));
              return (
                <article
                  key={plan.id}
                  className={cn(CARD, "flex flex-col p-5 sm:p-7", current && "border-2 border-primary")}
                >
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="text-[22px] font-bold text-foreground">{name}</h2>
                    {current ? (
                      <span className="rounded-full bg-primary-soft px-2.5 py-0.5 text-xs font-semibold text-primary">{t("current")}</span>
                    ) : null}
                  </div>
                  <p className="mt-1 text-[15px] font-semibold text-primary">{t(`plan.${plan.id}.tagline`)}</p>
                  <p className="mt-3 text-4xl font-bold leading-[2.75rem] tracking-tight text-primary tabular-nums sm:mt-4 sm:text-5xl sm:leading-[3.25rem]">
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
                  <div className="mt-auto pt-5 sm:pt-6">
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
        <DialogContent className="sm:max-w-lg max-sm:top-auto max-sm:bottom-0 max-sm:max-w-full max-sm:translate-y-0 max-sm:rounded-b-none max-sm:p-5 max-sm:pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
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
  loading,
  loadingLabel,
  emptyAction,
}: {
  rows: PaymentRow[];
  loading: boolean;
  loadingLabel: string;
  /** The one next step when there is nothing to list yet. */
  emptyAction: ReactNode;
  note: string | null;
  /** When set, the last column links to each payment's invoice PDF. */
  invoiceLabel: string | null;
  labels: { date: string; item: string; amount: string; reference: string; empty: string };
  describe: (p: PaymentRow) => string;
  date: (iso: string) => string;
  amount: (paise: number) => string;
}) {
  const reference = (p: PaymentRow, className?: string) =>
    invoiceLabel ? (
      <a
        href={`/api/billing/payments/${p.id}/invoice`}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "inline-flex items-center gap-1.5 rounded-md text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          className,
        )}
      >
        <Download className="size-4 shrink-0" aria-hidden />
        {invoiceLabel}
      </a>
    ) : (
      <span className={cn("break-all font-mono text-xs text-muted-foreground", className)} title={p.razorpayPaymentId ?? undefined}>
        {p.razorpayPaymentId ?? "—"}
      </span>
    );

  return (
    <div className={cn(CARD, "overflow-hidden")}>
      {note ? <p className="border-b border-border bg-muted px-5 py-3 text-[13px] text-muted-foreground">{note}</p> : null}
      {/* Desktop and tablet: a table with the house dark green header. */}
      <div className="hidden grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_minmax(0,0.9fr)_minmax(0,1.4fr)] gap-4 bg-[#023d39] px-5 py-3 text-[13px] font-semibold uppercase tracking-wide text-white md:grid">
        <span>{labels.date}</span>
        <span>{labels.item}</span>
        <span className="text-right">{labels.amount}</span>
        <span className="text-right">{labels.reference}</span>
      </div>
      {loading ? (
        <SkeletonGroup label={loadingLabel} className="divide-y divide-border">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex items-center justify-between gap-4 px-5 py-4 md:py-3.5">
              <div className="space-y-2 md:flex md:flex-1 md:gap-8 md:space-y-0">
                <Skeleton className="h-4 w-40 md:w-24" />
                <Skeleton className="h-3 w-24 md:h-4 md:w-48" />
              </div>
              <Skeleton className="h-4 w-16" />
            </div>
          ))}
        </SkeletonGroup>
      ) : rows.length === 0 ? (
        <EmptyState icon={ReceiptIndianRupee} title={labels.empty} action={emptyAction} className="py-14" />
      ) : (
        <ul className="divide-y divide-border">
          {rows.map((p) => (
            <li key={p.id} className="px-5 py-4 text-sm md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_minmax(0,0.9fr)_minmax(0,1.4fr)] md:items-center md:gap-4 md:py-3.5">
              {/* Phone: what was bought and the amount lead; date and reference sit below. */}
              <div className="flex items-baseline justify-between gap-3 md:contents">
                <span className="order-2 font-semibold text-foreground md:order-none md:col-start-2 md:row-start-1 md:font-medium">{describe(p)}</span>
                <span className="order-1 hidden text-muted-foreground md:col-start-1 md:row-start-1 md:block">{date(p.paidAt ?? p.createdAt)}</span>
                <span className="order-3 shrink-0 text-right text-base font-semibold tabular-nums text-foreground md:col-start-3 md:row-start-1 md:text-sm md:font-normal">
                  {amount(p.amountPaise)}
                </span>
              </div>
              <div className="mt-1.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 md:contents">
                <span className="text-[13px] text-muted-foreground md:hidden">{date(p.paidAt ?? p.createdAt)}</span>
                {reference(p, "md:col-start-4 md:row-start-1 md:justify-self-end md:text-right")}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
