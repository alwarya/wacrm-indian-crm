import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { getFormatter, getTranslations } from "next-intl/server";

import { PLANS, inr } from "@/components/landing/v2/savings";
import { WHATSAPP_DEMO_URL } from "@/lib/legal/business";
import { TRIAL_DAYS } from "@/lib/billing/plans";
import { pageMetadata } from "@/lib/seo/page-metadata";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Seo.pricing");
  const format = await getFormatter();
  const dukaan = PLANS[1].monthly;
  return pageMetadata({
    title: t("title"),
    description: t("description", {
      pro: format.number(dukaan, { style: "currency", currency: "INR", maximumFractionDigits: 0 }),
      days: TRIAL_DAYS,
    }),
    path: "/pricing",
  });
}

const PLAN_DETAILS = [
  {
    index: 0,
    highlight: false,
    badge: null as string | null,
    features: [
      "15 days free · no card required",
      "1 WhatsApp number",
      "1 team member",
      "Inbox + Catalog + Quick Reply",
    ],
    ctaLabel: "Start Free",
    ctaHref: "/signup",
    external: false,
  },
  {
    index: 1,
    highlight: true,
    badge: "Most Popular",
    features: [
      "1 WhatsApp number",
      "3 team members",
      "Inbox + Catalog + Quick Reply",
      "Broadcast + Follow-up Reminder",
      "5 automation flows",
      "No extra per-message charge from FolloUp",
    ],
    ctaLabel: "Get a demo on WhatsApp",
    ctaHref: `${WHATSAPP_DEMO_URL}?text=${encodeURIComponent("Hi, I want a demo of the FolloUp Dukaan plan (₹499/month)")}`,
    external: true,
  },
  {
    index: 2,
    highlight: false,
    badge: null as string | null,
    features: [
      "3 WhatsApp numbers",
      "10 team members",
      "Inbox + Catalog + Quick Reply",
      "Broadcast + Follow-up Reminder",
      "Unlimited automation flows",
      "No extra per-message charge from FolloUp",
    ],
    ctaLabel: "Get a demo on WhatsApp",
    ctaHref: `${WHATSAPP_DEMO_URL}?text=${encodeURIComponent("Hi, I want a demo of the FolloUp Badi Dukaan plan (₹999/month)")}`,
    external: true,
  },
] as const;

export default async function PricingPage() {
  const tl = await getTranslations("Legal.pricing");

  return (
    <div className="space-y-8">
      <header className="text-center">
        <h1 className="text-[28px] font-bold text-foreground">{tl("title")}</h1>
        <p className="mt-2 text-[15px] text-muted-foreground">{tl("subtitle")}</p>
      </header>

      <ul className="grid gap-5 md:grid-cols-3">
        {PLAN_DETAILS.map(({ index, highlight, badge, features, ctaLabel, ctaHref, external }) => {
          const plan = PLANS[index];
          const isFree = plan.monthly === 0;
          return (
            <li
              key={plan.name}
              className={`relative flex flex-col justify-between rounded-2xl border p-6 ${
                highlight
                  ? "border-[#0b5d4f] bg-[#f4fbf8] shadow-sm"
                  : "border-border bg-card"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-xl font-bold text-foreground">{plan.name}</h2>
                  {badge ? (
                    <span className="rounded-full bg-[#0b5d4f] px-2.5 py-0.5 text-xs font-semibold text-white">
                      {badge}
                    </span>
                  ) : null}
                </div>

                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-3xl font-extrabold text-foreground">
                    {inr(plan.monthly)}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {isFree ? "· 15 days free" : "/month"}
                  </span>
                </div>

                <p className="mt-1 text-xs text-muted-foreground">
                  {isFree
                    ? "No card required."
                    : `Yearly: ${inr(plan.yearly)}/year (2 months free)`}
                </p>

                <ul className="mt-5 space-y-2.5 text-sm text-foreground">
                  {features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check className="mt-0.5 size-4 shrink-0 text-[#0b5d4f]" aria-hidden />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                {external ? (
                  <a
                    href={ctaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex min-h-11 w-full items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                      highlight
                        ? "bg-[#0b5d4f] text-white hover:bg-[#094c40]"
                        : "border border-[#0b5d4f] bg-white text-[#0b5d4f] hover:bg-[#eaf4f1]"
                    }`}
                  >
                    {ctaLabel}
                  </a>
                ) : (
                  <Link
                    href={ctaHref}
                    className="inline-flex min-h-11 w-full items-center justify-center rounded-full border border-[#0b5d4f] bg-white px-5 py-2.5 text-sm font-semibold text-[#0b5d4f] transition-colors hover:bg-[#eaf4f1]"
                  >
                    {ctaLabel}
                  </Link>
                )}
              </div>
            </li>
          );
        })}
      </ul>

      <section className="rounded-2xl border border-border bg-card p-6">
        <p className="text-[15px] font-semibold text-foreground">
          GST is not charged currently.
        </p>
        <ul className="mt-3 space-y-2 text-[15px] text-foreground">
          {(["note1", "note2", "note3"] as const).map((k) => (
            <li key={k} className="flex gap-2">
              <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
              <span>{tl(k)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-muted-foreground">
          Existing accounts that previously purchased conversation credits keep their balance and refund eligibility under our{" "}
          <Link href="/refund-policy" className="text-primary underline">
            {tl("refundLink")}
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
