import Link from "next/link";
import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";

import { GoogleTagManager } from "@/components/analytics/google-tag-manager";
import { MicrosoftClarity } from "@/components/analytics/microsoft-clarity";
import { BrandLogo } from "@/components/brand/brand-logo";
import { KakajiChatWidget } from "@/components/kakaji/kakaji-chat-widget";
import { SiteFooter } from "@/components/layout/site-footer";
import { BUSINESS } from "@/lib/legal/business";

// Public pages: pricing and policies. No login needed; the payment
// gateway and Meta review these during account activation.
export default async function LegalLayout({ children }: { children: ReactNode }) {
  const t = await getTranslations("Legal.nav");
  return (
    <div className="min-h-screen bg-background">
      <GoogleTagManager />
      <MicrosoftClarity />
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-4 sm:px-6">
          <Link href="/" aria-label={BUSINESS.brandName} className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <BrandLogo className="h-9" alt={BUSINESS.brandName} />
          </Link>
          <nav className="flex items-center gap-2">
            <Link
              href="/skillup"
              className="hidden h-10 items-center rounded-lg px-3 text-sm font-semibold text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:inline-flex"
            >
              {t("skillup")}
            </Link>
            <Link
              href="/login"
              className="inline-flex h-10 items-center rounded-lg px-3 text-sm font-semibold text-primary transition-colors hover:bg-primary-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {t("login")}
            </Link>
            <Link
              href="/signup"
              className="inline-flex h-10 items-center rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {t("signup")}
            </Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6">{children}</main>
      <SiteFooter />
      <KakajiChatWidget />
    </div>
  );
}
