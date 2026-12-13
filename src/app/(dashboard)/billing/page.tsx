"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Check, CreditCard, ExternalLink, Plus } from "lucide-react";
import { useFormatter, useTranslations } from "next-intl";

import { CREDIT_PRICE_INR, CYCLES, PLANS, type BillingCycle, type Plan } from "@/lib/billing/plans";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

const CARD = "rounded-2xl border border-border bg-card shadow-[0_1px_3px_rgba(3,62,46,0.06),0_4px_16px_rgba(3,62,46,0.05)]";
const TERM_MONTHS: Record<BillingCycle, number> = { monthly: 1, quarterly: 3, yearly: 12 };
const TABS = ["choose", "recharge", "invoices", "history"] as const;

export default function BillingPage() {
  const t = useTranslations("Billing");
  const format = useFormatter();
  const [cycle, setCycle] = useState<BillingCycle>("monthly");
  const [tab, setTab] = useState<(typeof TABS)[number]>("choose");
  const [sent, setSent] = useState<number | null>(null);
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
    return () => {
      cancelled = true;
    };
  }, []);
  const inr = (n: number) => format.number(n, { style: "currency", currency: "INR", maximumFractionDigits: 0 });

  const features = ["feat1", "feat2", "feat3", "feat4", "feat5"] as const;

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
          <button
            type="button"
            disabled
            title={t("soon")}
            className="inline-flex h-11 cursor-not-allowed items-center gap-2 rounded-lg bg-[#e9ecec] px-4 text-[15px] font-semibold text-[#9aa5a0]"
          >
            <Plus className="size-4" aria-hidden /> {t("recharge")}
          </button>
        </div>
      </div>

      <p className="rounded-lg border border-border bg-[#fef3c7] px-4 py-2.5 text-sm text-[#7a4a00]">{t("previewNote")}</p>

      <section className={cn(CARD, "grid divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0")}>
        <div className="p-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{t("currentPlan")}</p>
          <p className="mt-2 flex items-center gap-3 text-xl font-bold text-foreground">
            {t("plan.starter.name")}
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-2.5 py-0.5 text-xs font-semibold text-primary">
              <span className="size-1.5 rounded-full bg-status-good" aria-hidden />
              {t("active")}
            </span>
          </p>
        </div>
        <div className="p-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{t("usageTitle")}</p>
          <p className="mt-1 text-[32px] font-bold leading-10 text-primary tabular-nums">{sent === null ? "—" : format.number(sent)}</p>
          <p className="text-[13px] text-muted-foreground">{t("usageNote")}</p>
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
        <div className={cn(CARD, "px-6 py-14 text-center text-[15px] text-muted-foreground")}>{t("nothingYet")}</div>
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
              const current = plan.id === "starter";
              const free = plan.monthlyInr === 0;
              return (
                <article
                  key={plan.id}
                  className={cn(CARD, "flex flex-col p-7", current && "border-2 border-primary")}
                >
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="text-[22px] font-bold text-foreground">{t(`plan.${plan.id}.name`)}</h2>
                    {current ? (
                      <span className="rounded-full bg-primary-soft px-2.5 py-0.5 text-xs font-semibold text-primary">{t("current")}</span>
                    ) : null}
                  </div>
                  <p className="mt-1 text-[15px] font-semibold text-primary">{t(`plan.${plan.id}.tagline`)}</p>
                  <p className="mt-4 text-5xl font-bold leading-[3.25rem] tracking-tight text-primary tabular-nums">
                    {free ? t("free") : inr(plan.monthlyInr * TERM_MONTHS[cycle])}
                    {free ? null : <span className="ml-1 text-lg font-semibold text-foreground">{t(`per.${cycle}`)}</span>}
                  </p>
                  {!free && cycle !== "monthly" ? (
                    <p className="mt-1 text-sm text-muted-foreground">{t("equivalent", { amount: inr(plan.monthlyInr) })}</p>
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
                    <button
                      type="button"
                      disabled
                      title={current ? undefined : t("soon")}
                      className="h-12 w-full cursor-not-allowed rounded-lg border border-border bg-[#e9ecec] text-[15px] font-semibold text-[#9aa5a0]"
                    >
                      {current ? t("currentPlan") : t("soon")}
                    </button>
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
    </div>
  );
}
