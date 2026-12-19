"use client";

import Link from "next/link";
import type { ComponentType } from "react";
import { Coins, Gift, GraduationCap, MessageSquareHeart, PlayCircle } from "lucide-react";
import { useTranslations } from "next-intl";

import { PLANS } from "@/lib/billing/plans";

const price = (id: string) => `₹${(PLANS.find((p) => p.id === id)?.monthlyInr ?? 0).toLocaleString("en-IN")}`;
import { RESOURCE_LINKS } from "@/lib/dashboard/resources";

const CTA =
  "inline-flex h-11 w-full items-center justify-center rounded-lg bg-primary px-5 text-[15px] font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 lg:h-10 lg:w-auto lg:shrink-0 lg:border lg:border-primary lg:bg-card lg:text-sm lg:text-primary lg:hover:bg-primary-soft";
const CTA_OFF =
  "inline-flex h-11 w-full cursor-not-allowed items-center justify-center rounded-lg bg-[#e9ecec] dark:bg-muted px-5 text-[15px] font-semibold text-[#9aa5a0] dark:text-muted-foreground";

interface CardDef {
  key: "credits" | "tutorials" | "training" | "invite" | "feedback";
  icon: ComponentType<{ className?: string; strokeWidth?: number }>;
  href: string;
  external: boolean;
}

const CARDS: ReadonlyArray<CardDef> = [
  { key: "credits", icon: Coins, href: "/billing", external: false },
  { key: "tutorials", icon: PlayCircle, href: RESOURCE_LINKS.tutorialVideosUrl, external: true },
  { key: "training", icon: GraduationCap, href: RESOURCE_LINKS.trainingSessionUrl, external: true },
  { key: "invite", icon: Gift, href: "/invite", external: false },
  { key: "feedback", icon: MessageSquareHeart, href: RESOURCE_LINKS.feedbackUrl, external: true },
];

export function ResourceCards() {
  const t = useTranslations("Dashboard.resources");

  return (
    <section aria-label={t("heading")} className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {/* Cards without a link yet stay hidden instead of showing "Coming soon". */}
      {CARDS.filter(({ href }) => href !== "").map(({ key, icon: Icon, href, external }) => {
        const live = href !== "";
        return (
          <article
            key={key}
            className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 shadow-[0_1px_3px_rgba(3,62,46,0.06),0_4px_16px_rgba(3,62,46,0.05)] lg:flex-row lg:items-center lg:p-5"
          >
            {/* Desktop: a compact row with an outline button, so these
                extras sit quietly under the day's work. */}
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#e6f2ed] dark:bg-primary-soft text-primary">
              <Icon className="size-6" strokeWidth={1.5} />
            </span>
            <div className="flex-1 space-y-1">
              <h3 className="text-base font-bold text-foreground">{t(`${key}.title`)}</h3>
              <p className="text-sm text-muted-foreground">
                {key === "credits"
                  ? t("credits.desc", { dukaan: price("pro"), badi: price("enterprise") })
                  : t(`${key}.desc`)}
              </p>
            </div>
            {live ? (
              external ? (
                <a href={href} target="_blank" rel="noopener noreferrer" className={CTA}>
                  {t(`${key}.cta`)}
                </a>
              ) : (
                <Link href={href} className={CTA}>
                  {t(`${key}.cta`)}
                </Link>
              )
            ) : (
              <span role="note" aria-disabled="true" className={CTA_OFF}>
                {t("comingSoon")}
              </span>
            )}
          </article>
        );
      })}
    </section>
  );
}
