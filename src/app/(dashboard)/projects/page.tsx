"use client";

import Link from "next/link";
import { FolderKanban, Plus } from "lucide-react";
import { useTranslations } from "next-intl";

import { LockedFeatureCard } from "@/components/billing/locked-feature-card";
import { useAuth } from "@/hooks/use-auth";

const CARD =
  "rounded-2xl bg-card p-6 shadow-[0_1px_3px_rgba(2,61,57,0.06),0_8px_24px_rgba(2,61,57,0.05)]";

export default function ProjectsPage() {
  const t = useTranslations("Projects");
  const tg = useTranslations("PlanGate");
  const { account, accountRole } = useAuth();

  return (
    <div className="mx-auto w-full max-w-[1400px] space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="flex items-center gap-3 text-[28px] font-semibold tracking-tight text-primary">
          <FolderKanban className="size-7" strokeWidth={1.5} aria-hidden />
          {t("title")}
        </h1>
        <span
          title={t("soon")}
          className="inline-flex h-12 cursor-not-allowed items-center gap-2 rounded-lg bg-primary/45 px-5 text-[15px] font-semibold text-white"
        >
          <Plus className="size-4" aria-hidden /> {t("create")}
        </span>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <article className={`${CARD} border-2 border-primary`}>
          <div className="flex items-center gap-3">
            {account?.logo_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={account.logo_url} alt="" className="size-12 rounded-xl object-cover" />
            ) : (
              <span className="flex size-12 items-center justify-center rounded-xl bg-[#023d39] text-lg font-bold text-white">
                {account?.name?.trim().charAt(0).toUpperCase() ?? "W"}
              </span>
            )}
            <div className="min-w-0">
              <h2 className="truncate text-lg font-semibold text-foreground">{account?.name ?? "—"}</h2>
              <p className="truncate text-sm text-muted-foreground">
                {account?.whatsapp_display_number || t("noNumber")}
              </p>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <span className="rounded-full bg-[#eaf4f1] dark:bg-primary-soft px-3 py-1 text-xs font-semibold text-primary">{t("current")}</span>
            {accountRole ? <span className="text-sm capitalize text-muted-foreground">{accountRole}</span> : null}
          </div>
          <Link
            href="/dashboard"
            className="mt-5 inline-flex h-11 w-full items-center justify-center rounded-lg bg-primary px-4 text-[15px] font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            {t("open")}
          </Link>
        </article>
        <LockedFeatureCard title={tg("locked.title")} description={tg("locked.desc")} cta={tg("locked.cta")} />
      </div>
      <p className="text-sm text-muted-foreground">{t("note")}</p>
    </div>
  );
}
