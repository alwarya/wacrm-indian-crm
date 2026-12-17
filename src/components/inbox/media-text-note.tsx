"use client";

import { useState } from "react";
import { FileText, ImageIcon, Mic } from "lucide-react";
import type { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

type Translator = ReturnType<typeof useTranslations>;

/** Transcripts longer than this start folded to three lines. */
const FOLD_AT_CHARS = 220;

/**
 * The text behind a customer's voice note or photo, shown under it in
 * the thread: the transcript (with a one-line gist when it's long) or
 * the photo's description. Written by the account's AI, so it carries a
 * quiet "may have mistakes" hint and staff can still play the original.
 */
export function MediaTextNote({
  kind,
  text,
  gist,
  t,
}: {
  kind: "audio" | "image";
  /** Transcript (audio) or description (image). */
  text: string;
  /** One-line gist of a long voice note. */
  gist?: string | null;
  t: Translator;
}) {
  const long = text.length > FOLD_AT_CHARS;
  const [open, setOpen] = useState(false);
  const Icon = kind === "audio" ? Mic : ImageIcon;

  return (
    <div
      className="mt-1.5 max-w-72 rounded-lg border border-border/60 bg-background/70 px-2.5 py-2 text-foreground"
      data-testid={`media-text-${kind}`}
    >
      <p className="flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
        <Icon className="h-3 w-3 shrink-0" aria-hidden />
        {kind === "audio" ? t("voiceAsText") : t("photoAsText")}
      </p>
      {gist ? (
        <p className="mt-1 flex gap-1.5 text-sm font-medium">
          <FileText className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground" aria-hidden />
          <span className="break-words">
            <span className="sr-only">{t("gist")}: </span>
            {gist}
          </span>
        </p>
      ) : null}
      <p
        className={cn(
          "mt-1 whitespace-pre-wrap break-words text-sm",
          gist && "text-muted-foreground",
          long && !open && "line-clamp-3",
        )}
      >
        {text}
      </p>
      <div className="mt-1 flex items-center justify-between gap-2">
        <span className="text-[10px] text-muted-foreground">{t("aiMayBeWrong")}</span>
        {long ? (
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="text-[11px] font-medium text-primary hover:underline"
          >
            {open ? t("showLess") : t("showMore")}
          </button>
        ) : null}
      </div>
    </div>
  );
}
