"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle, Send, X } from "lucide-react";
import { useTranslations } from "next-intl";

import { WHATSAPP_DEMO_URL } from "@/lib/legal/business";

import { KakajiAvatar } from "./kakaji-avatar";

interface WidgetMessage {
  id: string;
  sender: "kakaji" | "user";
  text: string;
}

const WHATSAPP_URL = WHATSAPP_DEMO_URL;

/**
 * Public-facing Ask Kakaji chat widget mounted on marketing and SkillUp pages.
 * Uses only client-side shopkeeper-friendly replies and links to SkillUp / WhatsApp demo.
 */
export function KakajiChatWidget() {
  const t = useTranslations("KakajiWidget");
  const [open, setOpen] = useState(false);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<WidgetMessage[]>([]);
  const listRef = useRef<HTMLDivElement>(null);
  const nextIdRef = useRef(1);

  const allMessages: WidgetMessage[] = [
    { id: "welcome", sender: "kakaji", text: t("firstMessage") },
    ...messages,
  ];

  useEffect(() => {
    if (!open || !listRef.current) return;
    listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [open, messages, typing]);

  function sendUserMessage(rawText: string) {
    const text = rawText.trim();
    if (!text || typing) return;

    const userId = ++nextIdRef.current;
    const userMsg: WidgetMessage = {
      id: `u-${userId}`,
      sender: "user",
      text,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTyping(true);

    window.setTimeout(() => {
      const replyId = ++nextIdRef.current;
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `k-${replyId}`,
          sender: "kakaji",
          text: t("replyGeneric"),
        },
      ]);
    }, 700);
  }

  return (
    <div className="fixed bottom-4 left-4 z-40 font-sans sm:bottom-6 sm:left-6">
      {open ? (
        <div
          role="dialog"
          aria-label={t("name")}
          className="w-[min(340px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white shadow-[0_16px_48px_rgba(3,62,46,0.22)]"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-3 bg-[#0b5d4f] px-4 py-3 text-white">
            <div className="flex min-w-0 items-center gap-2.5">
              <KakajiAvatar pose="support" size="md" />
              <div className="min-w-0 leading-tight">
                <p className="truncate text-sm font-bold">{t("name")}</p>
                <p className="truncate text-[11px] text-white/80">{t("byLine")}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t("close")}
              className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full text-white/85 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <X className="size-4" aria-hidden />
            </button>
          </div>

          {/* Messages */}
          <div
            ref={listRef}
            className="max-h-72 space-y-2.5 overflow-y-auto bg-[#efeae2] px-3 py-3 text-[13.5px] leading-snug text-[#111b21]"
          >
            {allMessages.map((msg) =>
              msg.sender === "kakaji" ? (
                <div
                  key={msg.id}
                  className="max-w-[86%] rounded-lg rounded-tl-none bg-white px-3 py-2 shadow-sm"
                >
                  <p className="mb-0.5 text-[11px] font-bold text-[#0b5d4f]">
                    {t("name")}
                  </p>
                  <p>{msg.text}</p>
                </div>
              ) : (
                <div
                  key={msg.id}
                  className="ml-auto max-w-[86%] rounded-lg rounded-tr-none bg-[#d9fdd3] px-3 py-2 shadow-sm"
                >
                  <p>{msg.text}</p>
                </div>
              ),
            )}

            {typing ? (
              <div className="max-w-[80%] rounded-lg rounded-tl-none bg-white px-3 py-2 text-xs text-[#4a5f55] shadow-sm">
                {t("typing")}
              </div>
            ) : null}

            {/* Quick shop-type chips */}
            {allMessages.length === 1 && !typing ? (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {(["kirana", "boutique", "clinic", "salon"] as const).map((shop) => (
                  <button
                    key={shop}
                    type="button"
                    onClick={() => sendUserMessage(t(`chips.${shop}`))}
                    className="cursor-pointer rounded-full border border-[#0b5d4f]/30 bg-white px-2.5 py-1 text-xs font-medium text-[#0b5d4f] transition-colors hover:bg-[#eaf4f1]"
                  >
                    {t(`chips.${shop}`)}
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          {/* Helpful action strip */}
          <div className="flex items-center justify-between gap-2 border-t border-[#e2e8f0] bg-[#f7fafa] px-3 py-2 text-xs">
            <Link
              href="/skillup"
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-1 font-semibold text-[#0b5d4f] hover:underline"
            >
              <span>{t("learnSkillup")}</span>
              <ArrowRight className="size-3" aria-hidden />
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#0b5d4f] hover:underline"
            >
              <MessageCircle className="size-3" aria-hidden />
              <span>{t("whatsappDemo")}</span>
            </a>
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendUserMessage(input);
            }}
            className="flex items-center gap-2 border-t border-[#e2e8f0] bg-white px-3 py-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t("placeholder")}
              className="h-9 min-w-0 flex-1 rounded-lg border border-[#e2e8f0] bg-[#f7fafa] px-3 text-sm text-[#162d28] placeholder:text-[#667781] focus:border-[#0b5d4f] focus:outline-none"
            />
            <button
              type="submit"
              aria-label={t("send")}
              className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-[#0b5d4f] text-white transition-colors hover:bg-[#094c40] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b5d4f]"
            >
              <Send className="size-4" aria-hidden />
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex h-12 cursor-pointer items-center gap-2.5 rounded-full border border-[#e2e8f0] bg-white pr-4 pl-2 text-sm font-bold text-[#162d28] shadow-[0_8px_28px_rgba(3,62,46,0.18)] transition-transform hover:scale-[1.02] hover:border-[#0b5d4f]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b5d4f]"
        >
          <KakajiAvatar pose="wave" size="sm" />
          <span>{t("buttonText")}</span>
        </button>
      )}
    </div>
  );
}
