"use client";

import Link from "next/link";
import { useFormatter, useTranslations } from "next-intl";

import type { QualityRating } from "@/lib/whatsapp/phone-health";
import { useWhatsAppHealth } from "@/hooks/use-whatsapp-health";
import { useTotalUnread } from "@/hooks/use-total-unread";
import { cn } from "@/lib/utils";
import { LOW_CREDIT_THRESHOLD } from "@/lib/billing/plans";
import { useCreditSummary } from "./low-credit-banner";

type Tone = "good" | "warn" | "bad" | "idle";

const BADGE: Record<Tone, string> = {
  good: "bg-primary-soft text-primary",
  warn: "bg-status-warning/15 text-status-warning",
  bad: "bg-status-critical/10 text-status-critical",
  idle: "bg-muted text-muted-foreground",
};

const DOT: Record<Tone, string> = {
  good: "bg-status-good",
  warn: "bg-status-warning",
  bad: "bg-status-critical",
  idle: "bg-muted-foreground/50",
};

const QUALITY_TONE: Record<QualityRating, Tone> = {
  GREEN: "good",
  YELLOW: "warn",
  RED: "bad",
  UNKNOWN: "idle",
};

function Pill({
  href,
  label,
  value,
  tone,
  title,
  showDot,
}: {
  href: string;
  label: string;
  value: string;
  tone: Tone;
  title: string;
  showDot?: boolean;
}) {
  return (
    <Link
      href={href}
      title={title}
      className="group inline-flex h-9 items-center gap-2 px-4 text-sm font-medium text-foreground/80 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <span className="whitespace-nowrap">{label}</span>
      <span
        className={cn(
          "inline-flex h-7 items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-[13px] font-semibold tabular-nums",
          BADGE[tone],
        )}
      >
        {showDot ? (
          <span className={cn("size-1.5 shrink-0 rounded-full", DOT[tone])} aria-hidden />
        ) : null}
        {value}
      </span>
    </Link>
  );
}

/**
 * Top-bar status pills: is the WhatsApp number connected, how many
 * conversations are waiting for a reply, and Meta's quality rating for the
 * number. All three are real account data; nothing here is decorative.
 */
export function HeaderStatusPills() {
  const t = useTranslations("Header.status");
  const tLow = useTranslations("LowCredits");
  const health = useWhatsAppHealth();
  const unread = useTotalUnread();
  const format = useFormatter();
  const credits = useCreditSummary();
  const showCredits = Boolean(credits?.metered && credits.plan !== "enterprise");
  const balance = credits?.creditBalance ?? 0;
  const creditTone: Tone = balance <= 0 ? "bad" : balance <= LOW_CREDIT_THRESHOLD ? "warn" : "idle";
  const creditTitle =
    balance <= 0 ? tLow("empty") : balance <= LOW_CREDIT_THRESHOLD ? tLow("low", { count: format.number(balance) }) : t("creditsTitle");

  let apiValue = t("checking");
  let apiTone: Tone = "idle";
  if (health === null || health?.state === "unavailable") {
    apiValue = t("unavailable");
    apiTone = "warn";
  } else if (health?.state === "connected") {
    apiValue = t("connected");
    apiTone = "good";
  } else if (health?.state === "disconnected") {
    apiValue = t("notConnected");
    apiTone = "bad";
  }

  const connected = health?.state === "connected";
  const quality: QualityRating = connected ? health.quality : "UNKNOWN";
  const qualityValue = connected && quality !== "UNKNOWN" ? t(`quality.${quality}`) : t("quality.NA");

  return (
    <div className="hidden items-center divide-x divide-border md:flex" aria-label={t("group")}>
      <Pill
        href="/settings?tab=whatsapp"
        label={t("apiStatus")}
        value={apiValue}
        tone={apiTone}
        title={`${t("apiStatus")}: ${apiValue}`}
        showDot
      />
      <Pill
        href="/inbox"
        label={t("conversations")}
        value={String(unread)}
        tone={unread > 0 ? "warn" : "idle"}
        title={t("conversationsTitle", { count: unread })}
      />
      <Pill
        href="/settings?tab=whatsapp"
        label={t("qualityLabel")}
        value={qualityValue}
        tone={QUALITY_TONE[quality]}
        title={`${t("qualityLabel")}: ${qualityValue}`}
      />
      {showCredits ? (
        <Pill
          href="/billing"
          label={t("credits")}
          value={format.number(balance)}
          tone={creditTone}
          title={creditTitle}
          showDot={creditTone !== "idle"}
        />
      ) : null}
    </div>
  );
}
