"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, Copy, Gift, IndianRupee, Share2, TrendingUp, UserPlus, Wallet } from "lucide-react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { useFormatter } from "next-intl";

import { useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";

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
  const [server, setServer] = useState<{ code: string | null; referrals: Array<{ id: string; name: string; joinedAt: string }> } | null>(null);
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
    { icon: UserPlus, label: t("statReferred"), tone: "text-primary", value: String(referrals.length) },
    { icon: IndianRupee, label: t("statPaid"), tone: "text-[#00994f]", value: "0" },
    { icon: TrendingUp, label: t("statConversion"), tone: "text-[#6d5ef0]", value: "0%" },
    { icon: Wallet, label: t("statEarned"), tone: "text-[#e8a020]", value: "₹0" },
  ];
  const tabs = ["referrals", "rewards", "activity"] as const;

  return (
    <div className="mx-auto w-full max-w-5xl space-y-5">
      <h1 className="flex items-center gap-3 text-2xl font-bold tracking-tight text-foreground">
        <Gift className="size-7 text-primary" strokeWidth={1.5} aria-hidden />
        {t("title")}
      </h1>

      <div className="grid gap-5 lg:grid-cols-2">
        <section className={cn(CARD, "overflow-hidden")}>
          <header className="bg-[#023d39] px-5 py-4 text-white">
            <h2 className="text-lg font-bold">{t("codeTitle")}</h2>
            <p className="text-[13px] text-white/80">{t("codeDesc")}</p>
          </header>
          <div className="space-y-4 p-5">
            <div className="flex items-center justify-between gap-3 rounded-[10px] border-2 border-dashed border-[#c9dad3] bg-[#f9faf9] px-4 py-3">
              <span className="flex-1 text-center text-[22px] font-bold tracking-wide text-primary tabular-nums">{code}</span>
              <button
                type="button"
                onClick={() => copy("code")}
                aria-label={t("copyCode")}
                className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-[#8aa99d] text-white transition-colors hover:bg-[#7a9a8e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {copied === "code" ? <Check className="size-4" /> : <Copy className="size-4" />}
              </button>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => copy("link")}
                className="inline-flex h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-[10px] border border-primary bg-card px-4 text-[15px] font-semibold text-primary transition-colors hover:bg-primary-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Copy className="size-4" /> {t("copyLink")}
              </button>
              <button
                type="button"
                onClick={share}
                className="inline-flex h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-primary px-4 text-[15px] font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Share2 className="size-4" /> {t("shareWhatsApp")}
              </button>
            </div>
          </div>
        </section>

        <section className={cn(CARD, "overflow-hidden")}>
          <header className="flex items-center gap-2 bg-[#e6f2ed] px-5 py-4 text-primary">
            <Wallet className="size-5" strokeWidth={1.5} aria-hidden />
            <h2 className="text-[17px] font-bold">{t("walletTitle")}</h2>
          </header>
          <div className="space-y-3 p-5">
            <p className="text-[13px] text-muted-foreground">{t("walletLabel")}</p>
            <p className="text-[32px] font-bold leading-10 text-primary tabular-nums">₹0</p>
            <p className="rounded-[10px] bg-muted px-3 py-2 text-[13px] text-muted-foreground">{t("walletNote")}</p>
            <button
              type="button"
              disabled
              className="h-11 w-full cursor-not-allowed rounded-[10px] bg-[#e9ecec] text-[15px] font-semibold text-[#9aa5a0]"
            >
              {t("claim")}
            </button>
          </div>
        </section>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className={cn(CARD, "flex flex-col items-center p-5 text-center")}>
            <s.icon className={cn("size-6", s.tone)} strokeWidth={1.5} aria-hidden />
            <p className={cn("mt-2 text-[28px] font-bold leading-9 tabular-nums", s.tone)}>
              {s.value}
            </p>
            <p className="text-[13px] text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>

      <div role="tablist" className="inline-flex rounded-full border border-border bg-card p-1">
        {tabs.map((k) => (
          <button
            key={k}
            type="button"
            role="tab"
            aria-selected={tab === k}
            onClick={() => setTab(k)}
            className={cn(
              "h-9 cursor-pointer rounded-full px-5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              tab === k ? "bg-[#023d39] text-white" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {t(`tab.${k}`)}
          </button>
        ))}
      </div>

      <div className={cn(CARD, "overflow-hidden")}>
        <div className="grid grid-cols-4 bg-[#0b6b5a] px-5 py-3 text-[13px] font-semibold text-white">
          <span>{t("colName")}</span>
          <span>{t("colJoined")}</span>
          <span>{t("colStatus")}</span>
          <span className="text-right">{t("colEarned")}</span>
        </div>
        {referrals.length === 0 ? (
          <p className="px-5 py-8 text-center text-[15px] text-muted-foreground">{t("empty")}</p>
        ) : (
          <ul>
            {referrals.map((r) => (
              <li key={r.id} className="grid grid-cols-4 items-center border-b border-border px-5 py-3.5 text-sm last:border-0">
                <span className="truncate font-medium text-foreground">{r.name}</span>
                <span className="text-muted-foreground">{format.dateTime(new Date(r.joinedAt), { dateStyle: "medium" })}</span>
                <span>
                  <span className="rounded-full bg-primary-soft px-2.5 py-0.5 text-xs font-semibold text-primary">{t("signedUp")}</span>
                </span>
                <span className="text-right tabular-nums text-muted-foreground">₹0</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <section className={cn(CARD, "p-6")}>
        <h2 className="text-lg font-bold text-foreground">{t("howTitle")}</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-[15px] text-muted-foreground marker:font-semibold marker:text-primary">
          <li>{t("how1")}</li>
          <li>{t("how2")}</li>
          <li>{t("how3")}</li>
        </ol>
      </section>
    </div>
  );
}
