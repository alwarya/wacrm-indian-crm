"use client";

import { Languages } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  LOCALE_LABELS,
  SWITCHER_LOCALES,
  writeLocaleCookie,
  type AppLocale,
} from "@/i18n/locales";

/**
 * Header language picker (English / हिन्दी / मराठी). Stores the choice in a
 * cookie and re-renders the server tree so the whole CRM switches at once.
 */
export function LanguageSwitcher() {
  const t = useTranslations("Header");
  const locale = useLocale() as AppLocale;
  const router = useRouter();

  function choose(next: AppLocale) {
    if (next === locale) return;
    writeLocaleCookie(next);
    router.refresh();
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={t("language")}
        title={t("language")}
        className="flex h-10 cursor-pointer items-center gap-1.5 rounded-md px-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
      >
        <Languages className="h-4 w-4" />
        <span className="hidden sm:max-xl:hidden xl:inline">{LOCALE_LABELS[locale] ?? LOCALE_LABELS.en}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={6} className="min-w-36">
        {SWITCHER_LOCALES.map((code) => (
          <DropdownMenuItem
            key={code}
            onClick={() => choose(code)}
            className={code === locale ? "font-semibold text-primary" : undefined}
          >
            {LOCALE_LABELS[code]}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
