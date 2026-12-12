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

/** Dark-teal "Home / Page" bar shown above every page except the full-height inbox. */
export function PageHeaderBar() {
  const t = useTranslations("Sidebar");
  const pathname = usePathname();
  const hit = CRUMBS.find(([path]) => pathname === path || pathname.startsWith(`${path}/`));
  if (!hit || hit[0] === "/inbox") return null;

  return (
    <nav
      aria-label={t("breadcrumb")}
      className="mb-6 flex items-center gap-2 rounded-2xl bg-[#023d39] px-6 py-4 text-[15px] text-white"
    >
      <Link href="/dashboard" className="font-medium text-white/80 hover:text-white">
        {t("home")}
      </Link>
      <ChevronRight className="size-4 text-white/60" aria-hidden />
      <span className="font-semibold" aria-current="page">
        {t(hit[1])}
      </span>
    </nav>
  );
}
