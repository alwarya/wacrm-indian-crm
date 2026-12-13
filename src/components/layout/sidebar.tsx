"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useSidebarCollapsed } from "@/hooks/use-sidebar-collapsed";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/use-auth";
import { useTotalUnread } from "@/hooks/use-total-unread";
import {
  FileText,
  FolderKanban,
  PanelLeftClose,
  PanelLeftOpen,
  Bot,
  CreditCard,
  Gift,
  Plug,
  GitBranch,
  LayoutDashboard,
  MessageSquare,
  Radio,
  Settings,
  UserCog,
  Users,
  Workflow,
  X,
  Zap,
} from "lucide-react";

interface NavItem {
  href: string;
  labelKey: string;
  icon: typeof LayoutDashboard;
  /**
   * When true, the nav row renders a small "Beta" chip after the label.
   * Purely informational — doesn't affect routing or access.
   */
  beta?: boolean;
}

const navItems: NavItem[] = [
  { href: "/dashboard", labelKey: "dashboard", icon: LayoutDashboard },
  { href: "/contacts", labelKey: "contacts", icon: Users },
  { href: "/inbox", labelKey: "liveChat", icon: MessageSquare },
  { href: "/pipelines", labelKey: "pipelines", icon: GitBranch },
  { href: "/templates", labelKey: "templates", icon: FileText },
  { href: "/broadcasts", labelKey: "campaigns", icon: Radio },
  { href: "/automations", labelKey: "automations", icon: Zap },
  { href: "/flows", labelKey: "whatsappForms", icon: Workflow },
  { href: "/billing", labelKey: "billing", icon: CreditCard },
  { href: "/settings", labelKey: "settings", icon: Settings },
  { href: "/integrations", labelKey: "integrations", icon: Plug },
  { href: "/agents", labelKey: "aiChatbot", icon: Bot },
];

const bottomNavItems: NavItem[] = [
  { href: "/invite", labelKey: "invite", icon: Gift },
  { href: "/role", labelKey: "role", icon: UserCog },
  { href: "/projects", labelKey: "allProjects", icon: FolderKanban },
];

interface SidebarProps {
  /** Controlled on mobile by the Header's hamburger button. Ignored on lg+. */
  open?: boolean;
  onClose?: () => void;
}

import { useTranslations } from "next-intl";

export function Sidebar({ open = false, onClose }: SidebarProps) {
  const t = useTranslations("Sidebar");
  const [collapsed, toggleCollapsed] = useSidebarCollapsed();
  const pathname = usePathname();
  const { account } = useAuth();
  const totalUnread = useTotalUnread();
  // Close the drawer when route changes — users opened it to navigate,
  // so once they pick a destination the drawer should get out of the way.
  useEffect(() => {
    onClose?.();
    // Only pathname drives this — onClose identity doesn't need to re-run it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Lock body scroll and allow Escape to close while the drawer is open on
  // mobile. No-ops on desktop because the sidebar isn't positioned there.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <>
      {/* Backdrop — only exists on mobile and only when open. Clicking
          it closes the drawer. Hidden from lg+ since the sidebar is
          part of the main flex row there. */}
      <button
        type="button"
        aria-label={t("closeMenu")}
        onClick={onClose}
        className={cn(
          "fixed inset-0 z-30 bg-background/70 backdrop-blur-sm transition-opacity lg:hidden",
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0",
        )}
      />

      <aside
        className={cn(
          // Mobile: fixed drawer that slides in from the left.
          "fixed inset-y-0 left-0 z-40 flex h-full w-64 flex-col bg-sidebar text-sidebar-foreground",
          "transition-transform duration-200 ease-out will-change-transform",
          open ? "translate-x-0" : "-translate-x-full",
          // Desktop: static rail, always visible.
          "lg:static lg:z-0 lg:translate-x-0 lg:transition-[width]",
          collapsed ? "lg:w-[84px]" : "lg:w-[140px]",
        )}
        aria-label={t("primaryNav")}
      >
        <div className="flex h-20 shrink-0 items-center justify-between gap-2 px-4 lg:justify-center lg:px-2">
          <Link
            href="/dashboard"
            title={account?.name || "FolloUp"}
            className="flex min-w-0 items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25d366]/70"
          >
            {account?.logo_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={account.logo_url} alt={account.name} className="size-11 shrink-0 rounded-xl object-cover" />
            ) : (
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white text-lg font-bold text-sidebar">
                {account?.name ? account.name.trim().charAt(0).toUpperCase() : <MessageSquare className="size-5" />}
              </div>
            )}
            <span className="min-w-0 truncate text-sm font-semibold text-white lg:hidden">{account?.name || "FolloUp"}</span>
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label={t("closeMenu")}
            className="flex size-9 items-center justify-center rounded-md text-white/70 hover:bg-white/10 lg:hidden"
          >
            <X className="size-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-2 pb-2">
          <NavList items={navItems} pathname={pathname} collapsed={collapsed} t={t} totalUnread={totalUnread} />
          <div className="mx-3 my-3 border-t border-white/15" />
          <NavList items={bottomNavItems} pathname={pathname} collapsed={collapsed} t={t} totalUnread={0} />
        </nav>

        <div className="hidden shrink-0 border-t border-white/10 p-2 lg:block">
          <button
            type="button"
            onClick={toggleCollapsed}
            aria-label={collapsed ? t("expand") : t("collapse")}
            title={collapsed ? t("expand") : t("collapse")}
            className="flex h-10 w-full items-center justify-center rounded-lg text-white/75 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25d366]/70"
          >
            {collapsed ? <PanelLeftOpen className="size-5" strokeWidth={1.5} /> : <PanelLeftClose className="size-5" strokeWidth={1.5} />}
          </button>
        </div>
      </aside>
    </>
  );
}

function NavList({
  items,
  pathname,
  collapsed,
  t,
  totalUnread,
}: {
  items: NavItem[];
  pathname: string;
  collapsed: boolean;
  t: (key: string, values?: Record<string, number>) => string;
  totalUnread: number;
}) {
  return (
    <ul className="flex flex-col gap-1">
      {items.map((item) => {
        const isActive =
          pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
        const showUnreadDot = item.href === "/inbox" && totalUnread > 0 && !isActive;
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              title={collapsed ? t(item.labelKey) : undefined}
              className={cn(
                "relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors",
                "lg:flex-col lg:justify-center lg:gap-1 lg:px-1 lg:py-2 lg:text-center lg:text-[13px] lg:leading-tight",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25d366]/70",
                isActive
                  ? "bg-white/15 text-white lg:before:absolute lg:before:inset-y-2 lg:before:left-0 lg:before:w-[3px] lg:before:rounded-full lg:before:bg-[#25d366]"
                  : "text-white/80 hover:bg-white/10 hover:text-white",
              )}
            >
              <item.icon strokeWidth={1.5} className="size-5 shrink-0 lg:size-6" />
              <span className={cn("flex-1 lg:flex-none lg:text-balance", collapsed && "lg:sr-only")}>{t(item.labelKey)}</span>
              {showUnreadDot ? (
                <span
                  aria-label={t("unreadConversations", { count: totalUnread })}
                  className="relative flex size-2 lg:absolute lg:right-3 lg:top-2"
                >
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#25d366] opacity-75" />
                  <span className="relative inline-flex size-2 rounded-full bg-[#25d366]" />
                </span>
              ) : null}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
