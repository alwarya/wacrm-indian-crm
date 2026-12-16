"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { CheckCheck, FileText, Sparkles, Timer, UserCheck } from "lucide-react";

export type ChatItem =
  | { kind: "in"; text: string }
  | { kind: "out"; text: string; badge?: string }
  | { kind: "pdf"; title: string; meta: string }
  | { kind: "note"; text: string };

/** Pause before the next bubble starts, in ms. */
const GAP = 700;
/** How long the finished chat stays on screen before it plays again. */
const HOLD = 4500;
const FADE = 400;

const REDUCED = "(prefers-reduced-motion: reduce)";
function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia(REDUCED);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
function prefersReducedMotion() {
  return window.matchMedia(REDUCED).matches;
}

function typingMs(item: ChatItem) {
  if (item.kind === "note") return 0;
  const len = item.kind === "pdf" ? item.title.length : item.text.length;
  return Math.min(1500, Math.max(750, len * 20));
}

/**
 * The hero's WhatsApp chat, which is the product itself: a customer asks
 * about price, the AI answers, the chat is assigned to staff, and a GST
 * invoice goes out, while the 24-hour reply timer sits in the header.
 * Played bubble by bubble with typing dots, then looped. Every bubble
 * keeps its place from the start, so nothing on the page jumps. It runs
 * only while on screen, and shows the whole chat at once for visitors who
 * ask for reduced motion. Decorative: the page text tells the same story.
 */
export function LiveChatDemo({
  initial,
  name,
  status,
  timer,
  typingLabel,
  items,
}: {
  initial: string;
  name: string;
  status: string;
  timer: string;
  typingLabel: string;
  items: ChatItem[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(0);
  const [typing, setTyping] = useState(false);
  const [fading, setFading] = useState(false);
  const [running, setRunning] = useState(false);
  const still = useSyncExternalStore(subscribeReducedMotion, prefersReducedMotion, () => false);

  useEffect(() => {
    const el = ref.current;
    if (still || !el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setRunning(entry.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, [still]);

  useEffect(() => {
    if (still || !running) return;
    let timerId: ReturnType<typeof setTimeout>;
    if (fading) {
      timerId = setTimeout(() => {
        setShown(0);
        setFading(false);
      }, FADE);
    } else if (shown >= items.length) {
      timerId = setTimeout(() => setFading(true), HOLD);
    } else {
      const next = items[shown];
      if (typing) {
        timerId = setTimeout(() => {
          setTyping(false);
          setShown((s) => s + 1);
        }, typingMs(next));
      } else if (next.kind === "note") {
        timerId = setTimeout(() => setShown((s) => s + 1), GAP);
      } else {
        timerId = setTimeout(() => setTyping(true), shown === 0 ? 500 : GAP);
      }
    }
    return () => clearTimeout(timerId);
  }, [still, running, fading, shown, typing, items]);

  const customerTyping = typing && items[shown]?.kind === "in";

  return (
    <div
      ref={ref}
      aria-hidden
      className="mx-auto w-full max-w-[380px] rounded-[2rem] border border-border bg-card p-2 shadow-[0_2px_6px_rgba(3,62,46,0.05),0_30px_70px_-20px_rgba(3,62,46,0.28)]"
    >
      <div className="overflow-hidden rounded-[1.6rem] bg-[#efeae2] dark:bg-[#0b141a]">
        <div className="flex items-center gap-3 bg-[#023d39] px-4 py-3 text-white dark:bg-[#202c33]">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-sm font-bold">{initial}</span>
          <div className="min-w-0 flex-1 leading-tight">
            <p className="truncate text-sm font-semibold">{name}</p>
            <p className="truncate text-xs text-white/70">{customerTyping ? typingLabel : status}</p>
          </div>
          <span className="flex shrink-0 items-center gap-1 rounded-full bg-white/10 px-2 py-1 text-[11px] font-semibold tabular-nums text-[#a7f3d0]">
            <Timer className="size-3.5" />
            {timer}
          </span>
        </div>
        <div
          className={`space-y-2 px-3 py-4 text-[13.5px] leading-snug text-[#111b21] transition-opacity duration-300 dark:text-[#e9edef] ${fading ? "opacity-0" : "opacity-100"}`}
        >
          {items.map((item, i) => {
            const visible = still || i < shown;
            const dots = typing && i === shown;
            return (
              <div key={i} className="relative">
                {dots && <TypingDots mine={item.kind !== "in"} />}
                <div
                  className={`transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none ${
                    visible ? "translate-y-0 opacity-100" : "translate-y-1.5 opacity-0"
                  }`}
                >
                  <Bubble item={item} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

const IN = "w-fit max-w-[84%] rounded-2xl rounded-tl-md bg-white px-3 py-2 shadow-sm dark:bg-[#202c33]";
const OUT = "ml-auto w-fit max-w-[84%] rounded-2xl rounded-tr-md bg-[#d9fdd3] px-3 py-2 shadow-sm dark:bg-[#005c4b]";

function Bubble({ item }: { item: ChatItem }) {
  if (item.kind === "in") return <p className={IN}>{item.text}</p>;
  if (item.kind === "out") {
    return (
      <div className={OUT}>
        {item.badge ? (
          <p className="mb-0.5 flex items-center gap-1 text-[11px] font-semibold text-[#0b5c4a] dark:text-[#7fe0b8]">
            <Sparkles className="size-3" />
            {item.badge}
          </p>
        ) : null}
        <p>{item.text}</p>
      </div>
    );
  }
  if (item.kind === "pdf") {
    return (
      <div className={`${OUT} p-1.5`}>
        <div className="flex items-center gap-2.5 rounded-xl bg-white px-3 py-2 dark:bg-[#0b141a]/40">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#fde8e8] text-[#c0392b] dark:bg-white/10 dark:text-[#ff8a80]">
            <FileText className="size-[18px]" />
          </span>
          <div className="min-w-0 leading-tight">
            <p className="truncate text-[13px] font-semibold">{item.title}</p>
            <p className="mt-0.5 text-[11.5px] text-[#667781] dark:text-[#8696a0]">{item.meta}</p>
          </div>
        </div>
        <p className="mt-1 flex justify-end pr-1">
          <CheckCheck className="size-3.5 text-[#53bdeb]" />
        </p>
      </div>
    );
  }
  return (
    <p className="mx-auto flex w-fit items-center gap-1.5 rounded-full bg-white/85 px-3 py-1 text-[11.5px] font-semibold text-[#0b5c4a] dark:bg-[#202c33] dark:text-[#7fe0b8]">
      <UserCheck className="size-3.5" />
      {item.text}
    </p>
  );
}

function TypingDots({ mine }: { mine: boolean }) {
  return (
    <span
      className={`absolute top-0 flex h-[34px] items-center gap-1 rounded-2xl px-3.5 shadow-sm ${
        mine ? "right-0 rounded-tr-md bg-[#d9fdd3] dark:bg-[#005c4b]" : "left-0 rounded-tl-md bg-white dark:bg-[#202c33]"
      }`}
    >
      {[0, 160, 320].map((d) => (
        <span
          key={d}
          className="size-1.5 rounded-full bg-[#667781] dark:bg-[#8696a0] [animation:folloup-typing_1.1s_ease-in-out_infinite]"
          style={{ animationDelay: `${d}ms` }}
        />
      ))}
    </span>
  );
}
