"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";

const CRUMBS: ReadonlyArray<readonly [string, string]> = [
  ["/dashboard", "dashboard"],
  ["/contacts", "contacts"],
  ["/inbox", "liveChat"],
  ["/pipelines", "pipelines"],
  ["/payments", "payments"],
  ["/templates", "templates"],
  ["/broadcasts", "campaigns"],
  ["/automations", "automations"],
  ["/flows", "whatsappForms"],
  ["/billing", "billing"],
  ["/settings", "settings"],
  ["/integrations", "integrations"],
  ["/agents", "aiChatbot"],
  ["/invite", "invite"],
  ["/role", "role"],
  ["/projects", "allProjects"],
  ["/notifications", "notifications"],
];

/** Small text "Home > Page" breadcrumb shown above every page except the full-height inbox. */
export function PageHeaderBar() {
  const t = useTranslations("Sidebar");
  const pathname = usePathname();
  const hit = CRUMBS.find(([path]) => pathname === path || pathname.startsWith(`${path}/`));
  if (!hit || hit[0] === "/inbox") return null;

  return (
    <nav
      aria-label={t("breadcrumb")}
      className="mb-3 flex items-center gap-1.5 text-[13px] text-muted-foreground"
    >
      <Link
        href="/dashboard"
        className="rounded font-medium hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {t("home")}
      </Link>
      <ChevronRight className="size-3.5" aria-hidden />
      <span className="font-semibold text-foreground" aria-current="page">
        {t(hit[1])}
      </span>
    </nav>
  );
}
