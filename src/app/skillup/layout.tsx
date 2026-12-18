import Link from "next/link";
import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";

import { GoogleTagManager } from "@/components/analytics/google-tag-manager";
import { MicrosoftClarity } from "@/components/analytics/microsoft-clarity";
import { BrandLogo } from "@/components/brand/brand-logo";
import { KakajiChatWidget } from "@/components/kakaji/kakaji-chat-widget";
import { LanguageToggle } from "@/components/landing/language-toggle";
import { SiteFooter } from "@/components/layout/site-footer";
import { BUSINESS } from "@/lib/legal/business";

/**
 * Public layout for /skillup and lesson pages. Matches the home page header
 * (logo, EN/HI/MR language toggle, public nav links) and shared footer.
 */
export default async function SkillUpLayout({ children }: { children: ReactNode }) {
  const t = await getTranslations("Landing.nav");

  return (
    <div className="min-h-screen bg-background">
      <GoogleTagManager />
      <MicrosoftClarity />
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-2 px-4 sm:gap-3 sm:px-6">
          <Link
            href="/"
            aria-label={BUSINESS.brandName}
            className="shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <BrandLogo className="h-9" alt={BUSINESS.brandName} />
          </Link>
          <nav className="flex min-w-0 items-center gap-2 sm:gap-4">
            <LanguageToggle label={t("language")} />
            <Link
              href="/features"
              className="hidden text-[15px] font-semibold text-muted-foreground hover:text-primary md:inline"
            >
              {t("features")}
            </Link>
            <Link
              href="/pricing"
              className="hidden text-[15px] font-semibold text-muted-foreground hover:text-primary sm:inline"
            >
              {t("pricing")}
            </Link>
            <Link
              href="/skillup"
              className="hidden text-[15px] font-semibold text-primary min-[420px]:inline"
            >
              {t("skillup")}
            </Link>
            <Link
              href="/login"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-lg border border-primary bg-card px-3 text-sm font-semibold text-primary transition-colors hover:bg-primary-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-4 sm:text-[15px]"
            >
              {t("login")}
            </Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">{children}</main>
      <SiteFooter />
      <KakajiChatWidget />
    </div>
  );
}
