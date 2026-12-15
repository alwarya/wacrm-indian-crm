"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Gentle fade-and-rise as a block scrolls into view, after React Bits'
 * "FadeContent", rewritten with an IntersectionObserver and a CSS
 * transition so no animation library ships. The content is visible in the
 * server HTML; it is only hidden once JavaScript runs and the block is
 * still below the fold, and never when the visitor asks for reduced motion.
 */
export function FadeIn({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li";
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    el.style.opacity = "0";
    el.style.transform = "translateY(12px)";
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Reveal on entering the view, or at once if the visitor jumped past it.
        if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return;
        el.style.transition = `opacity 500ms ease-out ${delay}ms, transform 500ms ease-out ${delay}ms`;
        el.style.opacity = "";
        el.style.transform = "";
        observer.disconnect();
        // Hand transitions back to the element's own classes (hover lift).
        window.setTimeout(() => {
          el.style.transition = "";
        }, 500 + delay);
      },
      // The huge top margin counts blocks above the screen as seen.
      { rootMargin: "100000px 0px -10% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <Tag ref={ref as never} className={className}>
      {children}
    </Tag>
  );
}
