"use client";

import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import { useTransition } from "react";

import { LOCALE_LABELS, SWITCHER_LOCALES, writeLocaleCookie, type AppLocale } from "@/i18n/locales";

/** Short marks that fit a phone header; the full name is the accessible label. */
const SHORT: Record<string, string> = { en: "EN", hi: "हिं", mr: "मरा" };

/**
 * English / हिन्दी / मराठी switch in the home page header. One language
 * shows at a time: picking one stores the cookie and re-renders the page
 * in that language.
 */
export function LanguageToggle({ label }: { label: string }) {
  const router = useRouter();
  const current = useLocale();
  const [pending, startTransition] = useTransition();

  function choose(locale: AppLocale) {
    if (locale === current) return;
    writeLocaleCookie(locale);
    startTransition(() => router.refresh());
  }

  return (
    <div
      role="group"
      aria-label={label}
      aria-busy={pending}
      className={`flex shrink-0 items-center rounded-full border border-border bg-card p-0.5 ${pending ? "opacity-70" : ""}`}
    >
      {SWITCHER_LOCALES.map((locale) => {
        const active = locale === current;
        return (
          <button
            key={locale}
            type="button"
            lang={locale}
            aria-pressed={active}
            aria-label={LOCALE_LABELS[locale]}
            title={LOCALE_LABELS[locale]}
            onClick={() => choose(locale)}
            className={`min-h-9 min-w-9 rounded-full px-2 sm:min-w-10 sm:px-2.5 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              active ? "bg-primary text-primary-foreground" : "cursor-pointer text-muted-foreground hover:text-primary"
            }`}
          >
            {SHORT[locale] ?? locale.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
