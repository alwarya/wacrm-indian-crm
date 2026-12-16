"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { CalendarCheck, CheckCheck, Home } from "lucide-react";

export type ChatItem =
  | { kind: "in" | "out"; text: string }
  | { kind: "card"; title: string; meta: string }
  | { kind: "chip"; text: string };

/** Pause before the next bubble starts, in ms. */
const GAP = 650;
/** How long the finished chat stays on screen before it plays again. */
const HOLD = 4200;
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
  if (item.kind === "chip") return 0;
  const len = item.kind === "card" ? item.title.length : item.text.length;
  return Math.min(1500, Math.max(750, len * 22));
}

/**
 * The hero's WhatsApp chat: a property enquiry that turns into a booked
 * site visit, played bubble by bubble with typing dots, then looped. Every
 * bubble keeps its place in the layout from the start, so nothing on the
 * page jumps while it plays. It only runs while it is on screen, and shows
 * the whole chat at once for visitors who ask for reduced motion.
 * Decorative: the same story is told by the page's text.
 */
export function LiveChatDemo({
  initial,
  name,
  status,
  typingLabel,
  items,
}: {
  initial: string;
  name: string;
  status: string;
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
    let timer: ReturnType<typeof setTimeout>;
    if (fading) {
      timer = setTimeout(() => {
        setShown(0);
        setFading(false);
      }, FADE);
    } else if (shown >= items.length) {
      timer = setTimeout(() => setFading(true), HOLD);
    } else {
      const next = items[shown];
      if (typing) {
        timer = setTimeout(() => {
          setTyping(false);
          setShown((s) => s + 1);
        }, typingMs(next));
      } else if (next.kind === "chip") {
        timer = setTimeout(() => setShown((s) => s + 1), GAP);
      } else {
        timer = setTimeout(() => setTyping(true), shown === 0 ? 500 : GAP);
      }
    }
    return () => clearTimeout(timer);
  }, [still, running, fading, shown, typing, items]);

  return (
    <div
      ref={ref}
      aria-hidden
      className="mx-auto w-full max-w-[340px] rounded-[2rem] border border-border bg-card p-2 shadow-[0_8px_40px_rgba(3,62,46,0.14)]"
    >
      <div className="overflow-hidden rounded-[1.6rem] bg-[#efeae2] dark:bg-[#0b141a]">
        <div className="flex items-center gap-3 bg-[#023d39] px-4 py-3 text-white dark:bg-[#202c33]">
          <span className="flex size-9 items-center justify-center rounded-full bg-white/15 text-sm font-bold">{initial}</span>
          <div className="min-w-0 leading-tight">
            <p className="truncate text-sm font-semibold">{name}</p>
            <p className="truncate text-xs text-white/70">{typing && items[shown]?.kind === "in" ? typingLabel : status}</p>
          </div>
        </div>
        <div
          className={`space-y-2 px-3 py-4 text-[13.5px] leading-snug text-[#111b21] transition-opacity duration-300 dark:text-[#e9edef] ${fading ? "opacity-0" : "opacity-100"}`}
        >
          {items.map((item, i) => {
            const visible = still || i < shown;
            const dots = typing && i === shown;
            const mine = item.kind === "out" || item.kind === "card";
            return (
              <div key={i} className="relative">
                {dots && <TypingDots mine={mine} />}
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

const IN = "max-w-[82%] w-fit rounded-lg rounded-tl-none bg-white px-3 py-2 shadow-sm dark:bg-[#202c33]";
const OUT = "ml-auto max-w-[82%] w-fit rounded-lg rounded-tr-none bg-[#d9fdd3] px-3 py-2 shadow-sm dark:bg-[#005c4b]";

function Bubble({ item }: { item: ChatItem }) {
  if (item.kind === "in") return <p className={IN}>{item.text}</p>;
  if (item.kind === "out") return <p className={OUT}>{item.text}</p>;
  if (item.kind === "card") {
    return (
      <div className={`${OUT} p-1.5`}>
        <div className="flex items-center gap-2.5 rounded-md bg-white px-3 py-2 dark:bg-[#0b141a]/40">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-[#e6f2ed] text-[#0b5c4a] dark:bg-white/10 dark:text-[#7fe0b8]">
            <Home className="size-4.5" />
          </span>
          <div className="min-w-0 leading-tight">
            <p className="text-[13px] font-semibold">{item.title}</p>
            <p className="mt-0.5 text-[11.5px] text-[#667781] dark:text-[#8696a0]">{item.meta}</p>
          </div>
        </div>
      </div>
    );
  }
  return (
    <p className="mx-auto flex w-fit items-center gap-1.5 rounded-full bg-white/85 px-3 py-1 text-[11.5px] font-semibold text-[#0b5c4a] dark:bg-[#202c33] dark:text-[#7fe0b8]">
      <CalendarCheck className="size-3.5" />
      {item.text}
      <CheckCheck className="size-3.5 text-[#53bdeb]" />
    </p>
  );
}

function TypingDots({ mine }: { mine: boolean }) {
  return (
    <span
      className={`absolute top-0 flex h-[34px] items-center gap-1 rounded-lg px-3.5 shadow-sm ${
        mine ? "right-0 rounded-tr-none bg-[#d9fdd3] dark:bg-[#005c4b]" : "left-0 rounded-tl-none bg-white dark:bg-[#202c33]"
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
