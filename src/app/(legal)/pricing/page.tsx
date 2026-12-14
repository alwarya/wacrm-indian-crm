import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { getFormatter, getTranslations } from "next-intl/server";

import { CREDIT_PACKS, termPriceInr } from "@/lib/billing/catalogue";
import { CREDIT_PRICE_INR, PLANS, TRIAL_DAYS } from "@/lib/billing/plans";
import { pageMetadata } from "@/lib/seo/page-metadata";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Seo.pricing");
  const format = await getFormatter();
  const pro = PLANS.find((p) => p.id === "pro")?.monthlyInr ?? 0;
  return pageMetadata({
    title: t("title"),
    description: t("description", {
      pro: format.number(pro, { style: "currency", currency: "INR", maximumFractionDigits: 0 }),
      days: TRIAL_DAYS,
    }),
    path: "/pricing",
  });
}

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
        {PLANS.map((plan) => {
          const featured = plan.id === "pro";
          const lines = [
            plan.maxMembers ? tl("members", { count: plan.maxMembers }) : tl("unlimitedMembers"),
            plan.freeCredits ? t("freeCreditsPer.yearly", { count: format.number(plan.freeCredits) }) : null,
            plan.unlimited ? t("unlimited") : null,
            t("perConversation", { price: perCredit }),
          ].filter((l): l is string => Boolean(l));
          return (
            <article
              key={plan.id}
              className={`relative flex flex-col rounded-2xl border bg-card p-6 shadow-[0_1px_3px_rgba(3,62,46,0.06),0_4px_16px_rgba(3,62,46,0.05)] ${
                featured ? "border-2 border-primary" : "border-border"
              }`}
            >
              {featured ? (
                <span className="absolute -top-3 left-6 rounded-full bg-primary px-3 py-0.5 text-xs font-semibold text-primary-foreground">
                  {tl("recommended")}
                </span>
              ) : null}
              <h2 className="text-[22px] font-bold text-foreground">{t(`plan.${plan.id}.name`)}</h2>
              <p className="mt-1 text-[15px] text-muted-foreground">{t(`plan.${plan.id}.tagline`)}</p>
              {plan.monthlyInr === 0 ? (
                <p className="mt-4 text-4xl font-bold text-foreground">{t("free")}</p>
              ) : (
                <>
                  <p className="mt-4 tabular-nums">
                    <span className="text-4xl font-bold text-foreground">{inr(plan.monthlyInr)}</span>
                    <span className="text-[15px] font-semibold text-muted-foreground">{t("per.monthly")}</span>
                  </p>
                  <p className="mt-1 text-[13px] tabular-nums text-muted-foreground">
                    {tl("orPrepaid", {
                      quarter: inr(termPriceInr(plan.monthlyInr, "quarterly")),
                      year: inr(termPriceInr(plan.monthlyInr, "yearly")),
                    })}
                  </p>
                </>
              )}
              <ul className="mt-5 flex-1 space-y-2 text-[15px] text-foreground">
                {lines.map((line) => (
                  <li key={line} className="flex gap-2">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                    {line}
                  </li>
                ))}
              </ul>
              <Link
                href="/signup"
                className={`mt-6 inline-flex h-11 items-center justify-center rounded-lg px-5 text-[15px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  featured
                    ? "bg-primary text-primary-foreground hover:bg-primary-hover"
                    : "border border-primary bg-card text-primary hover:bg-primary-soft"
                }`}
              >
                {featured ? tl("ctaTrial", { days: TRIAL_DAYS }) : plan.monthlyInr === 0 ? tl("ctaFree") : tl("ctaPlan", { plan: t(`plan.${plan.id}.name`) })}
              </Link>
            </article>
          );
        })}
      </div>

      <section className="rounded-2xl border border-border bg-card p-6">
        <h2 className="text-lg font-bold text-foreground">{tl("everyPlan")}</h2>
        <ul className="mt-3 grid gap-2 text-[15px] text-foreground sm:grid-cols-2">
          {(["feat1", "feat2", "feat3", "feat4", "feat5"] as const).map((k) => (
            <li key={k} className="flex gap-2">
              <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
              {t(k)}
            </li>
          ))}
        </ul>
      </section>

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
