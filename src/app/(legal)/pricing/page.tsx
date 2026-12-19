import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { getFormatter, getLocale, getTranslations } from "next-intl/server";

import { PlanPicker } from "@/components/pricing/plan-picker";
import { PLANS, TRIAL_DAYS } from "@/lib/billing/plans";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { SUPPORT, text3 } from "@/lib/pricing/config";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Seo.pricing");
  const format = await getFormatter();
  const price = (id: string) =>
    format.number(PLANS.find((p) => p.id === id)?.monthlyInr ?? 0, { style: "currency", currency: "INR", maximumFractionDigits: 0 });
  return pageMetadata({
    title: t("title"),
    description: t("description", { dukaan: price("pro"), badi: price("enterprise"), days: TRIAL_DAYS }),
    path: "/pricing",
  });
}

export default async function PricingPage() {
  const t = await getTranslations("Billing");
  const tl = await getTranslations("Legal.pricing");
  const locale = await getLocale();

  return (
    <div className="space-y-8">
      <header className="text-center">
        <h1 className="text-[28px] font-bold text-foreground">{tl("title")}</h1>
        <p className="mt-2 text-[15px] text-muted-foreground">{tl("subtitle")}</p>
      </header>

      <PlanPicker />

      <section className="rounded-2xl border border-border bg-card p-6">
        <h2 className="text-lg font-bold text-foreground">{tl("chargesTitle")}</h2>
        <ul className="mt-3 space-y-2 text-[15px] text-foreground">
          {(["charges1", "charges2", "charges3", "charges4"] as const).map((k) => (
            <li key={k} className="flex gap-2">
              <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
              {tl(k)}
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-2xl border border-border bg-card p-6">
        <ul className="space-y-2 text-[15px] text-foreground">
          {(["note2", "note3", "note4"] as const).map((k) => (
            <li key={k} className="flex gap-2">
              <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
              {k === "note4" ? tl(k, { kaka: text3(SUPPORT.kakaHours, locale), hours: text3(SUPPORT.humanHours, locale) }) : tl(k)}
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
