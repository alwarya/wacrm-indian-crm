"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AlertTriangle } from "lucide-react";
import { useFormatter, useTranslations } from "next-intl";

import type { BillingSummary } from "@/app/api/billing/route";
import { LOW_CREDIT_THRESHOLD } from "@/lib/billing/plans";

/**
 * Warns when the conversation-credit balance is low, and says plainly
 * what stops at zero. Hidden on Enterprise (unlimited) and when billing
 * can't be read. Re-checks on navigation so a recharge clears it.
 */
export function LowCreditBanner() {
  const t = useTranslations("LowCredits");
  const format = useFormatter();
  const pathname = usePathname();
  const [summary, setSummary] = useState<BillingSummary | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/billing")
      .then((r) => (r.ok ? r.json() : null))
      .then((body) => {
        if (!cancelled) setSummary(body);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [pathname]);

  if (!summary || !summary.metered || summary.plan === "enterprise" || summary.creditBalance > LOW_CREDIT_THRESHOLD) return null;
  const empty = summary.creditBalance <= 0;
  return (
    <div
      role="status"
      className={
        empty
          ? "mb-4 flex flex-wrap items-center gap-3 rounded-xl border border-[#f3c1bc] bg-[#feeceb] px-4 py-3 text-sm text-[#8a1c12]"
          : "mb-4 flex flex-wrap items-center gap-3 rounded-xl border border-[#f5dfa8] bg-[#fef3c7] px-4 py-3 text-sm text-[#7a4a00]"
      }
    >
      <AlertTriangle className="size-4 shrink-0" aria-hidden />
      <p className="flex-1">{empty ? t("empty") : t("low", { count: format.number(summary.creditBalance) })}</p>
      <Link
        href="/billing"
        className="inline-flex h-9 items-center rounded-lg bg-primary px-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {t("cta")}
      </Link>
    </div>
  );
}
