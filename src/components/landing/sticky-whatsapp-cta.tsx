"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";

/**
 * Phone-only WhatsApp button pinned to the bottom of the home page. It
 * appears once the hero has scrolled away, and steps aside while the
 * closing "get started" section is on screen (that section has its own
 * WhatsApp button and number box) or while the keyboard is open for a
 * field, so it never covers an input.
 */
export function StickyWhatsAppCta({
  href,
  label,
  heroId,
  endId,
}: {
  href: string;
  label: string;
  heroId: string;
  endId: string;
}) {
  const [pastHero, setPastHero] = useState(false);
  const [atEnd, setAtEnd] = useState(false);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const hero = document.getElementById(heroId);
    const end = document.getElementById(endId);
    if (!hero || typeof IntersectionObserver === "undefined") return;
    const heroObs = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting && e.boundingClientRect.top < 0));
    heroObs.observe(hero);
    const endObs = end ? new IntersectionObserver(([e]) => setAtEnd(e.isIntersecting)) : null;
    if (end) endObs?.observe(end);

    const isField = (t: EventTarget | null) =>
      t instanceof HTMLElement && (t.matches("input, textarea, select") || t.isContentEditable);
    const onFocusIn = (e: FocusEvent) => setTyping(isField(e.target));
    const onFocusOut = () => setTyping(false);
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);
    return () => {
      heroObs.disconnect();
      endObs?.disconnect();
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
    };
  }, [heroId, endId]);

  const show = pastHero && !atEnd && !typing;

  return (
    <div
      aria-hidden={!show}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 px-4 pt-3 shadow-[0_-4px_16px_rgba(3,62,46,0.08)] backdrop-blur-sm transition-transform duration-300 ease-out motion-reduce:transition-none sm:hidden ${
        show ? "translate-y-0" : "pointer-events-none translate-y-full"
      }`}
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={show ? 0 : -1}
        className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#25d366] text-[17px] font-bold text-[#0b2e22] transition-colors hover:bg-[#1fbe5b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        <MessageCircle className="size-5" aria-hidden />
        {label}
      </a>
    </div>
  );
}
