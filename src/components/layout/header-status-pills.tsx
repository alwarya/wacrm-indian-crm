"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

import type { PhoneHealth, QualityRating } from "@/lib/whatsapp/phone-health";
import { useTotalUnread } from "@/hooks/use-total-unread";
import { cn } from "@/lib/utils";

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

/** Same cached endpoint the dashboard chip uses (private, 5 min). */
function useWhatsAppHealth(): PhoneHealth | null | undefined {
  // undefined = still loading, null = request failed
  const [health, setHealth] = useState<PhoneHealth | null | undefined>(undefined);
  useEffect(() => {
    let cancelled = false;
    fetch("/api/whatsapp/health")
      .then((res) => (res.ok ? (res.json() as Promise<PhoneHealth>) : null))
      .then((body) => {
        if (!cancelled) setHealth(body);
      })
      .catch(() => {
        if (!cancelled) setHealth(null);
      });
    return () => {
      cancelled = true;
    };
  }, []);
  return health;
}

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
      className="group inline-flex h-8 items-center gap-2 rounded-full border border-border bg-card pl-3 pr-1 text-[13px] text-muted-foreground shadow-[0_1px_2px_rgba(3,62,46,0.05)] transition-[border-color,box-shadow,color] duration-150 hover:border-primary/30 hover:text-foreground hover:shadow-[0_2px_8px_rgba(3,62,46,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <span className="whitespace-nowrap">{label}</span>
      <span
        className={cn(
          "inline-flex h-6 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 text-xs font-semibold tabular-nums",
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
  const health = useWhatsAppHealth();
  const unread = useTotalUnread();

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
    <div className="hidden items-center gap-2 md:flex" aria-label={t("group")}>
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
    </div>
  );
}
