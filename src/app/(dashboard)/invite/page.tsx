"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, Copy, Gift, IndianRupee, Share2, TrendingUp, UserPlus, Wallet } from "lucide-react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { useFormatter } from "next-intl";

import { useAuth } from "@/hooks/use-auth";
import type { ReferralSummary } from "@/app/api/referrals/route";
import { PLANS } from "@/lib/billing/plans";
import { REFERRAL_CASHBACK_PERCENT, creditsToInr, referralCashbackCredits, withRunningBalance } from "@/lib/referrals/reward";

const PRO_MONTHLY_INR = PLANS.find((p) => p.id === "pro")?.monthlyInr ?? 0;
import { cn } from "@/lib/utils";

const HEAD = "grid grid-cols-4 gap-3 bg-[#0b5d4f] px-5 py-3 text-[13px] font-semibold text-white";
const ROW = "grid grid-cols-4 items-center gap-3 border-b border-border px-5 py-3.5 text-sm last:border-0";
const EMPTY = "px-5 py-8 text-center text-[15px] text-muted-foreground";
const CARD = "rounded-2xl border border-border bg-card shadow-[0_1px_3px_rgba(3,62,46,0.06),0_4px_16px_rgba(3,62,46,0.05)]";

/** Stable, human-friendly code derived from the account: WA-ABC-1A2B3C. */
function referralCode(accountId: string | undefined, name: string | undefined): string {
  const letters = (name ?? "").replace(/[^a-zA-Z]/g, "").toUpperCase().padEnd(3, "X").slice(0, 3);
  const tail = (accountId ?? "").replace(/[^a-zA-Z0-9]/g, "").toUpperCase().padEnd(6, "0").slice(0, 6);
  return `WA-${letters}-${tail}`;
}

export default function InvitePage() {
  const t = useTranslations("Invite");
  const { account } = useAuth();
  const [copied, setCopied] = useState<"code" | "link" | null>(null);
  const [tab, setTab] = useState<"referrals" | "rewards" | "activity">("referrals");

  const format = useFormatter();
  const [server, setServer] = useState<ReferralSummary | null>(null);
  useEffect(() => {
    let cancelled = false;
    fetch("/api/referrals")
      .then((r) => (r.ok ? r.json() : null))
      .then((body) => {
        if (!cancelled && body) setServer(body);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);
  const fallbackCode = useMemo(() => referralCode(account?.id, account?.name), [account?.id, account?.name]);
  const code = server?.code ?? fallbackCode;
  const referrals = server?.referrals ?? [];
  const link = typeof window === "undefined" ? "" : `${window.location.origin}/signup?ref=${code}`;
  const inr = (n: number) => format.number(n, { style: "currency", currency: "INR", maximumFractionDigits: 0 });
  const percent = format.number(REFERRAL_CASHBACK_PERCENT);
  const proPrice = inr(PRO_MONTHLY_INR);
  const exampleInr = inr(creditsToInr(referralCashbackCredits(PRO_MONTHLY_INR)));
  const paidCount = referrals.filter((r) => r.credits > 0).length;
  const paidShare = referrals.length > 0 ? Math.round((paidCount / referrals.length) * 100) : 0;
  const balance = server?.balance ?? 0;
  const transactions = server?.transactions ?? [];
  const rewards = transactions.filter((tx) => tx.kind === "referral_reward");
  const activity = withRunningBalance(transactions, balance);
  const earnedInr = inr(creditsToInr(server?.earned ?? 0));
  const date = (iso: string) => format.dateTime(new Date(iso), { dateStyle: "medium" });
  const signed = (n: number) => `${n > 0 ? "+" : "−"}${format.number(Math.abs(n))}`;
  const describe = (tx: (typeof transactions)[number]) =>
    tx.kind === "adjustment"
      ? tx.note || t("adjustment")
      : tx.referredName
        ? t("rewardFrom", { name: tx.referredName })
        : t("rewardGeneric");

  async function copy(kind: "code" | "link") {
    try {
      await navigator.clipboard.writeText(kind === "code" ? code : link);
      setCopied(kind);
      toast.success(t("copied"));
      window.setTimeout(() => setCopied(null), 1800);
    } catch {
      toast.error(t("copyFailed"));
    }
  }

  const share = () => {
    const text = encodeURIComponent(t("shareText", { link }));
    window.open(`https://wa.me/?text=${text}`, "_blank", "noopener,noreferrer");
  };

  const stats = [
    { icon: UserPlus, label: t("statReferred"), tone: "text-primary", chip: "bg-[#eaf4f1] dark:bg-primary-soft", value: String(referrals.length) },
    { icon: IndianRupee, label: t("statPaid"), tone: "text-[#00994f]", chip: "bg-[#e3f6ec] dark:bg-emerald-500/15", value: String(paidCount) },
    { icon: TrendingUp, label: t("statConversion"), tone: "text-[#6366f1]", chip: "bg-[#eceefe] dark:bg-indigo-500/15", value: `${paidShare}%` },
    { icon: Wallet, label: t("statEarned"), tone: "text-[#f5a623]", chip: "bg-[#fef3dc] dark:bg-amber-500/15", value: earnedInr },
  ];
  const tabs = ["referrals", "rewards", "activity"] as const;

  return (
    <div className="mx-auto w-full max-w-[1400px] space-y-5">
      <h1 className="flex items-center gap-3 text-[28px] font-semibold tracking-tight text-primary">
        <Gift className="size-7 text-primary" strokeWidth={1.5} aria-hidden />
        {t("title")}
      </h1>

      <div className="grid gap-5 lg:grid-cols-2">
        <section className={cn(CARD, "overflow-hidden")}>
          <header className="bg-[#023d39] px-5 py-4 text-white">
            <h2 className="text-lg font-bold">{t("codeTitle")}</h2>
            <p className="text-[13px] text-white/80">{t("codeDesc", { percent, example: exampleInr })}</p>
          </header>
          <div className="space-y-4 p-5">
            <div className="flex items-center justify-between gap-3 rounded-lg border-2 border-dashed border-primary/50 bg-[#eaf4f1] dark:bg-primary-soft px-4 py-3">
              <span className="flex-1 text-center text-[22px] font-bold tracking-wide text-primary tabular-nums">{code}</span>
              <button
                type="button"
                onClick={() => copy("code")}
                aria-label={t("copyCode")}
                className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-primary text-white transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {copied === "code" ? <Check className="size-4" /> : <Copy className="size-4" />}
              </button>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => copy("link")}
                className="inline-flex h-12 flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg border border-primary bg-card px-4 text-[15px] font-semibold text-primary transition-colors hover:bg-primary-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Copy className="size-4" /> {t("copyLink")}
              </button>
              <button
                type="button"
                onClick={share}
                className="inline-flex h-12 flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg bg-primary px-4 text-[15px] font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Share2 className="size-4" /> {t("shareWhatsApp")}
              </button>
            </div>
          </div>
        </section>

        <section className={cn(CARD, "overflow-hidden")}>
          <header className="flex items-center gap-2 bg-[#eaf4f1] dark:bg-primary-soft px-5 py-4 text-primary">
            <Wallet className="size-5" strokeWidth={1.5} aria-hidden />
            <h2 className="text-[17px] font-bold">{t("walletTitle")}</h2>
          </header>
          <div className="space-y-3 p-5">
            <p className="text-[13px] text-muted-foreground">{t("walletLabel")}</p>
            <p className="text-[32px] font-bold leading-10 text-primary tabular-nums">
              {t("credits", { credits: format.number(balance) })}
            </p>
            <p className="text-[15px] font-semibold text-muted-foreground tabular-nums">{t("worth", { amount: inr(creditsToInr(balance)) })}</p>
            <div>
              <div className="h-2 overflow-hidden rounded-full bg-[#e4ecec] dark:bg-muted" role="progressbar" aria-valuenow={paidShare} aria-valuemin={0} aria-valuemax={100} aria-label={t("walletProgress")}>
                <div className="h-full rounded-full bg-primary" style={{ width: `${paidShare}%` }} />
              </div>
              <p className="mt-1.5 text-[13px] text-muted-foreground">{t("walletProgress")}</p>
            </div>
            <p className="rounded-lg bg-muted px-3 py-2 text-[13px] text-muted-foreground">{t("walletNote")}</p>
          </div>
        </section>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className={cn(CARD, "flex flex-col items-center p-5 text-center")}>
            <span className={cn("flex size-12 items-center justify-center rounded-full", s.chip)}>
              <s.icon className={cn("size-6", s.tone)} strokeWidth={1.5} aria-hidden />
            </span>
            <p className={cn("mt-2 text-[28px] font-bold leading-9 tabular-nums", s.tone)}>
              {s.value}
            </p>
            <p className="text-[13px] text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>

      <div role="tablist" className="inline-flex rounded-full bg-[#e4ecec] dark:bg-muted p-1">
        {tabs.map((k) => (
          <button
            key={k}
            type="button"
            role="tab"
            aria-selected={tab === k}
            onClick={() => setTab(k)}
            className={cn(
              "h-10 cursor-pointer rounded-full px-5 text-[15px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              tab === k ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {t(`tab.${k}`)}
          </button>
        ))}
      </div>

      <div className={cn(CARD, "overflow-hidden")} role="tabpanel">
        {tab === "referrals" ? (
          <>
            <div className={HEAD}>
              <span>{t("colName")}</span>
              <span>{t("colJoined")}</span>
              <span>{t("colStatus")}</span>
              <span className="text-right">{t("colEarned")}</span>
            </div>
            {referrals.length === 0 ? (
              <p className={EMPTY}>{t("empty")}</p>
            ) : (
              <ul>
                {referrals.map((r) => (
                  <li key={r.id} className={ROW}>
                    <span className="truncate font-medium text-foreground">{r.name}</span>
                    <span className="text-muted-foreground">{date(r.joinedAt)}</span>
                    <span>
                      <span
                        className={cn(
                          "rounded-full px-2.5 py-0.5 text-xs font-semibold",
                          r.credits > 0 ? "bg-primary-soft text-primary" : "bg-[#fef3dc] dark:bg-amber-500/15 text-[#7a4a00] dark:text-amber-200",
                        )}
                      >
                        {r.credits > 0 ? t("credited") : t("awaitingPayment")}
                      </span>
                    </span>
                    <span className="text-right tabular-nums text-foreground">
                      {r.credits > 0 ? (
                        <>
                          {t("credits", { credits: format.number(r.credits) })}
                          <span className="block text-xs text-muted-foreground">{t("worth", { amount: inr(creditsToInr(r.credits)) })}</span>
                        </>
                      ) : (
                        "—"
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </>
        ) : tab === "rewards" ? (
          <>
            <div className={HEAD}>
              <span className="col-span-2">{t("colDetails")}</span>
              <span>{t("colDate")}</span>
              <span className="text-right">{t("colCredits")}</span>
            </div>
            {rewards.length === 0 ? (
              <p className={EMPTY}>{t("emptyRewards", { percent })}</p>
            ) : (
              <ul>
                {rewards.map((tx) => (
                  <li key={tx.id} className={ROW}>
                    <span className="col-span-2 truncate font-medium text-foreground">{describe(tx)}</span>
                    <span className="text-muted-foreground">{date(tx.createdAt)}</span>
                    <span className="text-right tabular-nums text-foreground">
                      {t("credits", { credits: format.number(tx.amount) })}
                      <span className="block text-xs text-muted-foreground">{t("worth", { amount: inr(creditsToInr(tx.amount)) })}</span>
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </>
        ) : (
          <>
            <div className={HEAD}>
              <span>{t("colDate")}</span>
              <span>{t("colDetails")}</span>
              <span className="text-right">{t("colCredits")}</span>
              <span className="text-right">{t("colBalance")}</span>
            </div>
            {activity.length === 0 ? (
              <p className={EMPTY}>{t("emptyActivity")}</p>
            ) : (
              <ul>
                {activity.map((tx) => (
                  <li key={tx.id} className={ROW}>
                    <span className="text-muted-foreground">{date(tx.createdAt)}</span>
                    <span className="truncate font-medium text-foreground">{describe(tx)}</span>
                    <span className={cn("text-right font-semibold tabular-nums", tx.amount > 0 ? "text-[#00994f]" : "text-destructive")}>
                      {signed(tx.amount)}
                    </span>
                    <span className="text-right tabular-nums text-foreground">{format.number(tx.balanceAfter)}</span>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>

      <section className={cn(CARD, "p-6")}>
        <h2 className="text-lg font-bold text-foreground">{t("howTitle")}</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-[15px] text-muted-foreground marker:font-semibold marker:text-primary">
          <li>{t("how1")}</li>
          <li>{t("how2", { percent, price: proPrice, example: exampleInr })}</li>
          <li>{t("how3", { price: format.number(creditsToInr(1), { style: "currency", currency: "INR", minimumFractionDigits: 2 }) })}</li>
        </ol>
      </section>
    </div>
  );
}
