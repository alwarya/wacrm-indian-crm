"use client";

import { useState, useEffect, useCallback } from "react";
import { Sparkles, Hand, Undo2, Loader2 } from "lucide-react";
import { parseHandoverSummary } from "@/lib/ai/handover-summary-lines";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { useTranslations } from "next-intl";
import { useAuth } from "@/hooks/use-auth";
import { fetchAiAccountStatus } from "@/lib/ai/account-status-cache";

interface AiThreadBannerProps {
  conversationId: string;
  /** `conversations.ai_autoreply_disabled` — bot paused on this thread. */
  disabled: boolean;
  /** `conversations.ai_handoff_summary` — note the bot left on handoff. */
  handoffSummary?: string | null;
  /** `conversations.handover_summary` — wants / tried / missing lines
   *  written when someone took over or the bot handed off. */
  handoverSummary?: string | null;
  /** Current assignee; when a human owns the thread the bot won't run,
   *  so the "AI active" banner is suppressed. */
  assignedAgentId?: string | null;
  /** The acting agent — "Take over" assigns the thread to them. */
  currentUserId?: string | null;
  /** Called after a successful toggle so the parent can patch its local
   *  conversation state (the realtime UPDATE also arrives, but this keeps
   *  the banner instant). */
  onChange?: (patch: {
    ai_autoreply_disabled: boolean;
    assigned_agent_id?: string | null;
  }) => void;
}

/**
 * Inbox banner that surfaces + controls the AI auto-reply bot per
 * conversation:
 *   - bot active here → "AI is replying automatically" + [Take over]
 *   - bot paused here → the handoff note (if any) + [Resume AI]
 * Renders nothing when the account has no auto-reply configured, or when
 * the bot is active but a human already owns the thread (nothing to do).
 */
export function AiThreadBanner({
  conversationId,
  disabled,
  handoffSummary,
  handoverSummary,
  assignedAgentId,
  currentUserId,
  onChange,
}: AiThreadBannerProps) {
  const t = useTranslations("Inbox.aiBanner");
  const { accountId } = useAuth();
  const [autoReplyOn, setAutoReplyOn] = useState<boolean | null>(null);
  const [busy, setBusy] = useState(false);
  // Optimistic local mirror of the pause flag so the banner flips
  // instantly on click; re-seeds whenever the thread (or its server
  // state via realtime) changes.
  const [paused, setPaused] = useState(disabled);
  useEffect(() => setPaused(disabled), [conversationId, disabled]);
  // After Take over, the summary is written in the background and arrives
  // over realtime; until then say it's coming. Stops waiting after 30 s.
  const [awaitingSummary, setAwaitingSummary] = useState(false);
  useEffect(() => setAwaitingSummary(false), [conversationId, handoverSummary]);
  useEffect(() => {
    if (!awaitingSummary) return;
    const timer = setTimeout(() => setAwaitingSummary(false), 30_000);
    return () => clearTimeout(timer);
  }, [awaitingSummary]);
  const summaryLines = parseHandoverSummary(handoverSummary);

  useEffect(() => {
    if (!accountId) return;
    let alive = true;
    fetchAiAccountStatus(accountId).then((s) => alive && setAutoReplyOn(s.autoReplyOn));
    return () => {
      alive = false;
    };
  }, [accountId]);

  const toggle = useCallback(
    async (paused: boolean) => {
      setBusy(true);
      try {
        const res = await fetch(`/api/ai/autoreply/${conversationId}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          // "Take over" also assigns the thread to the acting agent.
          body: JSON.stringify({ paused, assign_to_me: paused }),
        });
        if (!res.ok) {
          const j = await res.json().catch(() => ({}));
          toast.error(j?.error ?? t("updateError"));
          return;
        }
        setPaused(paused);
        if (paused) setAwaitingSummary(true);
        onChange?.({
          ai_autoreply_disabled: paused,
          // Take over assigns to the acting agent; resume releases only
          // the caller's own assignment. The realtime UPDATE reconciles
          // the exact value either way.
          ...(paused
            ? currentUserId
              ? { assigned_agent_id: currentUserId }
              : {}
            : { assigned_agent_id: null }),
        });
        // No success toast: the banner itself flips at once, and on phones
        // a toast would sit on top of the message box.
      } catch {
        toast.error(t("networkError"));
      } finally {
        setBusy(false);
      }
    },
    [conversationId, currentUserId, onChange, t],
  );

  // Account has no auto-reply → nothing to show. (Still loading → nothing.)
  if (!autoReplyOn) return null;

  // Paused here (a human took over, or the model handed off).
  if (paused) {
    return (
      <Banner tone="muted" top={summaryLines.length > 0}>
        <div className="min-w-0 flex-1">
          <p className="truncate font-medium text-foreground">{t("pausedTitle")}</p>
          {summaryLines.length > 0 ? (
            <SummaryLines lines={summaryLines} t={t} />
          ) : awaitingSummary ? (
            <p className="flex items-center gap-1 text-muted-foreground">
              <Loader2 className="h-3 w-3 animate-spin" />
              {t("summaryWriting")}
            </p>
          ) : handoffSummary ? (
            <p className="hidden truncate text-muted-foreground sm:block" title={handoffSummary}>
              {handoffSummary}
            </p>
          ) : null}
        </div>
        <BannerButton onClick={() => toggle(false)} busy={busy} icon={Undo2}>
          {t("resume")}
        </BannerButton>
      </Banner>
    );
  }

  // Active, but a human already owns it → the bot won't fire; no banner.
  if (assignedAgentId) return null;

  // Active on this thread. When the bot has asked for a person, show
  // what the customer wants before anyone presses Take over.
  const showLines = !!handoffSummary && summaryLines.length > 0;
  return (
    <Banner tone="primary" top={showLines}>
      <div className="min-w-0 flex-1">
        <div className="flex min-w-0 items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5 flex-shrink-0 text-primary" />
          <span className="truncate font-medium text-foreground">
            {t("activeText")}
          </span>
        </div>
        {showLines ? <SummaryLines lines={summaryLines} t={t} /> : null}
      </div>
      <BannerButton onClick={() => toggle(true)} busy={busy} icon={Hand}>
        {t("takeOver")}
      </BannerButton>
    </Banner>
  );
}

/** Wants / Tried / Missing, one short line each; on phones too. */
function SummaryLines({
  lines,
  t,
}: {
  lines: ReturnType<typeof parseHandoverSummary>;
  t: ReturnType<typeof useTranslations>;
}) {
  return (
    <dl className="mt-1 space-y-0.5" aria-label={t("summaryTitle")}>
      {lines.map((line) => (
        <div key={line.label} className="flex gap-1.5">
          <dt className="w-14 flex-shrink-0 font-medium text-foreground">
            {t(`summary${line.label}`)}
          </dt>
          <dd className="min-w-0 break-words text-muted-foreground">{line.text}</dd>
        </div>
      ))}
    </dl>
  );
}

function Banner({
  tone,
  top = false,
  children,
}: {
  tone: "primary" | "muted";
  /** Align to the top when the banner carries summary lines. */
  top?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex gap-2 border-b px-3 py-1.5 text-xs sm:gap-3 sm:px-4 sm:py-2",
        top ? "items-start" : "items-center",
        tone === "primary"
          ? "border-primary/20 bg-primary/5"
          : "border-border bg-muted/40",
      )}
    >
      {children}
    </div>
  );
}

function BannerButton({
  onClick,
  busy,
  icon: Icon,
  children,
}: {
  onClick: () => void;
  busy: boolean;
  icon: typeof Hand;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={busy}
      className="inline-flex flex-shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-border bg-card px-2 py-0.5 font-medium sm:px-2.5 sm:py-1 text-foreground transition-colors hover:bg-muted disabled:opacity-60"
    >
      {busy ? (
        <Loader2 className="h-3 w-3 animate-spin" />
      ) : (
        <Icon className="h-3 w-3" />
      )}
      {children}
    </button>
  );
}
