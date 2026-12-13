import Link from "next/link";
import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";

import { LegalLinks } from "@/components/legal/legal-links";
import { BUSINESS } from "@/lib/legal/business";

// Public pages: pricing and policies. No login needed; Razorpay and
// Meta review these during account activation.
export default async function LegalLayout({ children }: { children: ReactNode }) {
  const t = await getTranslations("Legal.nav");
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-4 sm:px-6">
          <Link href="/login" className="text-xl font-bold tracking-tight text-primary">
            {BUSINESS.brandName}
          </Link>
          <Link
            href="/login"
            className="inline-flex h-10 items-center rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {t("login")}
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6">{children}</main>
      <footer className="border-t border-border py-8">
        <LegalLinks />
      </footer>
    </div>
  );
}
