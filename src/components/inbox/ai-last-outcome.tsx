"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

type Kind = "replied" | "skipped" | "failed" | "paused";

function kindOf(status: string): Kind {
  if (status === "sent" || status === "holding_sent" || status === "proforma_sent") return "replied";
  if (status === "provider_error" || status === "empty_response") return "failed";
  if (status === "disabled" || status === "out_of_credits") return "paused";
  return "skipped";
}

/**
 * "What did the AI do with the last message in this chat", as a small chip
 * above the composer. Collapsed it says only "AI replied · 2:10 pm"; a tap
 * shows the full reason.
 */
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
  const [open, setOpen] = useState(false);
  if (!status) return null;
  const label = t.has(`status.${status}`) ? t(`status.${status}`) : status;
  const kind = kindOf(status);
  const time = at
    ? new Date(at).toLocaleTimeString(locale === "en" ? "en-IN" : locale, { hour: "numeric", minute: "2-digit" })
    : null;
  return (
    <div className="kb-hide flex justify-end px-3 pt-1.5 sm:px-4">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        title={open ? undefined : [label, error].filter(Boolean).join(" · ")}
        className={cn(
          "inline-flex max-w-full items-center gap-1.5 rounded-full border bg-card px-2.5 py-1 text-xs text-muted-foreground",
          "transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          kind === "replied" ? "border-border" : "border-status-warning/40",
        )}
      >
        <Sparkles
          className={cn("size-3 shrink-0", kind === "replied" ? "text-primary" : "text-status-warning")}
          aria-hidden
        />
        <span className="shrink-0 font-semibold text-foreground">{t(`chip.${kind}`)}</span>
        {open ? <span className="min-w-0 text-left">{label}</span> : null}
        {time ? <span className="shrink-0 tabular-nums">· {time}</span> : null}
      </button>
    </div>
  );
}
