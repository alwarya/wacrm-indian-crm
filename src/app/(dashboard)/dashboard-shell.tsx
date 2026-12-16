"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { AuthProvider, useAuth } from "@/hooks/use-auth";
import { useVisualViewportVars } from "@/hooks/use-visual-viewport-vars";
import { claimPendingReferral } from "@/lib/referrals/pending";
import { Sidebar } from "@/components/layout/sidebar";
import { PageHeaderBar } from "@/components/layout/page-header-bar";
import { Header } from "@/components/layout/header";
import { DemoBanner } from "@/components/layout/demo-banner";
import { BrandingSync } from "@/components/layout/branding-sync";
import { AccountAccessAlert } from "@/components/layout/account-access-alert";
import { LowCreditBanner } from "@/components/layout/low-credit-banner";
import { PresenceHeartbeat } from "@/components/presence/presence-heartbeat";
import { BrowserNotificationsListener } from "@/components/notifications/browser-notifications-listener";

// Auth-gated dashboard shell. Extracted from the layout so the layout
// itself can stay a server component and export metadata (noindex) —
// client components can't export Next's metadata object.

function DashboardShellInner({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const fullBleed = usePathname().startsWith("/inbox");
  const t = useTranslations("DashboardShell");
  useVisualViewportVars();

  // Sidebar drawer state — only used on mobile. On lg+ the sidebar is
  // always visible and this stays at `false` (ignored by the component).
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const closeSidebar = useCallback(() => setSidebarOpen(false), []);

  useEffect(() => {
    if (user) void claimPendingReferral();
  }, [user]);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="flex h-dvh items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          <p className="text-sm text-muted-foreground">{t("loading")}</p>
        </div>
      </div>
    );
  }

  if (!user) return null;

  return (
    // Pinned to the visible part of the screen (see useVisualViewportVars),
    // so the iPhone keyboard can't push the header away or hide the composer.
    <div
      className="fixed inset-x-0 flex overflow-hidden bg-background"
      style={{
        top: "var(--vv-top, 0px)",
        height: "var(--vv-height, 100dvh)",
        paddingBottom: "var(--kb-gap, 0px)",
      }}
    >
      <BrandingSync />
      {/* Reports this tab's online/away presence once we know a user is
          signed in. Headless — renders nothing. */}
      <PresenceHeartbeat />
      {/* Desktop alerts for new customer messages (opt-in via Settings →
          Your profile). Headless — renders nothing. */}
      <BrowserNotificationsListener />
      <Sidebar open={sidebarOpen} onClose={closeSidebar} />
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* In Live Chat, .kb-hide steps aside on phones while the keyboard
            is open, so the chat and its composer keep the room that is left. */}
        {/* .chat-hide: an open chat on a phone takes the whole screen,
            WhatsApp style; its own header has the back button. */}
        <div className={fullBleed ? "kb-hide chat-hide contents" : "contents"}>
          <DemoBanner />
          <Header onOpenSidebar={() => setSidebarOpen(true)} />
        </div>
        {/* Thinner horizontal padding on mobile so cards have room to breathe. */}
        <main className={fullBleed ? "flex min-h-0 flex-1 flex-col overflow-hidden" : "flex-1 overflow-y-auto p-4 sm:p-6 lg:p-10"}>
          {/* Above every page: writes are being rejected and here's why.
              Renders nothing unless the account/role failed to resolve. */}
          <AccountAccessAlert />
          <div className={fullBleed ? "kb-hide contents" : "contents"}>
            <PageHeaderBar />
          </div>
          {children}
          {/* Credits warning sits under the page on phones; desktop shows
              it as a header pill. */}
          <div className={fullBleed ? "kb-hide contents" : "contents"}>
            <LowCreditBanner />
          </div>
        </main>
      </div>
    </div>
  );
}

export function DashboardShell({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <DashboardShellInner>{children}</DashboardShellInner>
    </AuthProvider>
  );
}
