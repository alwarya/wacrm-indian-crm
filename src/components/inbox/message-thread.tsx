"use client";

import { useState, useEffect, useLayoutEffect, useCallback, useRef, useMemo } from "react";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { isDemoModeBrowser } from "@/lib/demo/mode";
import {
  AI_FALLBACK_NEEDS_HUMAN_REPLY,
  evaluateAiSafetyAndReply,
} from "@/lib/ai/safety";
import { usePresence } from "@/hooks/use-presence";
import { PresenceDot } from "@/components/presence/presence-dot";
import { presenceLabel } from "@/lib/presence";
import { cn } from "@/lib/utils";
import type {
  Conversation,
  Message,
  MessageReaction,
  Contact,
  ConversationStatus,
  MessageTemplate,
  Profile,
  InteractiveMessagePayload,
} from "@/types";
import {
  MessageSquare,
  ChevronDown,
  UserPlus,
  Check,
  Clock,
  ArrowLeft,
  RefreshCw,
  PanelRightOpen,
  PanelRightClose,
  CheckCircle2,
  RotateCcw,
  MessageSquarePlus,
  Bot,
  Pause,
  Play,
  FlaskConical,
  UserRound,
  AlertTriangle,
  LayoutTemplate,
  Send,
} from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton, SkeletonGroup } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { format, isToday, isYesterday, differenceInHours } from "date-fns";
import { useLocale, useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MessageBubble } from "./message-bubble";
import { MessageActions } from "./message-actions";
import { MediaLightbox } from "./media-lightbox";
import { collectMediaGallery } from "@/lib/media/gallery";
import {
  MessageComposer,
  CHAT_MEDIA_BUCKET,
  type SendMediaPayload,
} from "./message-composer";
import { deleteAccountMedia } from "@/lib/storage/upload-media";
import { TemplatePicker } from "./template-picker";
import { useApprovedTemplates } from "@/hooks/use-approved-templates";
import {
  explainSendError,
  type SendErrorAction,
  type SendErrorInput,
} from "@/lib/whatsapp/send-error-explain";
import { AiThreadBanner } from "./ai-thread-banner";
import { AiLastOutcome } from "./ai-last-outcome";
import { avatarColor } from "@/lib/avatar-color";
import { buildReplyPreview } from "./reply-quote";
import { InvoiceDialog } from "@/components/inbox/invoice-dialog";
import {
  CatalogueDialog,
  PaymentLinkDialog,
  AppointmentDialog,
} from "./money-tools-dialogs";
import {
  renderTemplateBody,
  templateHeaderMediaUrl,
} from "@/lib/whatsapp/template-body";
import {
  matchMessageTemplate,
  templateNamesInMessages,
} from "@/lib/whatsapp/template-message-view";
import { contactHandle, contactHandleDisplay } from "@/lib/whatsapp/wa-identity";
import { resolveAssignmentResult } from "@/lib/inbox/assignment";
import {
  businessReactionOn,
  withBusinessReaction,
} from "@/lib/inbox/business-reaction";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  confirmedSendUpdate,
  isTempMessage,
  newTempMessageId,
} from "@/lib/inbox/optimistic-messages";

const MESSAGE_PAGE_SIZE = 200;

interface ReplyDraft {
  id: string;
  authorLabel: string;
  preview: string;
}

interface MessageThreadProps {
  conversation: Conversation | null;
  contact: Contact | null;
  messages: Message[];
  onMessagesLoaded: (messages: Message[], conversationId: string) => void;
  onOlderMessagesLoaded?: (messages: Message[]) => void;
  onNewMessage: (message: Message) => void;
  onUpdateMessage: (id: string, updates: Partial<Message>) => void;
  onStatusChange: (conversationId: string, status: ConversationStatus) => void;
  onAssignChange: (
    conversationId: string,
    assignedAgentId: string | null,
  ) => void;
  /**
   * On mobile, the thread is shown full-screen with the conversation list
   * hidden. This callback lets the page deselect the active conversation
   * and reveal the list again. Rendered as a back-arrow in the header on
   * mobile only.
   */
  onBack?: () => void;
  /**
   * Increment to force the messages + reactions fetch effects to refire.
   * Parent bumps this on realtime reconnect / tab visibility → visible
   * so the open thread catches up on any events sent while the WS was
   * disconnected or the tab was throttled. Optional so existing callers
   * keep working.
   */
  resyncToken?: number;
  /**
   * Fired by the manual-refresh button in the thread header. The parent
   * typically bumps the same `resyncToken` it controls — this gives the
   * user a way to force a refetch when they suspect realtime missed an
   * event (or they're impatient). Optional so existing callers keep
   * working; the button is only rendered when this is provided.
   */
  onRefresh?: () => void;
  /**
   * Desktop-only contact-panel toggle. The page owns the open/closed
   * state (it's the one that renders the sidebar), so the thread just
   * reflects it and asks the page to flip it. Both optional so existing
   * callers keep working; the toggle button only renders when
   * `onToggleContactPanel` is wired up.
   */
  contactPanelOpen?: boolean;
  onToggleContactPanel?: () => void;
}

/** Read POST /api/whatsapp/send's error body into explainSendError input. */
/** Bubble-shaped placeholders: customer left, you right, like a real chat. */
function MessageThreadSkeleton({ label }: { label: string }) {
  const rows: { mine: boolean; w: string; h: string }[] = [
    { mine: false, w: "w-48", h: "h-10" },
    { mine: false, w: "w-64", h: "h-14" },
    { mine: true, w: "w-56", h: "h-10" },
    { mine: false, w: "w-40", h: "h-10" },
    { mine: true, w: "w-72", h: "h-16" },
    { mine: true, w: "w-36", h: "h-10" },
  ];
  return (
    <SkeletonGroup label={label} className="space-y-2">
      <div className="mb-4 flex justify-center">
        <Skeleton className="h-6 w-20 rounded-full" />
      </div>
      {rows.map((r, i) => (
        <div key={i} className={cn("flex", r.mine ? "justify-end" : "justify-start")}>
          <Skeleton
            className={cn(
              "max-w-[75%] rounded-2xl",
              r.mine
                ? "rounded-br-md bg-[#d9fdd3]/70 dark:bg-[#005c4b]/50"
                : "rounded-bl-md bg-card",
              r.w,
              r.h,
            )}
          />
        </div>
      ))}
    </SkeletonGroup>
  );
}

function sendFailure(payload: unknown, reason: string): SendErrorInput {
  const p = (payload ?? {}) as { code?: unknown; meta_code?: unknown };
  return {
    raw: reason,
    appCode: typeof p.code === "string" ? p.code : null,
    metaCode: typeof p.meta_code === "number" ? p.meta_code : null,
  };
}

function formatDateSeparator(dateStr: string, t: ReturnType<typeof useTranslations>, locale: string): string {
  const date = new Date(dateStr);
  if (isToday(date)) return t("today");
  if (isYesterday(date)) return t("yesterday");
  return date.toLocaleDateString(locale, { month: "long", day: "numeric", year: "numeric" });
}

function groupMessagesByDate(messages: Message[]) {
  const groups: { date: string; messages: Message[] }[] = [];
  let currentDate = "";

  for (const msg of messages) {
    const day = format(new Date(msg.created_at), "yyyy-MM-dd");
    if (day !== currentDate) {
      currentDate = day;
      groups.push({ date: msg.created_at, messages: [msg] });
    } else {
      groups[groups.length - 1].messages.push(msg);
    }
  }

  return groups;
}

const STATUS_OPTIONS: { label: string; value: ConversationStatus; color: string }[] = [
  { label: "Open", value: "open", color: "text-primary" },
  { label: "Pending", value: "pending", color: "text-amber-400" },
  { label: "Closed", value: "closed", color: "text-muted-foreground" },
];

/**
 * Chat canvas behind the bubbles (active thread and empty state): a calm,
 * plain tint one step off the page colour, so white incoming and green
 * outgoing bubbles read clearly without a busy pattern behind them.
 *
 * Defined once at module scope so the two render paths can't drift.
 */
const CHAT_BG_CLASSES = "bg-[#f5f2ed] dark:bg-background";

export function MessageThread({
  conversation,
  contact,
  messages,
  onMessagesLoaded,
  onOlderMessagesLoaded,
  onNewMessage,
  onUpdateMessage,
  onStatusChange,
  onAssignChange,
  onBack,
  resyncToken = 0,
  onRefresh,
  contactPanelOpen,
  onToggleContactPanel,
}: MessageThreadProps) {
  const t = useTranslations("Inbox.messageThread");
  const locale = useLocale();
  const tTimer = useTranslations("Inbox.sessionTimer");
  const tQuote = useTranslations("Inbox.replyQuote");

  const { user, account, isDemoMode } = useAuth();
  const [simModalOpen, setSimModalOpen] = useState(false);
  const [simText, setSimText] = useState("10% discount milega?");
  const [simSending, setSimSending] = useState(false);
  const [catalogueOpen, setCatalogueOpen] = useState(false);
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [appointmentOpen, setAppointmentOpen] = useState(false);
  const [invoiceOpen, setInvoiceOpen] = useState(false);

  // Module 4: AI Takeover UX state
  const [aiPaused, setAiPaused] = useState<boolean>(
    Boolean(conversation?.ai_autoreply_disabled),
  );
  const [tookOverByHuman, setTookOverByHuman] = useState(false);
  const [aiToggleBusy, setAiToggleBusy] = useState(false);
  // Short-lived "You took over · AI paused" line above the composer.
  const [aiNotice, setAiNotice] = useState<"tookOver" | "paused" | "resumed" | null>(null);
  useEffect(() => {
    if (!aiNotice) return;
    const id = window.setTimeout(() => setAiNotice(null), 4000);
    return () => window.clearTimeout(id);
  }, [aiNotice]);
  useEffect(() => setAiNotice(null), [conversation?.id]);

  useEffect(() => {
    setAiPaused(Boolean(conversation?.ai_autoreply_disabled));
    if (!conversation?.ai_autoreply_disabled) {
      setTookOverByHuman(false);
    }
  }, [conversation?.id, conversation?.ai_autoreply_disabled]);

  useEffect(() => {
    setTookOverByHuman(false);
  }, [conversation?.id]);

  const needsHuman = useMemo(() => {
    if (conversation?.ai_handoff_summary) return true;
    return messages.some(
      (m) =>
        m.sender_type === "bot" &&
        m.content_text?.includes(AI_FALLBACK_NEEDS_HUMAN_REPLY),
    );
  }, [conversation?.ai_handoff_summary, messages]);

  const handleToggleAi = useCallback(
    async (paused: boolean, tookOver = false) => {
      if (!conversation) return;
      setAiToggleBusy(true);
      setAiPaused(paused);
      setTookOverByHuman(paused ? tookOver : false);

      try {
        const demoActive = isDemoMode || isDemoModeBrowser();
        if (demoActive) {
          const supabase = createClient();
          await supabase
            .from("conversations")
            .update({
              ai_autoreply_disabled: paused,
              ...(paused ? {} : { ai_handoff_summary: null }),
            })
            .eq("id", conversation.id);
        } else {
          const res = await fetch(`/api/ai/autoreply/${conversation.id}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ paused, assign_to_me: false }),
          });
          if (!res.ok) {
            throw new Error("Failed to update AI status");
          }
        }
        // A small chip above the composer, not a toast: on phones a toast
        // lands right on top of the message box while the person types.
        setAiNotice(tookOver ? "tookOver" : paused ? "paused" : "resumed");
      } catch {
        setAiPaused(!paused);
        setTookOverByHuman(false);
        setAiNotice(null);
        toast.error(t("aiStatusFailed"));
      } finally {
        setAiToggleBusy(false);
      }
    },
    [conversation, isDemoMode, t],
  );

  const handleHumanTyping = useCallback(() => {
    if (!aiPaused && !aiToggleBusy) {
      void handleToggleAi(true, true);
    }
  }, [aiPaused, aiToggleBusy, handleToggleAi]);
  const { getPresence, getRow, now } = usePresence();
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const scrollAnchorRef = useRef<{ scrollHeight: number; scrollTop: number } | null>(null);
  const [olderPages, setOlderPages] = useState<{
    conversationId: string;
    hasOlder: boolean;
  } | null>(null);
  const [loadingOlder, setLoadingOlder] = useState(false);
  const [templateModalOpen, setTemplateModalOpen] = useState(false);
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [profilesVersion, setProfilesVersion] = useState(0);
  const [reactions, setReactions] = useState<MessageReaction[]>([]);
  const [sentTemplates, setSentTemplates] = useState<MessageTemplate[]>([]);
  const sentTemplateNames = useMemo(
    () => templateNamesInMessages(messages).join("\n"),
    [messages],
  );
  useEffect(() => {
    if (!sentTemplateNames) return;

    const supabase = createClient();
    let cancelled = false;

    (async () => {
      const { data, error } = await supabase
        .from("message_templates")
        .select("*")
        .in("name", sentTemplateNames.split("\n"));

      if (cancelled) return;
      if (error) {
        console.error("Failed to fetch sent templates:", error);
        return;
      }
      setSentTemplates((data as MessageTemplate[]) ?? []);
    })();

    return () => {
      cancelled = true;
    };
  }, [sentTemplateNames]);
  // Purely visual spin state for the manual-refresh button. The actual
  // refetch is fire-and-forget through `onRefresh` (which bumps the
  // parent's resyncToken); the 700ms spin is just feedback so the click
  // doesn't feel like a no-op. Cleared via the timer ref on unmount.
  const [isRefreshing, setIsRefreshing] = useState(false);
  const refreshTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    return () => {
      if (refreshTimerRef.current !== null) {
        clearTimeout(refreshTimerRef.current);
      }
    };
  }, []);
  const handleRefreshClick = useCallback(() => {
    if (isRefreshing || !onRefresh) return;
    setIsRefreshing(true);
    onRefresh();
    refreshTimerRef.current = setTimeout(() => {
      setIsRefreshing(false);
      refreshTimerRef.current = null;
    }, 700);
  }, [isRefreshing, onRefresh]);
  const [replyTo, setReplyTo] = useState<ReplyDraft | null>(null);
  // Which attachment the media viewer is showing. Lives here rather than in
  // the bubble so the viewer can page through every image/video in the
  // thread (issue #373). Paired with the conversation it belongs to and read
  // back through that check below, so switching threads closes the viewer
  // without an effect racing the messages refetch.
  const [openMedia, setOpenMedia] = useState<{
    conversationId: string;
    messageId: string;
  } | null>(null);

  // Profiles are bounded by RLS to rows the current user is allowed to
  // see — today that's just the current user, but the dropdown keeps the
  // shape ready for shared-team workspaces without a refactor.
  useEffect(() => {
    let cancelled = false;
    const supabase = createClient();
    supabase
      .from("profiles")
      .select("*")
      .order("full_name")
      .then(({ data, error }) => {
        if (cancelled) return;
        if (error) {
          console.error("Failed to fetch profiles:", error);
          return;
        }
        setProfiles((data as Profile[]) ?? []);
      });
    return () => {
      cancelled = true;
    };
  }, [profilesVersion]);

  // 24-hour session timer
  const sessionInfo = useMemo(() => {
    if (!messages.length) return { expired: false, remaining: "" };

    // Find last customer message
    const lastCustomerMsg = [...messages]
      .reverse()
      .find((m) => m.sender_type === "customer");

    if (!lastCustomerMsg) return { expired: true, remaining: tTimer("noCustomerMessages") };

    const hoursSince = differenceInHours(new Date(), new Date(lastCustomerMsg.created_at));
    const expired = hoursSince >= 24;

    if (expired) {
      return { expired: true, remaining: tTimer("expired") };
    }

    const hoursLeft = 24 - hoursSince;
    const remaining =
      hoursLeft >= 1
        ? tTimer("xhRemaining", { hours: Math.floor(hoursLeft) })
        : tTimer("xmRemaining", { minutes: Math.floor(hoursLeft * 60) });

    return { expired, remaining };
  }, [messages, tTimer]);

  // Once the 24-hour window closes only a template can go out, so the
  // composer bar needs to know whether the account has one it can send.
  const approvedTemplates = useApprovedTemplates(sessionInfo.expired);
  const hasApprovedTemplates = approvedTemplates.loading
    ? null
    : approvedTemplates.templates.length > 0;

  // Store latest callback in a ref so fetchMessages doesn't need to
  // depend on `onMessagesLoaded` — otherwise parent re-renders cause
  // fetchMessages to change → useEffect re-fires → refetch → realtime
  // UPDATE on conversations.unread_count → parent re-renders → LOOP.
  // The ref is written inside an effect so the mutation doesn't happen
  // during render (React 19 refs rule); consumers only read `.current`
  // inside the async fetch completion, which runs after the render.
  const onMessagesLoadedRef = useRef(onMessagesLoaded);
  useEffect(() => {
    onMessagesLoadedRef.current = onMessagesLoaded;
  });

  const conversationId = conversation?.id;
  const hasUnread = (conversation?.unread_count ?? 0) > 0;
  const hasOlderMessages =
    !!olderPages && olderPages.conversationId === conversationId && olderPages.hasOlder;

  const mediaMessageId =
    openMedia && openMedia.conversationId === conversationId
      ? openMedia.messageId
      : null;
  const handleMediaChange = useCallback(
    (messageId: string | null) => {
      setOpenMedia(
        messageId && conversationId ? { conversationId, messageId } : null,
      );
    },
    [conversationId],
  );

  // Fetch messages whenever the selected conversation changes. Kept
  // separate from the unread-reset effect so that incoming messages
  // arriving while the thread is open don't trigger a full refetch —
  // they only flip hasUnread, which only the reset effect listens to.
  useEffect(() => {
    if (!conversationId) return;

    const supabase = createClient();
    let cancelled = false;

    (async () => {
      setLoading(true);

      const { data, error } = await supabase
        .from("messages")
        .select("*")
        .eq("conversation_id", conversationId)
        .order("created_at", { ascending: false })
        .order("id", { ascending: false })
        .limit(MESSAGE_PAGE_SIZE);

      if (cancelled) return;

      if (error) {
        console.error("Failed to fetch messages:", error);
      } else {
        const newestPage = ((data ?? []) as Message[]).slice().reverse();
        setOlderPages({
          conversationId,
          hasOlder: newestPage.length === MESSAGE_PAGE_SIZE,
        });
        onMessagesLoadedRef.current(newestPage, conversationId);
      }

      if (!cancelled) setLoading(false);
    })();

    return () => {
      cancelled = true;
    };
    // `resyncToken` is included so the parent can force a refetch when
    // the realtime channel reconnects or the tab regains focus —
    // realtime is best-effort and any message events sent while the WS
    // was disconnected or throttled are otherwise lost.
  }, [conversationId, resyncToken]);

  const loadOlderMessages = useCallback(async () => {
    const oldest = messages.find((m) => !isTempMessage(m));
    if (!conversationId || !oldest || loadingOlder) return;
    setLoadingOlder(true);
    try {
      const { data, error } = await createClient()
        .from("messages")
        .select("*")
        .eq("conversation_id", conversationId)
        .lte("created_at", oldest.created_at)
        .order("created_at", { ascending: false })
        .order("id", { ascending: false })
        .limit(MESSAGE_PAGE_SIZE);
      if (error) {
        console.error("Failed to fetch older messages:", error);
        toast.error(t("loadOlderFailed"));
        return;
      }
      const olderPage = ((data ?? []) as Message[]).slice().reverse();
      setOlderPages({
        conversationId,
        hasOlder: olderPage.length === MESSAGE_PAGE_SIZE,
      });
      const knownIds = new Set(messages.map((m) => m.id));
      const el = scrollRef.current;
      if (el && olderPage.some((m) => !knownIds.has(m.id))) {
        scrollAnchorRef.current = {
          scrollHeight: el.scrollHeight,
          scrollTop: el.scrollTop,
        };
      }
      onOlderMessagesLoaded?.(olderPage);
    } finally {
      setLoadingOlder(false);
    }
  }, [conversationId, loadingOlder, messages, onOlderMessagesLoaded, t]);

  // Reactions fetch — pulls the current state from the DB. Kept separate
  // from the channel subscription below so a `resyncToken` bump just
  // refetches the rows without also tearing down and rebuilding the
  // realtime channel.
  useEffect(() => {
    if (!conversationId) {
      setReactions([]);
      return;
    }
    const supabase = createClient();
    let cancelled = false;

    (async () => {
      const { data, error } = await supabase
        .from("message_reactions")
        .select("*")
        .eq("conversation_id", conversationId);
      if (cancelled) return;
      if (error) {
        console.error("Failed to fetch reactions:", error);
        return;
      }
      setReactions((data as MessageReaction[]) ?? []);
    })();

    return () => {
      cancelled = true;
    };
  }, [conversationId, resyncToken]);

  // Reactions realtime subscription per conversation. Subscribing here
  // (not at the page level) keeps the channel scoped to the visible
  // conversation and avoids cross-conversation chatter on a busy inbox.
  useEffect(() => {
    if (!conversationId) return;
    const supabase = createClient();

    const channel = supabase
      .channel(`reactions:${conversationId}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "message_reactions",
          filter: `conversation_id=eq.${conversationId}`,
        },
        (payload) => {
          const row = payload.new as MessageReaction;
          setReactions((prev) => {
            if (prev.some((r) => r.id === row.id)) return prev;
            // Swap any matching optimistic temp row for the real one so
            // the pill doesn't double up after a successful POST.
            const tempIdx = prev.findIndex(
              (r) =>
                r.id.startsWith("temp-") &&
                r.message_id === row.message_id &&
                r.actor_type === row.actor_type &&
                r.actor_id === row.actor_id,
            );
            if (tempIdx >= 0) {
              const copy = prev.slice();
              copy[tempIdx] = row;
              return copy;
            }
            return [...prev, row];
          });
        },
      )
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "message_reactions",
          filter: `conversation_id=eq.${conversationId}`,
        },
        (payload) => {
          const row = payload.new as MessageReaction;
          setReactions((prev) => prev.map((r) => (r.id === row.id ? row : r)));
        },
      )
      .on(
        "postgres_changes",
        {
          event: "DELETE",
          schema: "public",
          table: "message_reactions",
          filter: `conversation_id=eq.${conversationId}`,
        },
        (payload) => {
          const old = payload.old as Partial<MessageReaction>;
          if (!old?.id) return;
          setReactions((prev) => prev.filter((r) => r.id !== old.id));
        },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [conversationId]);

  // Clear any in-progress reply draft when the active conversation changes —
  // a quote pulled from conversation A shouldn't bleed into conversation B.
  useEffect(() => {
    setReplyTo(null);
  }, [conversationId]);

  // Reset the server-side unread_count to 0 whenever an unread count
  // surfaces on the active conversation — covers both (a) opening a
  // conversation that had unread messages and (b) new messages arriving
  // while the user is already viewing the thread (webhook server-bumps
  // unread_count to N+1; the realtime UPDATE propagates it into the
  // client, which re-runs this effect and flips it back to 0).
  //
  // Guarding on hasUnread prevents the eq-update loop: once unread_count
  // is 0 the condition is false, so no further UPDATE is issued.
  useEffect(() => {
    if (!conversationId || !hasUnread) return;
    const supabase = createClient();
    supabase
      .from("conversations")
      .update({ unread_count: 0 })
      .eq("id", conversationId)
      .then(({ error }) => {
        if (error) console.error("Failed to reset unread_count:", error);
      });
  }, [conversationId, hasUnread]);

  // Auto-scroll to bottom on new messages
  useLayoutEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const anchor = scrollAnchorRef.current;
    scrollAnchorRef.current = null;
    if (anchor) {
      el.scrollTop = el.scrollHeight - anchor.scrollHeight + anchor.scrollTop;
      return;
    }
    el.scrollTop = el.scrollHeight;
  }, [messages]);

  // Keep the latest message in view when the message area shrinks, e.g.
  // the phone keyboard opens, the composer grows, or a chip appears above
  // it. Only while the person was already at (or near) the bottom, so
  // reading older messages is never interrupted.
  useEffect(() => {
    const el = scrollRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const NEAR_BOTTOM_PX = 96;
    let pinned = true;
    const onScroll = () => {
      pinned = el.scrollHeight - el.scrollTop - el.clientHeight < NEAR_BOTTOM_PX;
    };
    const ro = new ResizeObserver(() => {
      if (pinned) el.scrollTop = el.scrollHeight;
    });
    el.addEventListener("scroll", onScroll, { passive: true });
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", onScroll);
      ro.disconnect();
    };
  }, [conversation?.id]);

  const handleSendNote = useCallback(
    async (text: string) => {
      if (!conversation || !user) return;
      const supabase = createClient();
      const { data, error } = await supabase
        .from("messages")
        .insert({
          conversation_id: conversation.id,
          sender_type: "agent",
          sender_id: user.id,
          content_type: "text",
          content_text: text,
          status: "read",
          is_internal: true,
        })
        .select()
        .single();

      if (error || !data) {
        toast.error("Failed to save internal note");
        return;
      }
      onNewMessage(data as Message);
      toast.success("Internal note added (team only)");
    },
    [conversation, user, onNewMessage],
  );

  const handleSimulateInbound = useCallback(async () => {
    if (!contact || !simText.trim()) return;
    setSimSending(true);
    try {
      const incomingText = simText.trim();
      const demoActive = isDemoMode || isDemoModeBrowser();
      const supabase = createClient();
      const nowIso = new Date().toISOString();

      if (demoActive && conversation) {
        // Insert customer message directly in Demo DB so it's instant & works with demo UUIDs
        const { data: custMsg } = await supabase
          .from("messages")
          .insert({
            conversation_id: conversation.id,
            sender_type: "customer",
            sender_id: null,
            content_type: "text",
            content_text: incomingText,
            status: "delivered",
            is_internal: false,
            ai_generated: false,
            created_at: nowIso,
          })
          .select("*")
          .maybeSingle();

        if (custMsg) {
          onNewMessage(custMsg as Message);
        }

        if (!aiPaused) {
          const aiResult = evaluateAiSafetyAndReply({
            customerText: incomingText,
            businessName: account?.name || "our shop",
          });
          // Safety rules decide hand-off first. When it's safe and an AI agent
          // is configured, let the real LLM write the reply (falls back to
          // the built-in rule reply if it isn't set up or the call fails).
          if (!aiResult.needsHuman) {
            try {
              const ctrl = new AbortController();
              const timer = setTimeout(() => ctrl.abort(), 20000);
              const draftRes = await fetch("/api/ai/draft", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ conversation_id: conversation.id }),
                signal: ctrl.signal,
              });
              clearTimeout(timer);
              if (draftRes.ok) {
                const d = (await draftRes.json()) as { draft?: string };
                if (d.draft?.trim()) aiResult.reply = d.draft.trim();
              }
            } catch {
              // keep rule-based reply
            }
          }
          const botTime = new Date(Date.now() + 250).toISOString();
          const { data: botMsg } = await supabase
            .from("messages")
            .insert({
              conversation_id: conversation.id,
              sender_type: "bot",
              sender_id: null,
              content_type: "text",
              content_text: aiResult.reply,
              status: "delivered",
              is_internal: false,
              ai_generated: true,
              created_at: botTime,
            })
            .select("*")
            .maybeSingle();

          if (botMsg) {
            onNewMessage(botMsg as Message);
          }

          await supabase
            .from("conversations")
            .update({
              last_message_text: aiResult.reply,
              last_message_at: botTime,
              last_inbound_at: nowIso,
              ...(aiResult.needsHuman
                ? {
                    ai_handoff_summary: "Needs Human: safety check triggered",
                    ai_autoreply_disabled: true,
                  }
                : {}),
            })
            .eq("id", conversation.id);

          if (aiResult.needsHuman) {
            setAiPaused(true);
          }
        } else {
          await supabase
            .from("conversations")
            .update({
              last_message_text: incomingText,
              last_message_at: nowIso,
              last_inbound_at: nowIso,
            })
            .eq("id", conversation.id);
        }

        toast.success("Simulated customer message in Demo ✅");
        setSimModalOpen(false);
        return;
      }

      const res = await fetch("/api/webhook/whatsapp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          simulate: true,
          from: contact.phone,
          name: contact.name,
          text: incomingText,
        }),
      });
      if (!res.ok) throw new Error("Simulation failed");

      toast.success("Simulated customer WhatsApp message received");
      setSimModalOpen(false);
      onRefresh?.();
    } catch {
      toast.error("Could not simulate incoming message");
    } finally {
      setSimSending(false);
    }
  }, [contact, simText, onRefresh, conversation, aiPaused, account?.name, onNewMessage, isDemoMode]);

  // Failed optimistic sends keep a way to resend them, keyed by temp id.
  // The failed bubble's Retry button calls it.
  const retryActions = useRef(new Map<string, () => void>());
  const tSendError = useTranslations("Inbox.sendError");

  /** Mark an optimistic bubble failed, in plain words, with Meta's raw reason kept. */
  const failSend = useCallback(
    (tempId: string, input: SendErrorInput, retry?: () => void) => {
      if (retry) retryActions.current.set(tempId, retry);
      else retryActions.current.delete(tempId);
      const info = explainSendError(input);
      // Short toast; the bubble carries the next step and the details.
      toast.error(tSendError(`${info.kind}.title`));
      onUpdateMessage(tempId, {
        status: "failed",
        error_code: info.code,
        error_title: info.raw,
        error_details: null,
        send_error_code: input.appCode ?? null,
      });
    },
    [onUpdateMessage, tSendError],
  );

  const deliverRef = useRef<
    (tempId: string, body: Record<string, unknown>, label: string) => Promise<void>
  >(async () => {});

  /** POST one text/template send for an optimistic bubble; retryable on failure. */
  const deliver = useCallback(
    async (tempId: string, body: Record<string, unknown>, label: string) => {
      const retry = () => {
        onUpdateMessage(tempId, {
          status: "sending",
          error_code: null,
          error_title: null,
          send_error_code: null,
        });
        void deliverRef.current(tempId, body, label);
      };
      try {
        const res = await fetch("/api/whatsapp/send", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        });
        const payload = await res.json().catch(() => ({}));
        if (!res.ok) {
          const reason = payload?.error || `HTTP ${res.status}`;
          console.error(`Failed to send ${label}:`, reason);
          failSend(tempId, sendFailure(payload, reason), retry);
          return;
        }
        retryActions.current.delete(tempId);
        // Success — the realtime INSERT event will replace the temp bubble
        // with the real DB row. If realtime hasn't arrived yet, at least
        // flip status to 'sent' so the UI stops showing "sending".
        onUpdateMessage(tempId, confirmedSendUpdate(payload));
      } catch (err) {
        console.error(`Failed to send ${label}:`, err);
        failSend(
          tempId,
          { raw: err instanceof Error ? err.message : null, appCode: "network" },
          retry,
        );
      }
    },
    [failSend, onUpdateMessage],
  );
  useEffect(() => {
    deliverRef.current = deliver;
  }, [deliver]);

  const handleSend = useCallback(
    async (text: string, replyToId?: string) => {
      if (!conversation) return;
      if (!aiPaused && !aiToggleBusy) {
        void handleToggleAi(true, true);
      }

      const tempId = newTempMessageId();

      // Optimistic update — shows the message immediately with "sending" status
      const optimisticMsg: Message = {
        id: tempId,
        conversation_id: conversation.id,
        sender_type: "agent",
        content_type: "text",
        content_text: text,
        status: "sending",
        created_at: new Date().toISOString(),
        reply_to_message_id: replyToId,
      };
      onNewMessage(optimisticMsg);
      setReplyTo(null);

      await deliver(
        tempId,
        {
          conversation_id: conversation.id,
          message_type: "text",
          content_text: text,
          reply_to_message_id: replyToId,
        },
        "message",
      );
    },
    [conversation, onNewMessage, deliver]
  );

  const handleSendMedia = useCallback(
    async (payload: SendMediaPayload) => {
      if (!conversation) return;

      // Documents show their filename in our own bubble (and to the
      // recipient as the Meta caption when no caption was typed); other
      // kinds use the caption as-is. Audio carries no caption.
      const contentText =
        payload.kind === "document"
          ? payload.caption || payload.filename || t("documentFallback")
          : payload.caption;

      const tempId = newTempMessageId();
      const optimisticMsg: Message = {
        id: tempId,
        conversation_id: conversation.id,
        sender_type: "agent",
        content_type: payload.kind,
        content_text: contentText,
        media_url: payload.mediaUrl,
        status: "sending",
        created_at: new Date().toISOString(),
        reply_to_message_id: payload.replyToId,
      };
      onNewMessage(optimisticMsg);
      setReplyTo(null);

      try {
        const res = await fetch("/api/whatsapp/send", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            conversation_id: conversation.id,
            message_type: payload.kind,
            media_url: payload.mediaUrl,
            content_text: contentText,
            filename: payload.filename,
            reply_to_message_id: payload.replyToId,
          }),
        });

        const data = await res.json().catch(() => ({}));

        if (!res.ok) {
          const reason = data?.error || `HTTP ${res.status}`;
          console.error("Failed to send media:", reason);
          failSend(tempId, sendFailure(data, reason));
          // The upload never reached the recipient — GC the orphaned
          // object rather than leaving it in the public bucket forever.
          void deleteAccountMedia(CHAT_MEDIA_BUCKET, payload.path).catch(() => {});
          return;
        }

        onUpdateMessage(tempId, confirmedSendUpdate(data));
      } catch (err) {
        console.error("Failed to send media:", err);
        failSend(tempId, {
          raw: err instanceof Error ? err.message : null,
          appCode: "network",
        });
        void deleteAccountMedia(CHAT_MEDIA_BUCKET, payload.path).catch(() => {});
      }
    },
    [conversation, onNewMessage, onUpdateMessage, failSend, t],
  );

  const handleSendInteractive = useCallback(
    async (payload: InteractiveMessagePayload, replyToId?: string) => {
      if (!conversation) return;

      const tempId = newTempMessageId();
      // Optimistic bubble — renders the buttons/list immediately via the
      // interactive_payload, same as the persisted row will.
      const optimisticMsg: Message = {
        id: tempId,
        conversation_id: conversation.id,
        sender_type: "agent",
        content_type: "interactive",
        content_text: payload.body,
        interactive_payload: payload,
        status: "sending",
        created_at: new Date().toISOString(),
        reply_to_message_id: replyToId,
      };
      onNewMessage(optimisticMsg);

      await deliver(
        tempId,
        {
          conversation_id: conversation.id,
          message_type: "interactive",
          interactive_payload: payload,
          reply_to_message_id: replyToId,
        },
        "interactive message",
      );
    },
    [conversation, onNewMessage, deliver],
  );

  const handleStatusChange = useCallback(
    async (status: ConversationStatus) => {
      if (!conversation) return;

      const supabase = createClient();
      await supabase
        .from("conversations")
        .update({ status, is_archived: status === "closed" })
        .eq("id", conversation.id);

      onStatusChange(conversation.id, status);
    },
    [conversation, onStatusChange]
  );

  const handleOpenTemplates = useCallback(() => {
    setTemplateModalOpen(true);
  }, []);

  const handleFailureAction = useCallback((action: SendErrorAction) => {
    if (action === "pick_template") setTemplateModalOpen(true);
  }, []);

  const handleSendTemplate = useCallback(
    async (
      template: MessageTemplate,
      values: {
        body: string[];
        headerText?: string;
        buttonParams?: Record<number, string>;
      },
    ) => {
      if (!conversation) return;

      const renderedBody = renderTemplateBody(template.body_text, values.body);
      const tempId = newTempMessageId();

      const optimisticMsg: Message = {
        id: tempId,
        conversation_id: conversation.id,
        sender_type: "agent",
        content_type: "template",
        content_text: renderedBody,
        media_url: templateHeaderMediaUrl(template) ?? undefined,
        template_name: template.name,
        status: "sending",
        created_at: new Date().toISOString(),
      };
      onNewMessage(optimisticMsg);

      await deliver(
        tempId,
        {
          conversation_id: conversation.id,
          message_type: "template",
          template_name: template.name,
          template_language: template.language,
          // Structured params drive the new send-builder path
          // (header media + URL button substitution). Body values
          // are mirrored under both shapes so the route can fall
          // back if the template row isn't found locally.
          template_message_params: {
            body: values.body,
            headerText: values.headerText,
            buttonParams: values.buttonParams,
          },
          template_params: values.body,
          content_text: renderedBody,
        },
        "template",
      );
    },
    [conversation, onNewMessage, deliver],
  );

  // Build a quick id → Message map so reply quotes can be rendered without
  // an extra fetch — the thread already holds the full conversation.
  const messagesById = useMemo(() => {
    const map = new Map<string, Message>();
    for (const m of messages) map.set(m.id, m);
    return map;
  }, [messages]);

  // Images + videos in the thread, in order — the set the media viewer
  // pages through with ← / →.
  const mediaGallery = useMemo(() => collectMediaGallery(messages), [messages]);

  // Bucket reactions by their target message_id for O(1) per-bubble lookup.
  const reactionsByMessageId = useMemo(() => {
    const map = new Map<string, MessageReaction[]>();
    for (const r of reactions) {
      const bucket = map.get(r.message_id);
      if (bucket) bucket.push(r);
      else map.set(r.message_id, [r]);
    }
    return map;
  }, [reactions]);

  const contactDisplayName =
    contact?.name || (contact ? contactHandle(contact) : "") || t("customer");

  // Author label for a quoted message: "You" when we sent the parent,
  // contact name when the customer sent it.
  const authorLabelFor = useCallback(
    (m: Message): string => {
      const isAgentMsg =
        m.sender_type === "agent" || m.sender_type === "bot";
      return isAgentMsg ? t("you") : contactDisplayName;
    },
    [contactDisplayName, t],
  );

  const handleStartReply = useCallback(
    (msg: Message) => {
      setReplyTo({
        id: msg.id,
        authorLabel: authorLabelFor(msg),
        preview: buildReplyPreview(msg, tQuote),
      });
    },
    [authorLabelFor],
  );

  // Single reaction-set primitive. emoji === "" removes; otherwise adds/swaps.
  // The "toggle" semantic (pill click) is computed at the call site where the
  // current reactions for the bubble are already in scope — keeps this
  // function dependency-free w.r.t. the reaction list.
  const postReaction = useCallback(
    async (messageId: string, emoji: string) => {
      if (!user?.id || !conversation) {
        console.warn("[reactions] missing user or conversation");
        return;
      }
      if (messageId.startsWith("temp-")) {
        toast.error(t("waitForSending"));
        return;
      }

      const convId = conversation.id;
      const userId = user.id;
      let snapshot: MessageReaction[] = [];

      // Functional updater — captures the freshest reactions list, never a
      // stale closure. Snapshot stored for rollback on POST failure.
      setReactions((prev) => {
        snapshot = prev;
        return withBusinessReaction(prev, {
          messageId,
          conversationId: convId,
          userId,
          emoji,
          now: new Date(),
        });
      });

      try {
        const res = await fetch("/api/whatsapp/react", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message_id: messageId, emoji }),
        });
        if (!res.ok) {
          const payload = await res.json().catch(() => ({}));
          throw new Error(payload?.error || `HTTP ${res.status}`);
        }
      } catch (err) {
        const reason = err instanceof Error ? err.message : t("networkError");
        toast.error(t("reactionFailed", { reason }));
        setReactions(snapshot);
      }
    },
    [conversation, user?.id, t],
  );

  const handleAssignChange = useCallback(
    async (agentId: string | null) => {
      if (!conversation) return;

      const supabase = createClient();
      const { data, error } = await supabase
        .from("conversations")
        .update({ assigned_agent_id: agentId })
        .eq("id", conversation.id)
        .select("assigned_agent_id")
        .single();

      if (error) {
        console.error("Failed to update assignment:", error);
        toast.error(t("assignmentUpdateFailed"));
        return;
      }

      const { assignedAgentId, rejected } = resolveAssignmentResult(
        agentId,
        data?.assigned_agent_id,
      );
      if (rejected) {
        toast.error(t("assigneeNoLongerMember"));
        setProfilesVersion((v) => v + 1);
      }

      onAssignChange(conversation.id, assignedAgentId);
    },
    [conversation, onAssignChange, t],
  );

  // Empty state — same WhatsApp-style doodle background as the active
  // thread below, so swapping between empty/selected doesn't change the
  // pattern under the user's eye.
  if (!conversation || !contact) {
    return (
      <div className={cn("flex flex-1 flex-col items-center justify-center", CHAT_BG_CLASSES)}>
        <EmptyState
          icon={MessageSquare}
          title={t("selectConversation")}
          hint={t("selectConversationHint")}
        />
      </div>
    );
  }

  const displayName = contact.name || contactHandle(contact);
  const messageGroups = groupMessagesByDate(messages);
  const currentStatus = STATUS_OPTIONS.find(
    (s) => s.value === conversation.status
  );
  const assignedAgentId = conversation.assigned_agent_id ?? null;
  const currentAssignee = profiles.find((p) => p.user_id === assignedAgentId);
  const assignLabel = assignedAgentId
    ? (currentAssignee?.full_name ?? t("assigned"))
    : t("assign");

  return (
    // `min-w-0` is load-bearing: the page already puts min-w-0 on the
    // thread's flex *wrapper* (issue #165), but this root keeps the
    // default `min-width: auto`, so a single wide message (long unbroken
    // URL/word) expands the whole thread past its flex share and the chat
    // paints on top of the contact sidebar at lg+ — outgoing bubbles get
    // clipped and the hover toolbar overlaps the Tags panel. Letting the
    // root shrink lets the bubbles' break-words / max-w caps apply.
    // Issue #257.
    <div className={cn("flex min-w-0 flex-1 flex-col", CHAT_BG_CLASSES)}>
      {/* Header — solid card surface sits on top of the doodle so the
          name/avatar/dropdowns stay legible. */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-card px-3 py-2.5 sm:px-4">
        <div className="flex min-w-0 flex-1 basis-[240px] items-center gap-2 sm:gap-2.5">
          {/* Back-to-list button — mobile only. Hidden on lg+ where the
              conversation list is always visible next to the thread. */}
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              aria-label={t("backToConversations")}
              className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground lg:hidden"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
          )}
          <div
            className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white"
            style={{ backgroundColor: avatarColor(contact?.id ?? conversation.id) }}
          >
            {displayName.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="truncate text-sm font-semibold text-foreground">{displayName}</h2>
            <p className="truncate text-xs text-muted-foreground">
              {contactHandleDisplay(contact)}
            </p>
          </div>
          {/* Session timer badge — hidden when narrow 3-pane desktop width crowds controls. */}
          <Badge
            variant="outline"
            className={cn(
              "ml-1 hidden shrink-0 whitespace-nowrap gap-1 border-border text-xs 2xl:inline-flex",
              sessionInfo.expired ? "text-red-400" : "text-primary"
            )}
          >
            <Clock className="h-3 w-3" />
            {sessionInfo.remaining}
          </Badge>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-1.5">
          {/* Contact-panel toggle — desktop only. The contact sidebar
              eats a chunk of horizontal width that crowds the thread on
              smaller laptops; this lets agents reclaim it when they just
              want to read and reply. Hidden on mobile, where the sidebar
              never renders as a permanent panel anyway. Issue #258. */}
          {onToggleContactPanel && (
            <button
              type="button"
              onClick={onToggleContactPanel}
              aria-label={
                contactPanelOpen ? t("hideContactPanel") : t("showContactPanel")
              }
              title={contactPanelOpen ? t("hideContact") : t("showContact")}
              aria-pressed={contactPanelOpen}
              className={cn(
                "hidden h-7 w-7 items-center justify-center rounded-md transition-colors hover:bg-muted hover:text-foreground lg:inline-flex",
                contactPanelOpen ? "text-primary" : "text-muted-foreground",
              )}
            >
              {contactPanelOpen ? (
                <PanelRightClose className="h-4 w-4" />
              ) : (
                <PanelRightOpen className="h-4 w-4" />
              )}
            </button>
          )}

          {/* Manual refresh — forces a refetch of the messages + the
              conversation list (the parent bumps its resyncToken). Useful
              when realtime missed an event or the agent just wants to be
              sure nothing's stale. Only rendered when the parent wires
              up `onRefresh`. */}
          {onRefresh && (
            <button
              type="button"
              onClick={handleRefreshClick}
              disabled={isRefreshing}
              aria-label={t("refreshConversation")}
              title={t("refresh")}
              className={cn(
                "inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-60 lg:h-7 lg:w-7",
              )}
            >
              <RefreshCw
                className={cn("h-3.5 w-3.5", isRefreshing && "animate-spin")}
              />
            </button>
          )}

          {needsHuman && (
            <span
              data-testid="needs-human-badge"
              className="inline-flex h-7 items-center gap-1 rounded-full border border-orange-500/40 bg-orange-500/15 px-2.5 text-xs font-semibold text-orange-700 dark:text-orange-300"
            >
              <AlertTriangle className="h-3.5 w-3.5" aria-hidden />
              {t("needsHuman")}
            </span>
          )}

          {/* AI auto-reply: one chip that shows the state and opens a
              menu with Pause/Resume (and Test AI in demo mode). Keeps the
              header on one line on phones. */}
          <DropdownMenu>
            <DropdownMenuTrigger
              aria-label={t("aiMenu")}
              disabled={aiToggleBusy}
              className={cn(
                "inline-flex h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold transition-colors hover:bg-muted disabled:opacity-50 lg:h-7 lg:px-2.5",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                !aiPaused ? "border-primary/30 bg-primary-soft text-primary" : "border-border bg-card text-muted-foreground",
              )}
            >
              {!aiPaused ? (
                <Bot className="h-3.5 w-3.5" aria-hidden />
              ) : tookOverByHuman ? (
                <UserRound className="h-3.5 w-3.5" aria-hidden />
              ) : (
                <Pause className="h-3.5 w-3.5" aria-hidden />
              )}
              <span data-testid="ai-status-pill">
                {!aiPaused ? t("aiReplying") : tookOverByHuman ? t("youTookOver") : t("aiPaused")}
              </span>
              <ChevronDown className="h-3 w-3" aria-hidden />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="border-border bg-popover">
              <DropdownMenuItem
                onClick={() => void handleToggleAi(!aiPaused, !aiPaused)}
                className="text-sm"
              >
                {aiPaused ? <Play className="mr-2 h-3.5 w-3.5" /> : <Pause className="mr-2 h-3.5 w-3.5" />}
                {aiPaused ? t("resumeAi") : t("pauseAi")}
              </DropdownMenuItem>
              {isDemoMode && (
                <DropdownMenuItem
                  onClick={() => {
                    setSimText("10% discount milega?");
                    setSimModalOpen(true);
                  }}
                  title={t("testAiTitle")}
                  className="text-sm"
                >
                  <FlaskConical className="mr-2 h-3.5 w-3.5" />
                  {t("testAi")}
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* 1-click Resolve / Reopen */}
          <button
            type="button"
            onClick={() =>
              void handleStatusChange(
                conversation.status === "closed" ? "open" : "closed",
              )
            }
            title={
              conversation.status === "closed"
                ? t("reopenTitle")
                : t("resolveTitle")
            }
            aria-label={conversation.status === "closed" ? t("reopen") : t("resolve")}
            className={cn(
              "inline-flex h-9 min-w-9 items-center justify-center gap-1 rounded-md px-2 text-xs font-medium transition-colors lg:h-7 lg:min-w-0",
              conversation.status === "closed"
                ? "bg-muted text-foreground hover:bg-muted/80"
                : "bg-emerald-500/15 text-emerald-700 hover:bg-emerald-500/25 dark:text-emerald-300",
            )}
          >
            {conversation.status === "closed" ? (
              <>
                <RotateCcw className="h-3.5 w-3.5" />
                <span className="hidden xl:inline">{t("reopen")}</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span className="hidden xl:inline">{t("resolve")}</span>
              </>
            )}
          </button>

          {/* Status dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger className={cn(
                  "inline-flex h-9 items-center justify-center gap-1 rounded-md px-2 text-xs hover:bg-muted lg:h-7",
                  currentStatus?.color ?? "text-muted-foreground"
                )}>
                {currentStatus ? t(`status${currentStatus.label}`) : t("status")}
                <ChevronDown className="h-3 w-3" />
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="border-border bg-popover"
            >
              {STATUS_OPTIONS.map((opt) => (
                <DropdownMenuItem
                  key={opt.value}
                  onClick={() => handleStatusChange(opt.value)}
                  className={cn("text-sm", opt.color)}
                >
                  {t(`status${opt.label}`)}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Assign dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger
              className={cn(
                "inline-flex h-9 items-center justify-center gap-1 rounded-md px-2 text-xs hover:bg-muted lg:h-7",
                assignedAgentId ? "text-primary" : "text-muted-foreground"
              )}
            >
              <UserPlus className="h-3 w-3" />
              <span className="hidden sm:inline">{assignLabel}</span>
              <ChevronDown className="h-3 w-3" />
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="border-border bg-popover"
            >
              {profiles.length === 0 ? (
                <DropdownMenuItem disabled className="text-sm text-muted-foreground">
                  {t("noTeammates")}
                </DropdownMenuItem>
              ) : (
                profiles.map((p) => {
                  const isSelected = p.user_id === assignedAgentId;
                  const presence = getPresence(p.user_id);
                  return (
                    <DropdownMenuItem
                      key={p.id}
                      onClick={() => handleAssignChange(p.user_id)}
                      className={cn(
                        "text-sm",
                        isSelected ? "text-primary" : "text-popover-foreground"
                      )}
                    >
                      <PresenceDot
                        status={presence}
                        label={presenceLabel(
                          presence,
                          getRow(p.user_id)?.last_seen_at ?? null,
                          now
                        )}
                        className="mr-2"
                      />
                      <span className="flex-1">
                        {p.full_name}
                        {p.user_id === user?.id ? t("me") : ""}
                      </span>
                      {isSelected && <Check className="ml-2 h-3 w-3" />}
                    </DropdownMenuItem>
                  );
                })
              )}
              {assignedAgentId && (
                <>
                  <DropdownMenuSeparator className="bg-border" />
                  <DropdownMenuItem
                    onClick={() => handleAssignChange(null)}
                    className="text-sm text-muted-foreground"
                  >
                    {t("unassign")}
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Messages Area */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4">
        {loading && messages.length === 0 ? (
          <MessageThreadSkeleton label={t("loadingMessages")} />
        ) : messages.length === 0 ? (
          <EmptyState
            icon={LayoutTemplate}
            title={t("noMessagesYet")}
            hint={t("sendTemplateHint")}
            className="py-16"
            action={
              <Button onClick={handleOpenTemplates}>
                <Send aria-hidden />
                {t("sendTemplate")}
              </Button>
            }
          />
        ) : (
          <div className="space-y-4">
            {hasOlderMessages && onOlderMessagesLoaded && (
              <div className="flex justify-center">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => void loadOlderMessages()}
                  disabled={loadingOlder}
                >
                  {loadingOlder ? t("loadingOlder") : t("loadOlder")}
                </Button>
              </div>
            )}
            {messageGroups.map((group) => (
              <div key={group.date}>
                {/* Date separator */}
                <div className="mb-4 flex items-center justify-center">
                  <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                    {formatDateSeparator(group.date, t, locale)}
                  </span>
                </div>
                {/* Messages */}
                <div className="space-y-2">
                  {group.messages.map((msg) => {
                    const parent = msg.reply_to_message_id
                      ? messagesById.get(msg.reply_to_message_id)
                      : null;
                    const reply = parent
                      ? {
                          authorLabel:
                            parent.sender_type === "agent" || parent.sender_type === "bot"
                              ? t("me") 
                              : contact?.name || contact?.phone || t("unknown"),
                          preview: buildReplyPreview(parent, tQuote),
                        }
                      : null;
                    const msgReactions = reactionsByMessageId.get(msg.id);
                    // Toggle is computed at the call site — no extra hook.
                    const handlePillToggle = (emoji: string) => {
                      const current = businessReactionOn(msgReactions, msg.id);
                      const next = current?.emoji === emoji ? "" : emoji;
                      void postReaction(msg.id, next);
                    };
                    return (
                      <MessageActions
                        key={msg.id}
                        message={msg}
                        onReply={() => handleStartReply(msg)}
                        onReact={(emoji) => {
                          if (emoji) void postReaction(msg.id, emoji);
                        }}
                      >
                        <MessageBubble
                          message={msg}
                          template={
                            msg.content_type === "template"
                              ? matchMessageTemplate(msg, sentTemplates)
                              : null
                          }
                          reply={reply}
                          reactions={msgReactions}
                          onToggleReaction={handlePillToggle}
                          onOpenMedia={handleMediaChange}
                          onRetry={
                            msg.status === "failed"
                              ? retryActions.current.get(msg.id)
                              : undefined
                          }
                          onFailureAction={handleFailureAction}
                        />
                      </MessageActions>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* AI auto-reply banner — take over an active bot, or resume it
          after a handoff. Renders nothing unless the account has
          auto-reply configured. */}
      <AiThreadBanner
        conversationId={conversation.id}
        disabled={conversation.ai_autoreply_disabled ?? false}
        handoffSummary={conversation.ai_handoff_summary}
        assignedAgentId={assignedAgentId}
        currentUserId={user?.id}
        onChange={(patch) => {
          if ("assigned_agent_id" in patch) {
            onAssignChange(conversation.id, patch.assigned_agent_id ?? null);
          }
        }}
      />
      <AiLastOutcome
        status={conversation.last_autoreply_status}
        error={conversation.last_autoreply_error}
        at={conversation.last_autoreply_at}
      />

      {aiNotice && (
        <div className="flex justify-end px-3 pt-1.5 sm:px-4" role="status" aria-live="polite">
          <span
            data-testid="ai-notice"
            className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-1 text-xs text-muted-foreground"
          >
            {aiNotice === "resumed" ? (
              <Bot className="size-3 shrink-0 text-primary" aria-hidden />
            ) : aiNotice === "tookOver" ? (
              <UserRound className="size-3 shrink-0 text-primary" aria-hidden />
            ) : (
              <Pause className="size-3 shrink-0" aria-hidden />
            )}
            <span className="truncate">{t(`aiNotice.${aiNotice}`)}</span>
          </span>
        </div>
      )}

      {/* Composer */}
      <MessageComposer
        conversationId={conversation.id}
        sessionExpired={sessionInfo.expired}
        hasApprovedTemplates={hasApprovedTemplates}
        onSend={handleSend}
        onSendNote={handleSendNote}
        onSendMedia={handleSendMedia}
        onSendInteractive={handleSendInteractive}
        onOpenTemplates={handleOpenTemplates}
        replyTo={replyTo}
        onClearReply={() => setReplyTo(null)}
        onHumanTyping={handleHumanTyping}
        onOpenCatalogue={() => setCatalogueOpen(true)}
        onOpenPaymentLink={() => setPaymentOpen(true)}
        onOpenAppointment={() => setAppointmentOpen(true)}
        // Invoices are rendered and sent server-side, so not in Demo Mode.
        onOpenInvoice={isDemoMode || isDemoModeBrowser() ? undefined : () => setInvoiceOpen(true)}
      />

      <CatalogueDialog
        open={catalogueOpen}
        onOpenChange={setCatalogueOpen}
        onSendCard={(text) => {
          if (isDemoMode || isDemoModeBrowser()) {
            const nowIso = new Date().toISOString();
            onNewMessage({
              id: newTempMessageId(),
              conversation_id: conversation.id,
              sender_type: "agent",
              content_type: "text",
              content_text: text,
              status: "delivered",
              created_at: nowIso,
            });
            toast.success("Catalogue card sent in Demo ✅");
            const supabase = createClient();
            void Promise.all([
              supabase.from("messages").insert({
                conversation_id: conversation.id,
                sender_type: "agent",
                sender_id: user?.id ?? null,
                content_type: "text",
                content_text: text,
                status: "delivered",
                is_internal: false,
                ai_generated: false,
                created_at: nowIso,
              }),
              supabase
                .from("conversations")
                .update({ last_message_text: text, last_message_at: nowIso })
                .eq("id", conversation.id),
            ]);
          } else {
            void handleSend(text);
          }
        }}
      />

      <PaymentLinkDialog
        open={paymentOpen}
        onOpenChange={setPaymentOpen}
        contactName={displayName}
        onSendPayment={(text) => {
          if (isDemoMode || isDemoModeBrowser()) {
            const nowIso = new Date().toISOString();
            onNewMessage({
              id: newTempMessageId(),
              conversation_id: conversation.id,
              sender_type: "agent",
              content_type: "text",
              content_text: text,
              status: "delivered",
              created_at: nowIso,
            });
            toast.success("UPI Payment Link sent in Demo ✅");
            const supabase = createClient();
            void Promise.all([
              supabase.from("messages").insert({
                conversation_id: conversation.id,
                sender_type: "agent",
                sender_id: user?.id ?? null,
                content_type: "text",
                content_text: text,
                status: "delivered",
                is_internal: false,
                ai_generated: false,
                created_at: nowIso,
              }),
              supabase
                .from("conversations")
                .update({ last_message_text: text, last_message_at: nowIso })
                .eq("id", conversation.id),
            ]);
          } else {
            void handleSend(text);
          }
        }}
      />

      <InvoiceDialog
        open={invoiceOpen}
        onOpenChange={setInvoiceOpen}
        conversationId={conversation.id}
        contact={{
          name: contact.name ?? null,
          phone: contact.phone ?? null,
          address: (contact as { address?: string | null }).address ?? null,
          gstin: (contact as { gstin?: string | null }).gstin ?? null,
        }}
      />

      <AppointmentDialog
        open={appointmentOpen}
        onOpenChange={setAppointmentOpen}
        contactId={contact.id}
        contactName={displayName}
        onSendAppointment={(text) => {
          if (isDemoMode || isDemoModeBrowser()) {
            const nowIso = new Date().toISOString();
            onNewMessage({
              id: newTempMessageId(),
              conversation_id: conversation.id,
              sender_type: "agent",
              content_type: "text",
              content_text: text,
              status: "delivered",
              created_at: nowIso,
            });
            toast.success("Appointment confirmation sent in Demo ✅");
            const supabase = createClient();
            void Promise.all([
              supabase.from("messages").insert({
                conversation_id: conversation.id,
                sender_type: "agent",
                sender_id: user?.id ?? null,
                content_type: "text",
                content_text: text,
                status: "delivered",
                is_internal: false,
                ai_generated: false,
                created_at: nowIso,
              }),
              supabase
                .from("conversations")
                .update({ last_message_text: text, last_message_at: nowIso })
                .eq("id", conversation.id),
            ]);
          } else {
            void handleSend(text);
          }
        }}
      />

      <Dialog open={simModalOpen} onOpenChange={setSimModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Simulate Customer Message</DialogTitle>
            <DialogDescription>
              Send a message AS {displayName} ({contact.phone}) to test AI language &amp; safety rules in Demo Mode.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            <Input
              value={simText}
              onChange={(e) => setSimText(e.target.value)}
              placeholder="e.g. 10% discount milega?"
            />
            <div className="flex flex-wrap gap-1.5">
              {[
                "10% discount milega?",
                "Fees kitni hai?",
                "Payment kar diya, confirm karo",
                "Bridal lehenga ka price kya hai?",
                "Batch timing kya hai?",
              ].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setSimText(preset)}
                  className="rounded-full border border-border bg-muted px-2.5 py-0.5 text-xs text-foreground hover:bg-muted/70"
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setSimModalOpen(false)}>
              Cancel
            </Button>
            <Button
              disabled={!simText.trim() || simSending}
              onClick={() => void handleSimulateInbound()}
            >
              {simSending ? "Receiving…" : "Send Simulated Inbound"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <TemplatePicker
        open={templateModalOpen}
        onOpenChange={setTemplateModalOpen}
        onSelect={handleSendTemplate}
      />

      {/* Full-size viewer for the thread's images/videos. Renders nothing
          until a bubble opens it. */}
      <MediaLightbox
        items={mediaGallery}
        activeId={mediaMessageId}
        onActiveIdChange={handleMediaChange}
        contactLabel={contactDisplayName}
      />
    </div>
  );
}
