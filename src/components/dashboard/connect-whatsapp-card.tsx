"use client";

import Link from "next/link";
import { ArrowRight, Info, MessageCircle } from "lucide-react";
import { useTranslations } from "next-intl";

import { useWhatsAppHealth } from "@/hooks/use-whatsapp-health";

/**
 * Shown on the dashboard until a WhatsApp number is connected. Our setup is
 * the official Cloud API with the owner's own Meta credentials, so the card
 * explains those three steps and sends them to Settings > WhatsApp number.
 */
export function ConnectWhatsAppCard() {
  const t = useTranslations("Dashboard.connect");
  const health = useWhatsAppHealth();
  if (health?.state !== "disconnected") return null;

  const steps = ["step1", "step2", "step3"] as const;

  return (
    <section
      aria-label={t("title")}
      className="overflow-hidden rounded-[20px] border border-border bg-card shadow-[0_1px_3px_rgba(3,62,46,0.06),0_4px_16px_rgba(3,62,46,0.05)]"
    >
      <header className="flex items-center gap-4 bg-[#023d39] px-6 py-5 text-white">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white/10">
          <MessageCircle className="size-6" strokeWidth={1.5} />
        </span>
        <div className="min-w-0">
          <h2 className="text-[22px] font-bold leading-7 tracking-tight">{t("title")}</h2>
          <p className="text-sm text-white/80">{t("subtitle")}</p>
        </div>
      </header>
      <div className="space-y-4 p-6">
        <div className="rounded-xl border border-dashed border-primary/50 bg-[#eaf4f1] dark:bg-primary-soft px-5 py-4">
          <p className="mb-2 flex items-center gap-2 text-[15px] font-bold text-foreground">
            <Info className="size-4 text-primary" aria-hidden />
            {t("stepsTitle")}
          </p>
          <ol className="list-decimal space-y-2 pl-5 text-[15px] text-muted-foreground marker:font-semibold marker:text-primary">
            {steps.map((k) => (
              <li key={k}>{t(k)}</li>
            ))}
          </ol>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground">{t("note")}</p>
          <div className="flex flex-wrap gap-3">
          <a
            href="https://developers.facebook.com/docs/whatsapp/cloud-api/get-started"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center rounded-lg border-[1.5px] border-primary bg-card px-5 text-[15px] font-semibold text-primary transition-colors hover:bg-primary-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {t("learnHow")}
          </a>
          <Link
            href="/settings?tab=whatsapp"
            className="inline-flex h-12 items-center gap-2 rounded-lg bg-primary px-5 text-[15px] font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            {t("cta")}
            <ArrowRight className="size-4" />
          </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
