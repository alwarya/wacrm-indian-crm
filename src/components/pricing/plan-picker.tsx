"use client";

import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { useFormatter, useLocale, useTranslations } from "next-intl";

import { TERM_MONTHS, termPriceInr } from "@/lib/billing/catalogue";
import { CYCLES, PLANS, TRIAL_DAYS, type BillingCycle } from "@/lib/billing/plans";
import { sitePlan, text3 } from "@/lib/pricing/config";
import { cn } from "@/lib/utils";

const PAID = PLANS.filter((p) => p.monthlyInr > 0);

/**
 * Public plan cards with a monthly / yearly switch. Used on /pricing
 * ("full": features, sign-up buttons and an all-prices table) and on the
 * home page ("compact": prices only). Prices and features come from
 * src/lib/pricing/config.ts, the same numbers the checkout charges.
 * Every price is before GST.
 */
export function PlanPicker({ variant = "full" }: { variant?: "full" | "compact" }) {
  const t = useTranslations("Billing");
  const tl = useTranslations("Legal.pricing");
  const format = useFormatter();
  const locale = useLocale();
  const [cycle, setCycle] = useState<BillingCycle>("monthly");
  const full = variant === "full";

  const inr = (n: number) => format.number(n, { style: "currency", currency: "INR", maximumFractionDigits: 0 });
  const months = (n: number) => tl("months", { count: n });

  return (
    <div className="space-y-6">
      {/* Stays in reach while a phone scrolls through the stacked cards. */}
      <div
        className={cn(
          "flex justify-center",
          full && "sticky top-0 z-20 -mx-4 border-b border-border bg-background px-4 pt-4 pb-3 md:static md:mx-0 md:border-0 md:bg-transparent md:p-0",
        )}
      >
        <div
          role="radiogroup"
          aria-label={t("cycleLabel")}
          className="grid w-full max-w-xs grid-cols-2 gap-1 rounded-2xl bg-[#e6f2ed] p-1.5 dark:bg-muted"
        >
          {CYCLES.map((c) => {
            const on = cycle === c;
            return (
              <button
                key={c}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => setCycle(c)}
                className={cn(
                  "relative flex h-14 cursor-pointer flex-col items-center justify-center rounded-xl px-2 leading-tight transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  on ? "bg-[#023d39] text-white shadow-sm dark:bg-primary dark:text-primary-foreground" : "text-foreground hover:bg-white/60 dark:hover:bg-white/5",
                )}
              >
                <span className="text-[15px] font-semibold">{t(`cycle.${c}`)}</span>
                <span className={cn("text-xs", on ? "text-white/80 dark:text-primary-foreground/80" : "text-muted-foreground")}>
                  {months(TERM_MONTHS[c])}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <ul className={cn("grid gap-4 md:grid-cols-3", full ? "md:gap-5" : "sm:grid-cols-3")}>
        {PLANS.map((plan) => {
          const site = sitePlan(plan.id);
          const featured = plan.id === "pro";
          const free = plan.monthlyInr === 0;
          const total = termPriceInr(plan.monthlyInr, cycle);

          return (
            <li
              key={plan.id}
              className={cn(
                "relative flex flex-col rounded-2xl bg-card p-5 sm:p-6",
                featured ? "order-first border-2 border-primary md:order-none" : "border border-border",
              )}
            >
              {featured ? (
                <span className="absolute -top-3 left-5 rounded-full bg-primary px-3 py-0.5 text-xs font-semibold text-primary-foreground">
                  {tl("recommended")}
                </span>
              ) : null}

              <h3 className="text-lg font-bold text-foreground">{plan.name}</h3>
              <p className="text-sm text-muted-foreground">{text3(site.forWho, locale)}</p>

              <p className="mt-3 flex flex-wrap items-baseline gap-1 tabular-nums">
                <span className="text-4xl font-bold tracking-tight text-foreground">{inr(total)}</span>
                {free ? null : (
                  <span className="text-[15px] font-semibold text-muted-foreground">
                    {t("plusGst")}
                    {t(`per.${cycle}`)}
                  </span>
                )}
              </p>
              <div className={cn("mt-1 text-sm tabular-nums text-muted-foreground", full && "min-h-[2.5rem]")}>
                {free ? (
                  <p>{tl("freeTrial", { days: TRIAL_DAYS })}</p>
                ) : cycle === "yearly" ? (
                  <p>{tl("payYearly", { total: inr(total) })}</p>
                ) : (
                  <p>{tl("payMonthly")}</p>
                )}
              </div>

              {full ? (
                <>
                  <ul className="mt-4 flex-1 space-y-2 text-[15px] text-foreground">
                    {site.features.map((feature) => (
                      <li key={feature.text.en} className="flex gap-2">
                        <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                        <span>
                          {text3(feature.text, locale)}
                          {feature.live ? null : <span className="ml-1 text-muted-foreground">({t("comingSoon")})</span>}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/signup"
                    className={cn(
                      "mt-5 inline-flex h-12 items-center justify-center rounded-xl px-5 text-[15px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      featured
                        ? "bg-primary text-primary-foreground hover:bg-primary-hover"
                        : "border border-border bg-card text-foreground hover:border-primary hover:text-primary",
                    )}
                  >
                    {free ? tl("ctaFree", { days: TRIAL_DAYS }) : tl("ctaPlan", { plan: plan.name })}
                  </Link>
                </>
              ) : null}
            </li>
          );
        })}
      </ul>

      {full ? (
        <section aria-labelledby="all-prices" className="rounded-2xl border border-border bg-card p-4 sm:p-6">
          <h2 id="all-prices" className="text-lg font-bold text-foreground">{tl("glanceTitle")}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{tl("note1")}</p>
          <table className="mt-4 w-full table-fixed border-separate border-spacing-0 text-[15px] tabular-nums">
            <thead>
              <tr>
                <th scope="col" className="w-[34%] pb-2 text-left text-sm font-medium text-muted-foreground">
                  <span className="sr-only">{tl("glancePlan")}</span>
                </th>
                {CYCLES.map((c) => (
                  <th key={c} scope="col" className="pb-2 text-right font-normal">
                    <button
                      type="button"
                      onClick={() => setCycle(c)}
                      aria-pressed={cycle === c}
                      className={cn(
                        "inline-flex min-h-11 cursor-pointer items-center justify-end rounded-lg px-1 text-[13px] leading-tight whitespace-nowrap sm:px-2 sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        cycle === c ? "font-bold text-primary" : "font-semibold text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {months(TERM_MONTHS[c])}
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PAID.map((plan) => (
                <tr key={plan.id}>
                  <th scope="row" className="border-t border-border py-3 text-left font-semibold text-foreground">
                    {plan.name}
                  </th>
                  {CYCLES.map((c) => (
                    <td
                      key={c}
                      className={cn(
                        "border-t border-border px-1 py-3 text-right sm:px-2",
                        cycle === c ? "bg-primary-soft font-bold text-foreground dark:bg-primary/15" : "text-muted-foreground",
                      )}
                    >
                      {inr(termPriceInr(plan.monthlyInr, c))} {t("plusGst")}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ) : null}
    </div>
  );
}
