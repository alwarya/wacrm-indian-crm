"use client";

import { Link2, ShoppingBag, Table2 } from "lucide-react";
import { useTranslations } from "next-intl";

const CARDS = [
  { key: "shopify", icon: ShoppingBag, isNew: false },
  { key: "sheets", icon: Table2, isNew: true },
] as const;

export default function IntegrationsPage() {
  const t = useTranslations("Integrations");
  return (
    <div className="mx-auto w-full max-w-5xl space-y-6">
      <div>
        <h1 className="text-[28px] font-bold leading-9 tracking-tight text-foreground">{t("title")}</h1>
        <p className="mt-1 text-[15px] text-muted-foreground">{t("subtitle")}</p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        {CARDS.map(({ key, icon: Icon, isNew }) => (
          <article
            key={key}
            className="flex flex-col items-center rounded-2xl border border-border bg-card p-8 text-center shadow-[0_1px_3px_rgba(3,62,46,0.06),0_4px_16px_rgba(3,62,46,0.05)]"
          >
            <span className="flex h-20 items-center justify-center text-primary">
              <Icon className="size-16" strokeWidth={1.25} aria-hidden />
            </span>
            <h2 className="mt-2 flex items-center gap-2 text-xl font-bold text-foreground">
              {t(`${key}.name`)}
              {isNew ? (
                <span className="rounded-full bg-[#033e2e] px-2.5 py-0.5 text-xs font-semibold text-white">{t("new")}</span>
              ) : null}
            </h2>
            <p className="mt-2 max-w-sm text-[15px] leading-6 text-muted-foreground">{t(`${key}.desc`)}</p>
            <span className="mt-5 inline-flex items-center gap-2 text-base font-semibold text-muted-foreground">
              <Link2 className="size-4" aria-hidden />
              {t("comingSoon")}
            </span>
          </article>
        ))}
      </div>
      <p className="text-sm text-muted-foreground">{t("footnote")}</p>
    </div>
  );
}
