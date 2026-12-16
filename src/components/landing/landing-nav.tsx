"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

import { BrandLogo } from "@/components/brand/brand-logo";
import { LanguageToggle } from "@/components/landing/language-toggle";

type NavLink = { href: string; label: string };

/**
 * Sticky home page header: logo, section links, the language switch,
 * Log in and one primary action (Try free demo). On phones the links,
 * language switch and Log in fold into a menu so the bar keeps only the
 * logo, the primary action and the menu button.
 */
export function LandingNav({
  brand,
  links,
  login,
  demo,
  languageLabel,
  menuLabel,
  closeLabel,
}: {
  brand: string;
  links: NavLink[];
  login: string;
  demo: string;
  languageLabel: string;
  menuLabel: string;
  closeLabel: string;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/75">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link href="/" aria-label={brand} className={`shrink-0 rounded-lg ${focus}`}>
          <BrandLogo className="h-8 sm:h-9" alt={brand} />
        </Link>

        <nav aria-label={menuLabel} className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className={`rounded-lg px-3 py-2 text-[15px] font-medium text-muted-foreground hover:text-foreground ${focus}`}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden lg:block">
            <LanguageToggle label={languageLabel} />
          </div>
          <Link href="/login" className={`hidden rounded-lg px-3 py-2 text-[15px] font-semibold text-foreground hover:text-primary lg:inline-flex ${focus}`}>
            {login}
          </Link>
          <a
            href="#demo"
            className={`inline-flex h-11 items-center justify-center whitespace-nowrap rounded-xl bg-primary px-4 text-[15px] font-semibold text-primary-foreground transition-colors hover:bg-primary-hover ${focus}`}
          >
            {demo}
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="landing-menu"
            aria-label={open ? closeLabel : menuLabel}
            onClick={() => setOpen((o) => !o)}
            className={`inline-flex size-11 items-center justify-center rounded-xl border border-border bg-card text-foreground lg:hidden ${focus}`}
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </div>

      {open ? (
        <div id="landing-menu" className="border-t border-border bg-background lg:hidden">
          <nav aria-label={menuLabel} className="mx-auto flex max-w-6xl flex-col px-4 py-2 sm:px-6">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`flex min-h-12 items-center rounded-lg px-2 text-base font-semibold text-foreground ${focus}`}
              >
                {l.label}
              </a>
            ))}
            <div className="mt-1 flex items-center justify-between gap-3 border-t border-border px-2 py-3">
              <LanguageToggle label={languageLabel} />
              <Link href="/login" className={`inline-flex h-11 items-center rounded-xl border border-border px-4 text-[15px] font-semibold text-foreground ${focus}`}>
                {login}
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
