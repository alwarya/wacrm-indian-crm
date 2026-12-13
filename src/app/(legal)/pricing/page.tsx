import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { getFormatter, getTranslations } from "next-intl/server";

import { CREDIT_PACKS, TERM_MONTHS } from "@/lib/billing/catalogue";
import { CREDIT_PRICE_INR, CYCLES, PLANS } from "@/lib/billing/plans";

export const metadata: Metadata = { title: "Pricing" };

export default async function PricingPage() {
  const t = await getTranslations("Billing");
  const tl = await getTranslations("Legal.pricing");
  const format = await getFormatter();
  const inr = (n: number) => format.number(n, { style: "currency", currency: "INR", maximumFractionDigits: 0 });
  const perCredit = format.number(CREDIT_PRICE_INR, { style: "currency", currency: "INR", minimumFractionDigits: 2 });

  return (
    <div className="space-y-8">
      <header className="text-center">
        <h1 className="text-[28px] font-bold text-foreground">{tl("title")}</h1>
        <p className="mt-2 text-[15px] text-muted-foreground">{tl("subtitle")}</p>
      </header>

      <div className="grid gap-5 md:grid-cols-3">
        {PLANS.map((plan) => (
          <article key={plan.id} className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-[0_1px_3px_rgba(3,62,46,0.06),0_4px_16px_rgba(3,62,46,0.05)]">
            <h2 className="text-[22px] font-bold text-foreground">{t(`plan.${plan.id}.name`)}</h2>
            <p className="mt-1 text-[15px] font-semibold text-primary">{t(`plan.${plan.id}.tagline`)}</p>
            {plan.monthlyInr === 0 ? (
              <p className="mt-4 text-4xl font-bold text-primary">{t("free")}</p>
            ) : (
              <ul className="mt-4 space-y-1 text-[15px] tabular-nums">
                {CYCLES.map((c) => (
                  <li key={c} className="flex justify-between gap-3">
                    <span className="text-muted-foreground">{t(`cycle.${c}`)}</span>
                    <span className="font-bold text-primary">
                      {inr(plan.monthlyInr * TERM_MONTHS[c])}
                      <span className="font-semibold text-foreground">{t(`per.${c}`)}</span>
                    </span>
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-4 space-y-1.5 text-sm font-semibold text-primary">
              <p>{t("perConversation", { price: perCredit })}</p>
              {plan.freeCredits ? <p>{t("freeCreditsPer.yearly", { count: format.number(plan.freeCredits) })}</p> : null}
              {plan.unlimited ? <p>{t("unlimited")}</p> : null}
            </div>
          </article>
        ))}
      </div>

      <section className="rounded-2xl border border-border bg-card p-6">
        <h2 className="text-lg font-bold text-foreground">{tl("creditsTitle")}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{tl("creditsDesc", { price: perCredit })}</p>
        <ul className="mt-3 grid gap-2 sm:grid-cols-3">
          {CREDIT_PACKS.map((credits) => (
            <li key={credits} className="rounded-xl border border-border px-4 py-3 text-[15px] tabular-nums">
              <span className="font-bold text-foreground">{t("itemCredits", { credits: format.number(credits) })}</span>
              <span className="block text-muted-foreground">{inr(credits * CREDIT_PRICE_INR)}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-2xl border border-border bg-card p-6">
        <ul className="space-y-2 text-[15px] text-foreground">
          {(["note1", "note2", "note3"] as const).map((k) => (
            <li key={k} className="flex gap-2">
              <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
              {tl(k)}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-muted-foreground">
          <Link href="/refund-policy" className="text-primary underline">{tl("refundLink")}</Link>
        </p>
      </section>
    </div>
  );
}
