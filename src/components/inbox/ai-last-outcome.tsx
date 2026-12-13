"use client";

import { Sparkles } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

/** One-line "what did the AI do with the last message in this chat" strip. */
export function AiLastOutcome({
  status,
  error,
  at,
}: {
  status?: string | null;
  error?: string | null;
  at?: string | null;
}) {
  const t = useTranslations("Settings.aiConfig.lastReply");
  const locale = useLocale();
  if (!status) return null;
  const label = t.has(`status.${status}`) ? t(`status.${status}`) : status;
  const ok = status === "sent" || status === "holding_sent" || status === "proforma_sent";
  const time = at
    ? new Date(at).toLocaleTimeString(locale, { hour: "numeric", minute: "2-digit" })
    : null;
  return (
    <p
      title={error ?? undefined}
      className="flex items-center gap-1.5 border-b border-border bg-muted/30 px-3 py-1 text-xs text-muted-foreground sm:px-4"
    >
      <Sparkles className={ok ? "size-3 shrink-0 text-primary" : "size-3 shrink-0 text-amber-600"} aria-hidden />
      <span className="shrink-0 font-medium">{t("title")}:</span>
      <span className="min-w-0 truncate">{label}</span>
      {time ? <span className="ml-auto shrink-0 tabular-nums">{time}</span> : null}
    </p>
  );
}
