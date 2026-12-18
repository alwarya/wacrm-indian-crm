"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { BadgeCheck, CheckCheck, IndianRupee, ShoppingBag } from "lucide-react";

export interface SkillUpChatMessage {
  id: string;
  sender: "customer" | "shop" | "system";
  text: string;
  card?: {
    kind: "catalog" | "payment" | "button";
    title: string;
    meta?: string;
  };
}

export interface SkillUpChatPreviewProps {
  initial: string;
  name: string;
  status: string;
  verified?: boolean;
  senderName?: string;
  floatingBadge?: string;
  messages: SkillUpChatMessage[];
  mode?: "loop" | "once";
  compact?: boolean;
  className?: string;
}

/**
 * Animated WhatsApp-style chat preview matching the homepage ChatPreview
 * component (#023d39 header, #efeae2 canvas, white/#d9fdd3 bubbles).
 * Plays on scroll into view and respects prefers-reduced-motion.
 */
export function SkillUpChatPreview({
  initial,
  name,
  status,
  verified = false,
  senderName,
  floatingBadge,
  messages,
  mode = "once",
  compact = false,
  className = "",
}: SkillUpChatPreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(
    () => typeof window !== "undefined" && typeof IntersectionObserver === "undefined",
  );
  const reducedMotion = useSyncExternalStore(
    (onStoreChange) => {
      if (typeof window === "undefined") return () => {};
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      mq.addEventListener("change", onStoreChange);
      return () => mq.removeEventListener("change", onStoreChange);
    },
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
  const [visibleCount, setVisibleCount] = useState(0);
  const [typingForShop, setTypingForShop] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || reducedMotion || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion]);

  useEffect(() => {
    if (!inView || reducedMotion || messages.length === 0) return;

    let cancelled = false;
    const timers: number[] = [];

    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        const id = window.setTimeout(() => {
          if (!cancelled) resolve();
        }, ms);
        timers.push(id);
      });

    async function runSequence() {
      do {
        setVisibleCount(0);
        setTypingForShop(false);
        await wait(250);
        if (cancelled) return;

        for (let i = 0; i < messages.length; i++) {
          const msg = messages[i];
          if (msg.sender === "shop") {
            setTypingForShop(true);
            await wait(700);
            if (cancelled) return;
            setTypingForShop(false);
          } else if (i > 0) {
            await wait(550);
            if (cancelled) return;
          }
          setVisibleCount(i + 1);
          await wait(350);
          if (cancelled) return;
        }

        if (mode === "loop") {
          await wait(2000);
        }
      } while (mode === "loop" && !cancelled);
    }

    runSequence();

    return () => {
      cancelled = true;
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [inView, reducedMotion, messages, mode]);

  const shownMessages = reducedMotion ? messages : messages.slice(0, visibleCount);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`relative mx-auto w-full max-w-[340px] ${className}`}
    >
      {floatingBadge ? (
        <div className="mb-2 flex justify-end sm:mb-0">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-card px-3 py-1 text-xs font-semibold text-primary shadow-sm sm:absolute sm:-top-3 sm:right-3 sm:z-10">
            <ShoppingBag className="size-3.5" aria-hidden />
            {floatingBadge}
          </span>
        </div>
      ) : null}

      <div
        className={
          compact
            ? "rounded-2xl border border-border bg-card p-1.5 shadow-sm"
            : "rounded-[2rem] border border-border bg-card p-2 shadow-[0_8px_40px_rgba(3,62,46,0.14)]"
        }
      >
        <div
          className={`overflow-hidden bg-[#efeae2] ${
            compact ? "rounded-[1.15rem]" : "rounded-[1.6rem]"
          }`}
        >
          {/* WhatsApp Header */}
          <div
            className={`flex items-center gap-2.5 bg-[#023d39] text-white ${
              compact ? "px-3 py-2.5" : "px-4 py-3"
            }`}
          >
            <span
              className={`flex shrink-0 items-center justify-center rounded-full bg-white/15 font-bold ${
                compact ? "size-7 text-xs" : "size-9 text-sm"
              }`}
            >
              {initial}
            </span>
            <div className="min-w-0 leading-tight">
              <p
                className={`flex items-center gap-1 truncate font-semibold ${
                  compact ? "text-xs" : "text-sm"
                }`}
              >
                <span className="truncate">{name}</span>
                {verified ? (
                  <BadgeCheck
                    className="size-3.5 shrink-0 text-[#25d366]"
                    aria-hidden
                  />
                ) : null}
              </p>
              <p className={compact ? "text-[10.5px] text-white/75" : "text-xs text-white/75"}>
                {status}
              </p>
            </div>
          </div>

          {/* Chat Bubbles */}
          <div
            className={`space-y-2 text-[#111b21] ${
              compact
                ? "min-h-[168px] px-2.5 py-3 text-xs leading-snug"
                : "min-h-[248px] px-3 py-4 text-[13.5px] leading-snug"
            }`}
          >
            {shownMessages.map((msg) => {
              if (msg.sender === "system") {
                return (
                  <p
                    key={msg.id}
                    className="mx-auto flex w-fit items-center gap-1.5 rounded-full bg-white/85 px-3 py-1 text-[11px] font-semibold text-[#0b5c4a] shadow-xs animate-in fade-in slide-in-from-bottom-2 duration-300"
                  >
                    <CheckCheck className="size-3.5 shrink-0" aria-hidden />
                    <span>{msg.text}</span>
                  </p>
                );
              }

              const isShop = msg.sender === "shop";
              return (
                <div
                  key={msg.id}
                  className={`max-w-[84%] rounded-lg shadow-sm animate-in fade-in slide-in-from-bottom-2 duration-300 ${
                    isShop
                      ? "ml-auto rounded-tr-none bg-[#d9fdd3]"
                      : "rounded-tl-none bg-white"
                  } ${msg.card ? "p-1.5" : "px-3 py-2"}`}
                >
                  {msg.card ? (
                    <div className="space-y-1.5">
                      {isShop && senderName ? (
                        <p className="px-1.5 pt-1 text-[10.5px] font-bold text-[#0b5d4f]">
                          {senderName}
                        </p>
                      ) : null}
                      <p className={isShop && senderName ? "px-1.5" : "px-1.5 pt-1"}>
                        {msg.text}
                      </p>
                      <div className="flex items-center gap-2 rounded-md bg-white px-2.5 py-2">
                        <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#e6f2ed] text-[#0b5c4a]">
                          {msg.card.kind === "payment" ? (
                            <IndianRupee className="size-3.5" aria-hidden />
                          ) : (
                            <ShoppingBag className="size-3.5" aria-hidden />
                          )}
                        </span>
                        <div className="min-w-0 leading-tight">
                          <p className="truncate text-[12px] font-semibold text-[#111b21]">
                            {msg.card.title}
                          </p>
                          {msg.card.meta ? (
                            <p className="truncate text-[10.5px] text-[#667781]">
                              {msg.card.meta}
                            </p>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <>
                      {isShop && senderName ? (
                        <p className="mb-0.5 text-[10.5px] font-bold text-[#0b5d4f]">
                          {senderName}
                        </p>
                      ) : null}
                      <p>{msg.text}</p>
                    </>
                  )}
                </div>
              );
            })}

            {typingForShop ? (
              <div className="ml-auto flex w-fit items-center gap-1 rounded-lg rounded-tr-none bg-[#d9fdd3] px-3 py-2.5 shadow-sm animate-in fade-in duration-200">
                <span className="size-1.5 animate-bounce rounded-full bg-[#0b5c4a]/70 [animation-delay:0ms]" />
                <span className="size-1.5 animate-bounce rounded-full bg-[#0b5c4a]/70 [animation-delay:150ms]" />
                <span className="size-1.5 animate-bounce rounded-full bg-[#0b5c4a]/70 [animation-delay:300ms]" />
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
