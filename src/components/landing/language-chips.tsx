"use client";

import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";

import { LOCALE_LABELS, SWITCHER_LOCALES, writeLocaleCookie, type AppLocale } from "@/i18n/locales";

/** English / हिन्दी / मराठी chips on the home page that switch the site language. */
export function LanguageChips({ label }: { label: string }) {
  const router = useRouter();
  const current = useLocale();

  function choose(locale: AppLocale) {
    if (locale === current) return;
    writeLocaleCookie(locale);
    router.refresh();
  }

  return (
    <div role="group" aria-label={label} className="mt-6 flex flex-wrap items-center justify-center gap-2 text-sm text-muted-foreground lg:justify-start">
      <span>{label}</span>
      {SWITCHER_LOCALES.map((locale) => {
        const active = locale === current;
        return (
          <button
            key={locale}
            type="button"
            lang={locale}
            aria-pressed={active}
            onClick={() => choose(locale)}
            className={`min-h-9 rounded-full border px-3.5 py-1 font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              active
                ? "border-primary bg-primary text-primary-foreground"
                : "cursor-pointer border-border bg-card text-foreground hover:border-primary hover:text-primary"
            }`}
          >
            {LOCALE_LABELS[locale]}
          </button>
        );
      })}
    </div>
  );
}
