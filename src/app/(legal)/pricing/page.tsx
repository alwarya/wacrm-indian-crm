import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { getFormatter, getTranslations } from "next-intl/server";

import { PlanPicker } from "@/components/pricing/plan-picker";
import { CREDIT_PACKS } from "@/lib/billing/catalogue";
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

      <PlanPicker />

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
          {(["note2", "note3"] as const).map((k) => (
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
