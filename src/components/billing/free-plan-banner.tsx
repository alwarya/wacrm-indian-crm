"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { Sparkles, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useCreditSummary } from "@/components/layout/low-credit-banner";
import { LOW_CREDIT_THRESHOLD } from "@/lib/billing/plans";

const KEY = "folloup.free-plan-banner.dismissed";

/** Slim banner nudging free accounts to the Bill & Pay page. Dismissed per browser session. */
export function FreePlanBanner() {
  const t = useTranslations("PlanGate.banner");
  // Server and first hydration render report "dismissed" so the markup matches;
  // the real sessionStorage value is read after hydration.
  const storedDismissed = useSyncExternalStore(
    () => () => {},
    () => {
      try {
        return window.sessionStorage.getItem(KEY) === "1";
      } catch {
        return false;
      }
    },
    () => true,
  );
  const [dismissed, setHidden] = useState(false);
  // The low/zero credit warning already asks for a recharge; one nudge is enough.
  const credits = useCreditSummary();
  const creditWarningShown = Boolean(credits?.metered && credits.creditBalance <= LOW_CREDIT_THRESHOLD);
  if (dismissed || storedDismissed || creditWarningShown) return null;
  if (credits?.plan && credits.plan !== "starter") return null;
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-xl border border-[#f5d9a0] dark:border-amber-500/30 bg-[#fff7e6] px-4 py-3 text-sm text-[#7a4b00] dark:text-amber-200">
      <Sparkles className="size-4 shrink-0" aria-hidden />
      <p className="min-w-[12rem] flex-1 font-medium">{t("text")}</p>
      <Link
        href="/billing"
        className="inline-flex h-9 items-center rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {t("cta")}
      </Link>
      <button
        type="button"
        aria-label={t("dismiss")}
        onClick={() => {
          setHidden(true);
          try {
            window.sessionStorage.setItem(KEY, "1");
          } catch {
            /* ignore */
          }
        }}
        className="flex size-8 cursor-pointer items-center justify-center rounded-full hover:bg-black/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <X className="size-4" aria-hidden />
      </button>
    </div>
  );
}
