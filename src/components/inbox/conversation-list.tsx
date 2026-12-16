"use client";

import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { createClient } from "@/lib/supabase/client";
import {
  CONVERSATION_SELECT,
  matchesContactFilters,
  normalizeConversations,
} from "@/lib/inbox/conversations";
import { applyInboxFilter, isAwaitingReply, type InboxFilter } from "@/lib/inbox/inbox-filters";
import { avatarColor } from "@/lib/avatar-color";
import { cn } from "@/lib/utils";
import type { Conversation, Tag } from "@/types";
import {
  Search,
  ChevronDown,
  X,
  Check,
  SlidersHorizontal,
  MessageCircle,
  SearchX,
  UserPlus,
} from "lucide-react";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton, SkeletonGroup } from "@/components/ui/skeleton";
import { toast } from "sonner";
import { isDemoModeBrowser } from "@/lib/demo/mode";
import { useAuth } from "@/hooks/use-auth";
import { useLocale, useTranslations } from "next-intl";
import { chatListTime } from "@/lib/inbox/list-time";
import {
  getServiceWindow,
  WINDOW_CLOSED_CODE,
  WINDOW_CLOSED_MESSAGE_HINGLISH,
} from "@/lib/whatsapp/service-window";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ScrollArea } from "@/components/ui/scroll-area";

interface ConversationListProps {
  activeConversationId: string | null;
  onSelect: (conversation: Conversation) => void;
  conversations: Conversation[];
  onConversationsLoaded: (conversations: Conversation[]) => void;
  /**
   * Increment to force the fetch effect below to refire. The parent
   * bumps this on realtime reconnect / tab visibility → visible so the
   * list catches up on any events sent while the WS was disconnected
   * or the tab was throttled. Optional so existing callers keep working.
   */
  resyncToken?: number;
  initialFilter?: InboxFilter;
}



export function ConversationList({
  activeConversationId,
  onSelect,
  conversations,
  onConversationsLoaded,
  resyncToken = 0,
  initialFilter = "all",
}: ConversationListProps) {
  const t = useTranslations("Inbox.conversationList");
  const { user } = useAuth();
  
  const FILTER_OPTIONS: { label: string; value: InboxFilter }[] = useMemo(() => [
    { label: t("filterAll"), value: "all" },
    { label: t("filterUnread"), value: "unread" },
    { label: t("filterReplied"), value: "replied" },
    { label: t("filterAssignedToMe"), value: "assigned_to_me" },
    { label: t("filterUnassigned"), value: "unassigned" },
    { label: t("filterMissedLeads"), value: "missed_leads" },
    { label: t("filterArchived"), value: "archived" },
    { label: t("filterWaiting"), value: "waiting" },
    { label: t("filterExpiring"), value: "expiring" },
    { label: t("filterOpen"), value: "open" },
    { label: t("filterPending"), value: "pending" },
    { label: t("filterClosed"), value: "closed" },
  ], [t]);

  const QUICK_TABS: { label: string; value: InboxFilter }[] = useMemo(
    () => [
      { label: t("filterAll"), value: "all" },
      { label: t("filterUnread"), value: "unread" },
      { label: t("filterMine"), value: "assigned_to_me" },
      { label: t("filterMissedLeads"), value: "missed_leads" },
    ],
    [t],
  );

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<InboxFilter>(initialFilter);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 60_000);
    return () => window.clearInterval(id);
  }, []);
  const [loading, setLoading] = useState(true);
  // Contact-based filters (issue #272). Tags use OR logic (a conversation
  // matches if its contact carries any selected tag), consistent with
  // Broadcast audience filtering. Company is an exact match on the field.
  const [tags, setTags] = useState<Tag[]>([]);
  const [selectedTagIds, setSelectedTagIds] = useState<string[]>([]);
  const [selectedCompany, setSelectedCompany] = useState<string | null>(null);

  // Keep the latest callback in a ref so the fetch effect below can
  // have a stable, empty-dep identity. Previously the fetch useCallback
  // depended on `onConversationsLoaded`, which depends on the parent's
  // `deepLinkConvId` — so every URL change (including one the parent
  // triggered via router.replace after a click) caused a fresh
  // conversations fetch. That extra refetch was the trigger for the
  // deep-link auto-select running a second time and wiping the active
  // thread's messages.
  // Mutation lives in an effect (not render) per React 19's refs rule;
  // the fetch runs once on mount so it's fine to read the slightly
  // older value — the very next render updates the ref for any
  // subsequent async completion.
  const onConversationsLoadedRef = useRef(onConversationsLoaded);
  useEffect(() => {
    onConversationsLoadedRef.current = onConversationsLoaded;
  });

  useEffect(() => {
    const supabase = createClient();
    let cancelled = false;

    (async () => {
      const { data, error } = await supabase
        .from("conversations")
        .select(CONVERSATION_SELECT)
        .order("last_message_at", { ascending: false });

      if (cancelled) return;

      if (error) {
        // Supabase errors have non-enumerable properties — log fields explicitly
        console.error("Failed to fetch conversations:", {
          message: error.message,
          details: error.details,
          hint: error.hint,
          code: error.code,
        });
        setLoading(false);
        return;
      }

      onConversationsLoadedRef.current(normalizeConversations(data ?? []));
      setLoading(false);
    })();

    return () => {
      cancelled = true;
    };
    // `resyncToken` is included so the parent can force a refetch when
    // the realtime channel reconnects or the tab regains focus — catches
    // up on any events sent while the WS was disconnected or throttled.
  }, [resyncToken]);

  // Tag definitions for the filter picker — loaded once so labels/colours
  // stay stable regardless of which conversations happen to be loaded.
  useEffect(() => {
    const supabase = createClient();
    let cancelled = false;
    (async () => {
      const { data } = await supabase.from("tags").select("*").order("name");
      if (!cancelled && data) setTags(data as Tag[]);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // Company options are derived from the loaded conversations — there's no
  // separate companies table, and only companies with a live conversation
  // are worth offering as an inbox filter.
  const companies = useMemo(() => {
    const set = new Set<string>();
    for (const c of conversations) {
      const co = c.contact?.company?.trim();
      if (co) set.add(co);
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [conversations]);

  const tagsById = useMemo(() => {
    const m = new Map<string, Tag>();
    for (const t of tags) m.set(t.id, t);
    return m;
  }, [tags]);

  const filtered = useMemo(() => {
    let result = applyInboxFilter(conversations, filter, now, user?.id);

    // Contact-based filters (tags via OR logic, exact company match).
    if (selectedTagIds.length > 0 || selectedCompany !== null) {
      result = result.filter((c) =>
        matchesContactFilters(c, {
          tagIds: selectedTagIds,
          company: selectedCompany,
        })
      );
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter((c) => {
        const name = c.contact?.name?.toLowerCase() ?? "";
        const phone = c.contact?.phone?.toLowerCase() ?? "";
        const lastMsg = c.last_message_text?.toLowerCase() ?? "";
        return name.includes(q) || phone.includes(q) || lastMsg.includes(q);
      });
    }

    return result;
  }, [conversations, filter, now, user?.id, search, selectedTagIds, selectedCompany]);

  const toggleTag = useCallback((id: string) => {
    setSelectedTagIds((prev) =>
      prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]
    );
  }, []);

  const clearContactFilters = useCallback(() => {
    setSelectedTagIds([]);
    setSelectedCompany(null);
  }, []);

  const hasContactFilters = selectedTagIds.length > 0 || selectedCompany !== null;

  const handleSearchChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setSearch(e.target.value);
    },
    []
  );

  const handleSelect = useCallback(
    (conv: Conversation) => {
      onSelect(conv);
    },
    [onSelect]
  );

  const activeFilter = FILTER_OPTIONS.find((o) => o.value === filter);
  const isQuickFilter = QUICK_TABS.some((tab) => tab.value === filter);
  const MORE_OPTIONS = FILTER_OPTIONS.filter(
    (o) => o.value !== "all" && !QUICK_TABS.some((tab) => tab.value === o.value),
  );
  const moreCount = selectedTagIds.length + (selectedCompany !== null ? 1 : 0);
  const moreActive = !isQuickFilter || moreCount > 0;

  return (
    // w-full on mobile so the list occupies the whole viewport when it's
    // the single pane showing; fixed 320px on desktop where it shares the
    // row with the thread + contact sidebar.
    <div className="flex h-full w-full flex-col border-r border-border bg-card lg:w-80">
      {/* Search + Filter */}
      <div className="space-y-2 border-b border-border p-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={handleSearchChange}
            placeholder={t("searchPlaceholder")}
            className="border-border bg-muted pl-9 text-sm text-foreground placeholder-muted-foreground focus:border-primary/50"
          />
        </div>

        {/* Four everyday views as chips; every other view, tags and
            company live in one "More" menu so the list starts higher. */}
        <div className="flex items-center gap-1">
          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5 lg:gap-1">
            {QUICK_TABS.map((tab) => (
              <button
                key={tab.value}
                type="button"
                onClick={() => setFilter(tab.value)}
                aria-pressed={filter === tab.value}
                className={cn(
                  "h-8 whitespace-nowrap rounded-full px-3 text-[13px] font-medium transition-colors lg:h-auto lg:px-2 lg:py-1 lg:text-xs",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  filter === tab.value
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:text-foreground",
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger
              aria-label={t("moreFilters")}
              title={t("moreFilters")}
              className={cn(
                "inline-flex h-8 min-w-8 shrink-0 items-center justify-center gap-1 rounded-full px-2 text-xs font-medium transition-colors lg:h-7",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                moreActive
                  ? "bg-primary-soft text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden />
              {!isQuickFilter && <span className="max-w-24 truncate">{activeFilter?.label}</span>}
              {moreCount > 0 && (
                <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[11px] font-bold text-primary-foreground">
                  {moreCount}
                </span>
              )}
              <ChevronDown className="h-3 w-3" aria-hidden />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="max-h-96 w-60 border-border bg-popover">
              <DropdownMenuGroup>
              <DropdownMenuLabel className="text-xs text-muted-foreground">{t("moreViews")}</DropdownMenuLabel>
              {MORE_OPTIONS.map((opt) => (
                <DropdownMenuItem
                  key={opt.value}
                  onClick={() => setFilter(opt.value)}
                  className={cn("text-sm", filter === opt.value ? "text-primary" : "text-popover-foreground")}
                >
                  <span className="flex-1">{opt.label}</span>
                  {filter === opt.value && <Check className="h-3.5 w-3.5" aria-hidden />}
                </DropdownMenuItem>
              ))}
              </DropdownMenuGroup>

              {tags.length > 0 && (
                <>
                  <DropdownMenuSeparator />
                  <DropdownMenuGroup>
                  <DropdownMenuLabel className="text-xs text-muted-foreground">{t("tags")}</DropdownMenuLabel>
                  {tags.map((tag) => (
                    <DropdownMenuCheckboxItem
                      key={tag.id}
                      checked={selectedTagIds.includes(tag.id)}
                      onCheckedChange={() => toggleTag(tag.id)}
                      onSelect={(e) => e.preventDefault()}
                      className="text-sm text-popover-foreground"
                    >
                      <span className="flex items-center gap-2">
                        <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: tag.color }} />
                        <span className="truncate">{tag.name}</span>
                      </span>
                    </DropdownMenuCheckboxItem>
                  ))}
                  </DropdownMenuGroup>
                </>
              )}

              {companies.length > 0 && (
                <>
                  <DropdownMenuSeparator />
                  <DropdownMenuGroup>
                  <DropdownMenuLabel className="text-xs text-muted-foreground">{t("company")}</DropdownMenuLabel>
                  <DropdownMenuItem
                    onClick={() => setSelectedCompany(null)}
                    className={cn("text-sm", selectedCompany === null ? "text-primary" : "text-popover-foreground")}
                  >
                    {t("allCompanies")}
                  </DropdownMenuItem>
                  {companies.map((co) => (
                    <DropdownMenuItem
                      key={co}
                      onClick={() => setSelectedCompany(co)}
                      className={cn("text-sm", selectedCompany === co ? "text-primary" : "text-popover-foreground")}
                    >
                      <span className="truncate">{co}</span>
                    </DropdownMenuItem>
                  ))}
                  </DropdownMenuGroup>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {hasContactFilters && (
          <div className="flex flex-wrap items-center gap-1">
            {selectedTagIds.map((id) => {
              const tag = tagsById.get(id);
              return (
                <button
                  key={id}
                  onClick={() => toggleTag(id)}
                  className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-xs text-foreground hover:bg-muted/70"
                >
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: tag?.color ?? "var(--muted-foreground)" }}
                  />
                  <span className="max-w-24 truncate">{tag?.name ?? t("tags")}</span>
                  <X className="h-3 w-3" />
                </button>
              );
            })}
            {selectedCompany && (
              <button
                onClick={() => setSelectedCompany(null)}
                className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-xs text-foreground hover:bg-muted/70"
              >
                <span className="max-w-24 truncate">{selectedCompany}</span>
                <X className="h-3 w-3" />
              </button>
            )}
            <button
              onClick={clearContactFilters}
              className="px-1 text-xs text-muted-foreground hover:text-foreground"
            >
              {t("clearAll")}
            </button>
          </div>
        )}
      </div>

      {/* Conversation Items.
          `min-h-0` is load-bearing: a flex child defaults to
          min-height:auto, so without it this ScrollArea grows to fit
          every conversation instead of shrinking to the remaining
          space — the list then overflows and gets clipped by the
          parent's overflow-hidden with no scrollbar (issue #229). */}
      <ScrollArea className="min-h-0 flex-1">
        {loading && conversations.length === 0 ? (
          <ConversationListSkeleton label={t("loading")} />
        ) : conversations.length === 0 ? (
          <EmptyState
            icon={MessageCircle}
            title={t("emptyTitle")}
            hint={t("emptyHint")}
            action={
              <Link href="/contacts" className={buttonVariants()}>
                <UserPlus aria-hidden />
                {t("emptyAction")}
              </Link>
            }
          />
        ) : filtered.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title={t("noMatchTitle")}
            hint={t("noMatchHint")}
            action={
              <Button
                variant="outline"
                onClick={() => {
                  setSearch("");
                  setFilter("all");
                  clearContactFilters();
                }}
              >
                {t("showAllChats")}
              </Button>
            }
          />
        ) : (
          <div className="flex flex-col">
            {filtered.map((conv) => (
              <ConversationItem
                key={conv.id}
                conversation={conv}
                isActive={conv.id === activeConversationId}
                onSelect={handleSelect}
                showMissedOffer={filter === "missed_leads"}
                onOfferSent={(convId, msgText, nowIso) => {
                  onConversationsLoaded(
                    conversations.map((c) =>
                      c.id === convId
                        ? {
                            ...c,
                            last_message_text: msgText,
                            last_message_at: nowIso,
                            last_reply_at: nowIso,
                            unread_count: 0,
                          }
                        : c,
                    ),
                  );
                }}
                t={t}
              />
            ))}
          </div>
        )}
      </ScrollArea>
    </div>
  );
}

/** Placeholder rows shaped like ConversationItem, so nothing jumps on load. */
function ConversationListSkeleton({ label }: { label: string }) {
  const nameWidths = ["w-28", "w-36", "w-24", "w-32", "w-40", "w-28", "w-32", "w-24"];
  const lineWidths = ["w-48", "w-40", "w-52", "w-36", "w-44", "w-52", "w-40", "w-48"];
  return (
    <SkeletonGroup label={label} className="flex flex-col">
      {nameWidths.map((w, i) => (
        <div
          key={i}
          className="flex items-start gap-3 border-b border-border px-4 py-3"
        >
          <Skeleton className="size-11 shrink-0 rounded-full" />
          <div className="min-w-0 flex-1 pt-0.5">
            <div className="flex items-center justify-between gap-2">
              <Skeleton className={cn("h-4 max-w-[60%]", w)} />
              <Skeleton className="h-3 w-10" />
            </div>
            <Skeleton className={cn("mt-2 h-3 max-w-[85%]", lineWidths[i])} />
          </div>
        </div>
      ))}
    </SkeletonGroup>
  );
}

interface ConversationItemProps {
  conversation: Conversation;
  isActive: boolean;
  onSelect: (conversation: Conversation) => void;
  showMissedOffer?: boolean;
  onOfferSent?: (convId: string, text: string, nowIso: string) => void;
  t: ReturnType<typeof useTranslations>;
}

const MISSED_LEAD_SORRY_OFFER =
  "Namaste 🙏 Reply late ho gaya, maaf kijiye. Aapke liye ek special offer hai - baat karein?";

function ConversationItem({
  conversation,
  isActive,
  onSelect,
  showMissedOffer = false,
  onOfferSent,
  t,
}: ConversationItemProps) {
  const [sendingOffer, setSendingOffer] = useState(false);
  const locale = useLocale();
  const contact = conversation.contact;
  const displayName = contact?.name || contact?.phone || t("unknown");
  const initials = displayName.charAt(0).toUpperCase();

  const handleClick = useCallback(() => {
    onSelect(conversation);
  }, [onSelect, conversation]);

  const timeAgo = chatListTime(conversation.last_message_at, locale);

  const handleSendSorryOffer = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (sendingOffer) return;
    setSendingOffer(true);
    const nowIso = new Date().toISOString();
    try {
      if (isDemoModeBrowser()) {
        onOfferSent?.(conversation.id, MISSED_LEAD_SORRY_OFFER, nowIso);
        toast.success("Sorry + Offer sent in Demo ✅");
        const supabase = createClient();
        void Promise.all([
          supabase.from("messages").insert({
            conversation_id: conversation.id,
            sender_type: "agent",
            content_type: "text",
            content_text: MISSED_LEAD_SORRY_OFFER,
            status: "delivered",
            is_internal: false,
            ai_generated: false,
            created_at: nowIso,
          }),
          supabase
            .from("conversations")
            .update({
              last_message_text: MISSED_LEAD_SORRY_OFFER,
              last_message_at: nowIso,
              last_reply_at: nowIso,
              unread_count: 0,
            })
            .eq("id", conversation.id),
        ]);
        return;
      }

      if (!getServiceWindow(conversation.last_inbound_at).open) {
        toast.error(WINDOW_CLOSED_MESSAGE_HINGLISH);
        return;
      }

      const res = await fetch("/api/whatsapp/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          conversation_id: conversation.id,
          ...(conversation.contact_id ? { contact_id: conversation.contact_id } : {}),
          message_type: "text",
          content_text: MISSED_LEAD_SORRY_OFFER,
        }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        if (err?.code === WINDOW_CLOSED_CODE) {
          toast.error(WINDOW_CLOSED_MESSAGE_HINGLISH);
          return;
        }
        throw new Error("Failed");
      }
      onOfferSent?.(conversation.id, MISSED_LEAD_SORRY_OFFER, nowIso);
      toast.success("Sorry + Offer sent on WhatsApp!");
    } catch {
      toast.error("Could not send offer right now");
    } finally {
      setSendingOffer(false);
    }
  };

  // A word instead of an unexplained coloured dot. Open chats that are
  // already answered stay quiet; the unread badge covers new messages.
  const statusWord =
    conversation.status === "closed"
      ? { label: t("statusClosed"), className: "bg-muted text-muted-foreground" }
      : conversation.status === "pending"
        ? { label: t("statusPending"), className: "bg-[#fef3c7] dark:bg-amber-500/15 text-[#92400e] dark:text-amber-200" }
        : isAwaitingReply(conversation)
          ? { label: t("needsReply"), className: "bg-primary-soft text-primary" }
          : null;

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={handleClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleClick();
        }
      }}
      className={cn(
        "flex w-full cursor-pointer items-start gap-3 border-b border-border px-4 py-3 text-left transition-colors hover:bg-primary-soft/60",
        isActive && "bg-primary-soft hover:bg-primary-soft"
      )}
    >
      {/* Avatar */}
      <div
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-base font-semibold text-white"
        style={{ backgroundColor: avatarColor(contact?.id ?? conversation.id) }}
      >
        {contact?.avatar_url ? (
          <img
            src={contact.avatar_url}
            alt={displayName}
            className="h-11 w-11 rounded-full object-cover"
          />
        ) : (
          initials
        )}
      </div>

      {/* Content */}
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-[15px] font-semibold text-foreground lg:text-sm">
            {displayName}
          </span>
          <span
            className={cn(
              "shrink-0 text-xs tabular-nums",
              conversation.unread_count > 0 ? "font-semibold text-primary" : "text-muted-foreground",
            )}
          >
            {timeAgo}
          </span>
        </div>
        <div className="mt-0.5 flex items-center justify-between gap-2">
          <p className="truncate text-[13px] text-muted-foreground lg:text-xs">
            {conversation.last_message_text || t("noMessagesYet")}
          </p>
          <div className="flex shrink-0 items-center gap-1.5">
            {conversation.unread_count > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-[11px] font-bold tabular-nums text-primary-foreground">
                {conversation.unread_count}
              </span>
            )}
            {statusWord && (
              <span
                className={cn(
                  "whitespace-nowrap rounded-full px-1.5 py-px text-[11px] font-semibold",
                  statusWord.className,
                )}
              >
                {statusWord.label}
              </span>
            )}
          </div>
        </div>
        {contact?.tags && contact.tags.length > 0 && (
          <div className="mt-1 flex flex-wrap gap-1">
            {contact.tags.slice(0, 2).map((tag) => (
              <span
                key={tag.id}
                className="rounded px-1.5 py-px text-xs font-medium"
                style={{
                  backgroundColor: `${tag.color}20`,
                  color: tag.color,
                }}
              >
                {tag.name}
              </span>
            ))}
          </div>
        )}
        {showMissedOffer && (
          <div className="mt-2">
            <button
              type="button"
              disabled={sendingOffer}
              onClick={(e) => void handleSendSorryOffer(e)}
              className="inline-flex items-center gap-1 rounded-md bg-amber-500/15 px-2.5 py-1 text-xs font-semibold text-amber-700 hover:bg-amber-500/25 disabled:opacity-50 dark:text-amber-300"
            >
              {sendingOffer ? "Sending..." : "Send Sorry + Offer"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
