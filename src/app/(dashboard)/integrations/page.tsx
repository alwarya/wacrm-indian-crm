"use client";

import Link from "next/link";
import { ArrowRight, KeyRound, Link2, MessageCircle, QrCode } from "lucide-react";
import type { ComponentType } from "react";
import { useTranslations } from "next-intl";

import { useWhatsAppHealth } from "@/hooks/use-whatsapp-health";

const CARD =
  "flex flex-col items-center rounded-2xl border border-border bg-card p-8 text-center shadow-[0_1px_3px_rgba(3,62,46,0.06),0_4px_16px_rgba(3,62,46,0.05)]";

type Icon = ComponentType<{ className?: string; strokeWidth?: number; "aria-hidden"?: boolean }>;

const LIVE: ReadonlyArray<{ key: "whatsapp" | "leads" | "api"; icon: Icon; href: string }> = [
  { key: "whatsapp", icon: MessageCircle, href: "/settings?tab=whatsapp" },
  { key: "leads", icon: QrCode, href: "/settings?tab=lead-sources" },
  { key: "api", icon: KeyRound, href: "/settings?tab=api" },
];

function ShopifyMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <path d="M14 22h36l-3 32H17z" fill="#95bf47" />
      <path d="M24 22v-4a8 8 0 0 1 16 0v4" fill="none" stroke="#5e8e3e" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M26 32q6 6 12 0" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function SheetsMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <path d="M16 6h22l14 14v36a2 2 0 0 1-2 2H16a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" fill="#0f9d58" />
      <path d="M38 6l14 14H40a2 2 0 0 1-2-2z" fill="#87ceac" />
      <rect x="21" y="30" width="22" height="18" rx="1.5" fill="#fff" />
      <path d="M21 36h22M21 42h22M30 30v18" stroke="#0f9d58" strokeWidth="2" />
    </svg>
  );
}

const SOON: ReadonlyArray<{ key: "shopify" | "sheets"; icon: Icon; isNew: boolean }> = [
  { key: "shopify", icon: ShopifyMark as Icon, isNew: false },
  { key: "sheets", icon: SheetsMark as Icon, isNew: true },
];

export default function IntegrationsPage() {
  const t = useTranslations("Integrations");
  const health = useWhatsAppHealth();
  const connected = health != null && health.state !== "disconnected";

  return (
    <div className="mx-auto w-full max-w-[1400px] space-y-6">
      <div>
        <h1 className="text-[28px] font-semibold leading-9 tracking-tight text-primary">{t("title")}</h1>
        <p className="mt-1 text-[15px] text-muted-foreground">{t("subtitle")}</p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        {LIVE.map(({ key, icon: Icon, href }) => (
          <article key={key} className={CARD}>
            <span className="flex h-20 items-center justify-center text-primary">
              <Icon className="size-16" strokeWidth={1.25} aria-hidden />
            </span>
            <h2 className="mt-2 flex items-center gap-2 text-xl font-bold text-foreground">
              {t(`${key}.name`)}
              {key === "whatsapp" && health !== undefined ? (
                <span
                  className={
                    connected
                      ? "rounded-full bg-primary-soft px-2.5 py-0.5 text-xs font-semibold text-primary"
                      : "rounded-full bg-[#fef3c7] dark:bg-amber-500/15 px-2.5 py-0.5 text-xs font-semibold text-[#7a4a00] dark:text-amber-200"
                  }
                >
                  {connected ? t("connected") : t("notConnected")}
                </span>
              ) : null}
            </h2>
            <p className="mt-2 max-w-sm text-[15px] leading-6 text-muted-foreground">{t(`${key}.desc`)}</p>
            <Link
              href={href}
              className="mt-5 inline-flex h-10 items-center gap-2 rounded-lg border border-primary bg-card px-4 text-[15px] font-semibold text-primary transition-colors hover:bg-primary-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {t("manage")}
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </article>
        ))}
        {SOON.map(({ key, icon: Icon, isNew }) => (
          <article key={key} className={CARD}>
            <span className="flex h-20 items-center justify-center text-primary">
              <Icon className="size-16" strokeWidth={1.25} aria-hidden />
            </span>
            <h2 className="mt-2 flex items-center gap-2 text-xl font-bold text-foreground">
              {t(`${key}.name`)}
              {isNew ? (
                <span className="rounded-full bg-[#023d39] px-2.5 py-0.5 text-xs font-semibold text-white">{t("new")}</span>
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
