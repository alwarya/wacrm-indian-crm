"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type {
  Message,
  MessageReaction,
  MessageTemplate,
  TemplateButton,
} from "@/types";
import {
  Clock,
  Check,
  CheckCheck,
  XCircle,
  MapPin,
  LayoutTemplate,
  CornerDownLeft,
  Sparkles,
  Reply,
  ExternalLink,
  Phone,
  Copy,
  Lock,
  AlertCircle,
  RotateCw,
  Settings,
  type LucideIcon,
} from "lucide-react";
import { format } from "date-fns";
import { ReplyQuote } from "./reply-quote";
import { MessageReactions } from "./message-reactions";
import { LinkifyText } from "@/lib/inbox/linkify-text";
import {
  MediaAudioBubble,
  MediaDocumentBubble,
  MediaImageBubble,
  MediaUnavailable,
  MediaVideoBubble,
} from "./message-media";
import { MediaTextNote } from "./media-text-note";
import { InteractivePreview } from "@/components/interactive/interactive-preview";
import {
  templateMessageView,
  type TemplateMessageHeader,
} from "@/lib/whatsapp/template-message-view";
import { useTranslations } from "next-intl";
import Link from "next/link";
import {
  explainSendError,
  sendErrorDetails,
  type SendErrorAction,
  type SendErrorInfo,
} from "@/lib/whatsapp/send-error-explain";

interface MessageBubbleProps {
  message: Message;
  template?: MessageTemplate | null;
  /** Pre-computed quote info for messages that reply to another. */
  reply?: { authorLabel: string; preview: string } | null;
  reactions?: MessageReaction[];
  onToggleReaction?: (emoji: string) => void;
  /**
   * Opens the thread's media viewer on this message. Only images and videos
   * call it; omitted when the parent renders no viewer, in which case media
   * stays inline and non-clickable.
   */
  onOpenMedia?: (messageId: string) => void;
  /** Resend a failed optimistic send. Only set when a retry is possible. */
  onRetry?: () => void;
  /** Runs a failed bubble's in-chat action (e.g. open the template picker). */
  onFailureAction?: (action: SendErrorAction) => void;
}

/**
 * "[title] — [details]" for a failed message, or null when the row
 * predates migration 042 / Meta sent no reason. Shared by the status
 * icon's tooltip and the line under the bubble.
 */
/** InteractivePreview with the empty-state labels in the UI language. */
function LocalizedInteractivePreview({
  payload,
}: {
  payload: NonNullable<Message["interactive_payload"]>;
}) {
  const t = useTranslations("Interactive");
  return (
    <InteractivePreview
      payload={payload}
      labels={{
        body: t("previewBody"),
        button: t("previewButton"),
        menu: t("previewMenu"),
      }}
    />
  );
}

const TEMPLATE_BUTTON_ICONS: Record<TemplateButton["type"], LucideIcon> = {
  QUICK_REPLY: Reply,
  URL: ExternalLink,
  PHONE_NUMBER: Phone,
  COPY_CODE: Copy,
};

function TemplateHeader({
  header,
  message,
  t,
}: {
  header: TemplateMessageHeader;
  message: Message;
  t: ReturnType<typeof useTranslations>;
}) {
  if (header.type === "text") {
    return (
      <p className="mt-1 break-words text-sm font-semibold">{header.text}</p>
    );
  }
  if (!header.url) {
    const label =
      header.type === "image"
        ? t("photo")
        : header.type === "video"
          ? t("video")
          : t("document");
    return (
      <div className="mt-1">
        <MediaUnavailable label={label} t={t} />
      </div>
    );
  }
  const media = { ...message, media_url: header.url };
  return (
    <div className="mt-1">
      {header.type === "image" ? (
        <MediaImageBubble message={media} t={t} />
      ) : header.type === "video" ? (
        <MediaVideoBubble message={media} t={t} />
      ) : (
        <MediaDocumentBubble message={media} t={t} />
      )}
    </div>
  );
}

function failureReason(message: Message): string | null {
  if (message.status !== "failed" || !message.error_title) return null;
  return message.error_details
    ? `${message.error_title} — ${message.error_details}`
    : message.error_title;
}

function StatusIcon({
  status,
  title,
}: {
  status: Message["status"];
  /** Tooltip for the failed state — Meta's reason, when we have one. */
  title?: string | null;
}) {
  switch (status) {
    case "sending":
      return <Clock className="h-3 w-3 text-muted-foreground" />;
    case "sent":
      return <Check className="h-3 w-3 text-muted-foreground" />;
    case "delivered":
      return <CheckCheck className="h-3 w-3 text-muted-foreground" />;
    case "read":
      return <CheckCheck className="h-3 w-3 text-blue-400" />;
    case "failed":
      return (
        <span className="inline-flex" title={title ?? undefined}>
          <XCircle className="h-3 w-3 text-red-400" />
        </span>
      );
    default:
      return null;
  }
}

function MessageContent({
  message,
  template,
  t,
  isAgent,
  onOpenMedia,
}: {
  message: Message;
  template: MessageTemplate | null;
  t: ReturnType<typeof useTranslations>;
  /** Outbound bubbles sit on the primary fill — badges must invert. */
  isAgent: boolean;
  onOpenMedia?: (messageId: string) => void;
}) {
  // Passed to the media bubbles as a no-arg callback; `undefined` when the
  // parent wired up no viewer, which is what makes them non-clickable.
  const openMedia = onOpenMedia ? () => onOpenMedia(message.id) : undefined;

  switch (message.content_type) {
    case "text":
      return (
        <p className="whitespace-pre-wrap break-words text-sm">
          <LinkifyText text={message.content_text ?? ""} isAgent={isAgent} />
        </p>
      );

    case "image":
      return (
        <div>
          {message.media_url ? (
            <MediaImageBubble message={message} onOpen={openMedia} t={t} />
          ) : (
            <MediaUnavailable label={t("photo")} t={t} />
          )}
          {message.content_text && (
            <p className="mt-1 whitespace-pre-wrap break-words text-sm">
              <LinkifyText text={message.content_text} isAgent={isAgent} />
            </p>
          )}
          {!isAgent && message.ai_media_description ? (
            <MediaTextNote kind="image" text={message.ai_media_description} t={t} />
          ) : null}
        </div>
      );

    case "video":
      return (
        <div>
          {message.media_url ? (
            <MediaVideoBubble message={message} onOpen={openMedia} t={t} />
          ) : (
            <MediaUnavailable label={t("video")} t={t} />
          )}
          {message.content_text && (
            <p className="mt-1 whitespace-pre-wrap break-words text-sm">
              <LinkifyText text={message.content_text} isAgent={isAgent} />
            </p>
          )}
        </div>
      );

    case "audio":
      return (
        <div>
          {message.media_url ? (
            <MediaAudioBubble message={message} t={t} />
          ) : (
            <MediaUnavailable label={t("audio")} t={t} />
          )}
          {!isAgent && message.content_text ? (
            <MediaTextNote
              kind="audio"
              text={message.content_text}
              gist={message.ai_media_description}
              t={t}
            />
          ) : null}
        </div>
      );

    case "document":
      if (!message.media_url) {
        return <MediaUnavailable label={message.content_text || t("document")} t={t} />;
      }
      return <MediaDocumentBubble message={message} t={t} />;

    case "template": {
      // Templates are almost always outbound, where the bubble fill IS
      // `primary` — so the old `bg-primary/20 text-primary` chip was
      // primary-on-primary and invisible. Paired with a null
      // content_text (issue #483) that rendered a bubble with nothing
      // in it at all. Invert on the primary fill, and fall back to the
      // template's name when we have no stored body (legacy rows sent
      // before the fix).
      const view = templateMessageView(message, template);
      return (
        <div>
          <span
            className={cn(
              "mb-1 inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-xs font-medium",
              isAgent
                ? "bg-black/10 text-[#111b21] dark:bg-white/10 dark:text-[#e9edef]"
                : "bg-primary/20 text-primary",
            )}
          >
            <LayoutTemplate className="h-3 w-3" />
            {t("template")}
          </span>
          {view.header && (
            <TemplateHeader header={view.header} message={message} t={t} />
          )}
          {message.content_text ? (
            <p className="mt-1 whitespace-pre-wrap break-words text-sm">
              <LinkifyText text={message.content_text} isAgent={isAgent} />
            </p>
          ) : (
            message.template_name && (
              <p className="mt-1 break-words text-sm italic opacity-80">
                {message.template_name}
              </p>
            )
          )}
          {view.footer && (
            <p
              className={cn(
                "mt-1 break-words text-xs",
                isAgent ? "text-[#111b21]/60 dark:text-[#e9edef]/60" : "text-muted-foreground",
              )}
            >
              {view.footer}
            </p>
          )}
          {view.buttons.length > 0 && (
            <div
              className={cn(
                "mt-2 flex flex-col border-t",
                isAgent ? "border-black/15" : "border-border",
              )}
            >
              {view.buttons.map((button, i) => {
                const Icon = TEMPLATE_BUTTON_ICONS[button.type];
                return (
                  <span
                    key={i}
                    className={cn(
                      "flex items-center justify-center gap-1.5 border-t py-1.5 text-sm font-medium first:border-t-0",
                      isAgent
                        ? "border-black/15 text-[#111b21] dark:border-white/15 dark:text-[#e9edef]"
                        : "border-border text-primary",
                    )}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{button.text}</span>
                  </span>
                );
              })}
            </div>
          )}
        </div>
      );
    }

    case "location":
      return (
        <div className="flex items-center gap-2 text-sm">
          <MapPin className="h-4 w-4 shrink-0 text-muted-foreground" />
          <span>{message.content_text || t("locationShared")}</span>
        </div>
      );

    case "interactive": {
      // Three cases share content_type='interactive':
      //  - OUTBOUND with payload (composer / automation / Flow send after
      //    migration 035): render the buttons/list as they appear on the phone.
      //  - INBOUND tap (customer chose an option, sender_type='customer'):
      //    no payload; show the tapped option's title with a reply affordance
      //    so agents can tell it's a tap, not the customer typing.
      //  - OUTBOUND with NO payload (legacy bot/Flow sends from before
      //    migration 035 backfilled the column): show the body text plainly —
      //    it is our own message, NOT a customer tap.
      if (message.interactive_payload) {
        return <LocalizedInteractivePreview payload={message.interactive_payload} />;
      }
      if (message.sender_type === "customer") {
        return (
          <div className="flex flex-col gap-0.5">
            <span className="inline-flex items-center gap-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              <CornerDownLeft className="h-3 w-3" />
              {t("buttonReply")}
            </span>
            <p className="whitespace-pre-wrap break-words text-sm">
              <LinkifyText
                text={message.content_text || t("interactiveReply")}
                isAgent={isAgent}
              />
            </p>
          </div>
        );
      }
      return (
        <p className="whitespace-pre-wrap break-words text-sm">
          <LinkifyText
            text={message.content_text || t("interactiveReply")}
            isAgent={isAgent}
          />
        </p>
      );
    }

    default:
      return (
        <p className="whitespace-pre-wrap break-words text-sm">
          <LinkifyText
            text={message.content_text || t("unsupported")}
            isAgent={isAgent}
          />
        </p>
      );
  }
}

export function MessageBubble({
  message,
  template = null,
  reply,
  reactions,
  onToggleReaction,
  onOpenMedia,
  onRetry,
  onFailureAction,
}: MessageBubbleProps) {
  const t = useTranslations("Inbox.bubble");

  const isAgent = message.sender_type === "agent" || message.sender_type === "bot";
  const isInternal = Boolean(message.is_internal);
  const time = format(new Date(message.created_at), "h:mm aaa");
  const failure = isAgent && !isInternal ? failureReason(message) : null;
  const failedSend =
    isAgent && !isInternal && message.status === "failed"
      ? explainSendError({
          metaCode: message.error_code ?? null,
          appCode: message.send_error_code ?? null,
          raw: failure,
        })
      : null;

  if (isInternal) {
    return (
      <div className="flex flex-col items-end">
        <div className="max-w-md rounded-xl border border-amber-500/40 bg-amber-500/15 px-3 py-2 text-foreground">
          <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-amber-700 dark:text-amber-300">
            <Lock className="h-3 w-3" />
            {t("internalNote")}
          </div>
          <p className="whitespace-pre-wrap break-words text-sm">
            {message.content_text ?? ""}
          </p>
          <div className="mt-1 flex justify-end">
            <span className="text-xs text-amber-800/70 dark:text-amber-200/70">
              {time}
            </span>
          </div>
        </div>
      </div>
    );
  }

  // Row alignment + width cap are owned by <MessageActions> so its hover
  // group matches the bubble's content area, not the full row.
  return (
    <div
      className={cn(
        "flex flex-col",
        isAgent ? "items-end" : "items-start",
      )}
    >
      <div
        className={cn(
          // max-w-full: a long unbroken line (a document name, a URL) must
          // never push the bubble wider than the row on a phone.
          "relative max-w-full rounded-2xl px-3 py-2",
          isAgent
            ? "rounded-br-md bg-[#d9fdd3] text-[#111b21] dark:bg-[#005c4b] dark:text-[#e9edef]"
            : "rounded-bl-md bg-card text-foreground shadow-[0_1px_0.5px_rgb(0_0_0/0.1)]",
        )}
      >
        {reply && (
          <ReplyQuote
            authorLabel={reply.authorLabel}
            preview={reply.preview}
            onPrimary={isAgent}
          />
        )}
        <MessageContent
          message={message}
          template={template}
          t={t}
          isAgent={isAgent}
          onOpenMedia={onOpenMedia}
        />
        <div
          className={cn(
            "mt-1 flex items-center gap-1",
            isAgent ? "justify-end" : "justify-start",
          )}
        >
          {/* AI badge — only on replies the auto-reply bot generated
              (always outbound, so it sits on the primary fill). Lets
              agents tell an AI reply from their own / a Flow's at a
              glance. */}
          {message.ai_generated && (
            <span
              className="inline-flex items-center gap-0.5 rounded-full bg-black/10 dark:bg-white/10 dark:text-[#e9edef] px-1.5 py-px text-xs font-semibold uppercase leading-none tracking-wide text-[#111b21]"
              title={t("aiBadgeTitle")}
            >
              <Sparkles className="h-2.5 w-2.5" />
              {t("aiBadge")}
            </span>
          )}
          <span
            className={cn(
              "text-xs",
              // Outbound bubbles sit on the primary fill, so the
              // timestamp must read against that (not the neutral
              // foreground) — otherwise it goes low-contrast in light
              // mode. Inbound bubbles use the muted surface.
              isAgent ? "text-[#111b21]/60 dark:text-[#e9edef]/60" : "text-muted-foreground",
            )}
          >
            {time}
          </span>
          {isAgent && <StatusIcon status={message.status} title={failure} />}
        </div>
      </div>
      {failedSend && (
        <SendFailureNote
          info={failedSend}
          onRetry={onRetry}
          onAction={onFailureAction}
        />
      )}
      {reactions && reactions.length > 0 && onToggleReaction && (
        <MessageReactions
          reactions={reactions}
          onToggle={onToggleReaction}
        />
      )}
    </div>
  );
}

/**
 * Under a failed outbound bubble: what went wrong in plain words, the next
 * step, one action, and Meta's raw reason as a small "Details" line.
 */
function SendFailureNote({
  info,
  onRetry,
  onAction,
}: {
  info: SendErrorInfo;
  onRetry?: () => void;
  onAction?: (action: SendErrorAction) => void;
}) {
  const t = useTranslations("Inbox.sendError");
  const details = sendErrorDetails(info);
  const actionClass =
    "inline-flex min-h-9 items-center gap-1 rounded-lg border border-primary/40 bg-white px-3 text-xs font-semibold text-primary transition-colors hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 dark:bg-transparent";

  let action: ReactNode = null;
  if (info.action === "retry" && onRetry) {
    action = (
      <button type="button" onClick={onRetry} className={actionClass}>
        <RotateCw className="h-3.5 w-3.5" aria-hidden />
        {t("actions.retry")}
      </button>
    );
  } else if (info.action === "pick_template" && onAction) {
    action = (
      <button type="button" onClick={() => onAction("pick_template")} className={actionClass}>
        <LayoutTemplate className="h-3.5 w-3.5" aria-hidden />
        {t("actions.pick_template")}
      </button>
    );
  } else if (info.action === "open_templates") {
    action = (
      <Link href="/templates" className={actionClass}>
        <LayoutTemplate className="h-3.5 w-3.5" aria-hidden />
        {t("actions.open_templates")}
      </Link>
    );
  } else if (info.action === "open_settings") {
    action = (
      <Link href="/settings?tab=whatsapp" className={actionClass}>
        <Settings className="h-3.5 w-3.5" aria-hidden />
        {t("actions.open_settings")}
      </Link>
    );
  }

  return (
    <div
      role="status"
      className="mt-1 w-full max-w-sm rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-left dark:border-red-900/50 dark:bg-red-950/30"
    >
      <p className="flex items-start gap-1.5 text-xs font-semibold text-red-700 dark:text-red-300">
        <AlertCircle className="mt-px h-3.5 w-3.5 flex-shrink-0" aria-hidden />
        {t(`${info.kind}.title`)}
      </p>
      <p className="mt-0.5 text-xs leading-relaxed text-foreground/80">
        {t(`${info.kind}.hint`)}
      </p>
      {action && <div className="mt-2">{action}</div>}
      {details && (
        <p
          className="mt-1.5 line-clamp-2 break-words text-xs text-muted-foreground"
          title={details}
        >
          {t("details", { text: details })}
        </p>
      )}
    </div>
  );
}
