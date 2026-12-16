"use client";

import { useEffect, useState } from "react";
import type { Deal, PipelineStage } from "@/types";
import { Bell, Calendar, Check, MessageSquare, X } from "lucide-react";
import { formatCurrency } from "@/lib/currency";
import { useAuth } from "@/hooks/use-auth";
import { useLocale, useTranslations } from "next-intl";
import { formatPhoneDisplay } from "@/lib/whatsapp/wa-identity";

interface DealCardProps {
  deal: Deal;
  stage: PipelineStage | null;
  onEdit: (deal: Deal) => void;
  isOverlay?: boolean;
}

function formatDate(dateStr: string, locale: string) {
  return new Date(dateStr).toLocaleDateString(locale, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function initials(name?: string, fallback?: string) {
  const source = (name || fallback || "?").trim();
  if (!source) return "?";
  return source.charAt(0).toUpperCase();
}

const NOW_REFRESH_MS = 60_000;

/** Current time held in state so render stays pure; refreshed every minute. */
function useNow() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), NOW_REFRESH_MS);
    return () => window.clearInterval(id);
  }, []);
  return now;
}

export function DealCard({ deal, stage, onEdit, isOverlay }: DealCardProps) {
  const t = useTranslations("Pipelines.card");
  const { defaultCurrency } = useAuth();
  const locale = useLocale();
  const now = useNow();
  const contactLabel = deal.contact?.name || deal.contact?.phone || t("noContact");
  const assigneeLabel = deal.assignee?.full_name || null;
  const currency = deal.currency || defaultCurrency || "INR";

  const followupTiming = deal.next_followup_at
    ? (() => {
        const diffMs = new Date(deal.next_followup_at).getTime() - now;
        if (diffMs < 0) return "overdue";
        if (diffMs < 24 * 60 * 60 * 1000) return "soon";
        return "scheduled";
      })()
    : null;

  return (
    <button
      type="button"
      onClick={(e) => {
        // `onClick` still fires after a non-drag tap because the PointerSensor
        // requires 5px movement before it counts as a drag.
        if (isOverlay) return;
        e.stopPropagation();
        onEdit(deal);
      }}
      className={`group relative w-full cursor-pointer rounded-2xl border border-border/60 bg-card px-3.5 py-3 text-left shadow-[0_1px_2px_rgba(11,20,26,0.08),0_6px_16px_-10px_rgba(11,20,26,0.25)] transition-all ${
        isOverlay
          ? "shadow-xl"
          : "hover:-translate-y-0.5 hover:border-border hover:shadow-[0_2px_4px_rgba(11,20,26,0.1),0_12px_24px_-10px_rgba(11,20,26,0.3)]"
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <h4 className="flex flex-1 items-start gap-2 text-sm font-semibold leading-snug text-foreground break-words">
          <span
            aria-hidden
            className="mt-1.5 size-2 shrink-0 rounded-full"
            style={{ backgroundColor: stage?.color ?? "#94a3b8" }}
          />
          <span className="min-w-0">{deal.title}</span>
        </h4>
        {deal.status === "won" && (
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-green-500/15 px-2 py-0.5 text-xs font-semibold text-green-600">
            <Check className="h-3 w-3" />
            {t("won")}
          </span>
        )}
        {deal.status === "lost" && (
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-red-500/15 px-2 py-0.5 text-xs font-semibold text-red-500">
            <X className="h-3 w-3" />
            {t("lost")}
          </span>
        )}
      </div>

      {/* Contact row */}
      <div className="mt-2 flex items-center gap-2">
        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-border bg-card text-xs font-semibold text-foreground">
          {initials(deal.contact?.name, deal.contact?.phone)}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-medium text-foreground">{contactLabel}</p>
          {deal.contact?.name && deal.contact?.phone && (
            <p className="truncate text-xs text-muted-foreground">{formatPhoneDisplay(deal.contact.phone)}</p>
          )}
        </div>
      </div>

      {deal.last_message_text && (
        <div className="mt-2 flex items-start gap-1.5 rounded-md bg-background/80 px-2 py-1 text-xs text-muted-foreground">
          <MessageSquare className="mt-0.5 h-3 w-3 shrink-0 text-primary/70" />
          <span className="line-clamp-1">{deal.last_message_text}</span>
        </div>
      )}

      <div className="mt-2 flex items-center justify-between gap-2">
        <span className="text-sm font-bold text-primary">
          {formatCurrency(deal.value, currency)}
        </span>
        {deal.expected_close_date && (
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <Calendar className="h-3 w-3" />
            {formatDate(deal.expected_close_date, locale)}
          </span>
        )}
      </div>

      {deal.next_followup_at && (
        <div
          className={`mt-2 flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium ${
            followupTiming === "overdue"
              ? "bg-red-500/10 text-red-600"
              : followupTiming === "soon"
                ? "bg-amber-500/15 text-amber-700"
                : "border border-border/50 bg-card text-muted-foreground"
          }`}
        >
          <Bell className="h-3 w-3 shrink-0" />
          <span className="truncate">
            Follow-up:{" "}
            {new Date(deal.next_followup_at).toLocaleString("en-IN", {
              month: "short",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>
        </div>
      )}

      {assigneeLabel && (
        <div className="mt-2 flex items-center justify-between gap-2 border-t border-border/40 pt-1.5">
          <span className="truncate text-xs text-muted-foreground">{assigneeLabel}</span>
          <span
            title={assigneeLabel}
            className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xs font-semibold text-primary"
          >
            {initials(assigneeLabel)}
          </span>
        </div>
      )}
    </button>
  );
}
