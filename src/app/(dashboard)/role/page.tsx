"use client";

import { useState } from "react";
import { Check, Copy, Eye, EyeOff, UserPlus } from "lucide-react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MembersTab } from "@/components/settings/members-tab";
import { cn } from "@/lib/utils";

type InviteRole = "admin" | "agent" | "viewer";
const ROLES: ReadonlyArray<InviteRole> = ["agent", "admin", "viewer"];
const STEPS = ["step1", "step2", "step3"] as const;
const CARD = "rounded-2xl bg-card p-8 shadow-[0_1px_3px_rgba(2,61,57,0.06),0_8px_24px_rgba(2,61,57,0.05)]";

export default function RolePage() {
  const t = useTranslations("Role");
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<InviteRole>("agent");
  const [url, setUrl] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const [refresh, setRefresh] = useState(0);

  const canNext = name.trim().length > 0;

  async function create() {
    setBusy(true);
    try {
      const label = [name.trim(), email.trim()].filter(Boolean).join(" · ").slice(0, 80);
      const res = await fetch("/api/account/invitations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role, expiresInDays: 7, label }),
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { error?: string };
        toast.error(body.error || t("createFailed"));
        return;
      }
      const data = (await res.json()) as { url: string };
      setUrl(data.url);
      setStep(2);
      setRefresh((n) => n + 1);
    } finally {
      setBusy(false);
    }
  }

  async function copy() {
    if (!url) return;
    try {
      await navigator.clipboard.writeText(url);
      toast.success(t("copied"));
    } catch {
      toast.error(t("copyFailed"));
    }
  }

  function again() {
    setStep(0);
    setName("");
    setEmail("");
    setRole("agent");
    setUrl(null);
  }

  return (
    <div className="mx-auto w-full max-w-[1400px] space-y-8">
      <h1 className="flex items-center gap-3 text-[28px] font-semibold tracking-tight text-primary">
        <UserPlus className="size-7" strokeWidth={1.5} aria-hidden />
        {t("title")}
      </h1>

      <ol className="flex items-center justify-center gap-2 sm:gap-4" aria-label={t("stepsLabel")}>
        {STEPS.map((k, i) => (
          <li key={k} className="flex items-center gap-2 sm:gap-4">
            <span
              className={cn(
                "flex size-9 items-center justify-center rounded-full text-sm font-bold",
                i <= step ? "bg-primary text-primary-foreground" : "bg-[#e4ecec] dark:bg-muted text-muted-foreground",
              )}
              aria-current={i === step ? "step" : undefined}
            >
              {i < step ? <Check className="size-5" aria-hidden /> : i + 1}
            </span>
            <span className={cn("text-[15px] font-semibold", i <= step ? "text-foreground" : "text-muted-foreground")}>
              {t(`${k}.title`)}
            </span>
            {i < STEPS.length - 1 ? <span className="h-px w-6 bg-border sm:w-16" aria-hidden /> : null}
          </li>
        ))}
      </ol>

      <section className={CARD}>
        {step === 0 ? (
          <div className="space-y-5">
            <div>
              <h2 className="text-lg font-semibold text-foreground">{t("step1.heading")}</h2>
              <p className="mt-1 text-[15px] text-muted-foreground">{t("step1.hint")}</p>
            </div>
            <label className="block space-y-2 text-sm font-medium text-foreground">
              <span>
                {t("name")} <span className="text-destructive">*</span>
              </span>
              <Input value={name} onChange={(e) => setName(e.target.value)} maxLength={60} placeholder={t("namePlaceholder")} />
            </label>
            <label className="block space-y-2 text-sm font-medium text-foreground">
              <span>{t("email")}</span>
              <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={80} placeholder="name@example.com" />
            </label>
            <label className="block space-y-2 text-sm font-medium text-foreground">
              <span>{t("password")}</span>
              <div className="relative">
                <Input
                  type={showPw ? "text" : "password"}
                  value={showPw ? t("passwordSelf") : "••••••••"}
                  readOnly
                  disabled
                  aria-describedby="role-pw-note"
                  className="pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPw((v) => !v)}
                  aria-label={showPw ? t("hidePassword") : t("showPassword")}
                  className="absolute right-2 top-1/2 flex size-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {showPw ? <EyeOff className="size-5" aria-hidden /> : <Eye className="size-5" aria-hidden />}
                </button>
              </div>
            </label>
            <p id="role-pw-note" className="rounded-lg border border-dashed border-primary/40 bg-[#eaf4f1] dark:bg-primary-soft px-4 py-3 text-sm text-muted-foreground">
              {t("passwordNote")}
            </p>
            <div className="flex justify-end">
              <Button size="lg" disabled={!canNext} onClick={() => setStep(1)}>
                {t("next")}
              </Button>
            </div>
          </div>
        ) : null}

        {step === 1 ? (
          <div className="space-y-5">
            <div>
              <h2 className="text-lg font-semibold text-foreground">{t("step2.heading")}</h2>
              <p className="mt-1 text-[15px] text-muted-foreground">{t("step2.hint")}</p>
            </div>
            <div role="radiogroup" aria-label={t("step2.heading")} className="grid gap-3 sm:grid-cols-3">
              {ROLES.map((r) => (
                <button
                  key={r}
                  type="button"
                  role="radio"
                  aria-checked={role === r}
                  onClick={() => setRole(r)}
                  className={cn(
                    "cursor-pointer rounded-xl border-2 p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    role === r ? "border-primary bg-[#eaf4f1] dark:bg-primary-soft" : "border-border hover:border-primary/40",
                  )}
                >
                  <span className="block text-base font-semibold text-foreground">{t(`roles.${r}.name`)}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{t(`roles.${r}.desc`)}</span>
                </button>
              ))}
            </div>
            <div className="flex justify-between">
              <Button variant="outline" size="lg" onClick={() => setStep(0)}>
                {t("back")}
              </Button>
              <Button size="lg" disabled={busy} onClick={create}>
                {busy ? t("creating") : t("createInvite")}
              </Button>
            </div>
          </div>
        ) : null}

        {step === 2 && url ? (
          <div className="space-y-5 text-center">
            <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Check className="size-7" aria-hidden />
            </span>
            <div>
              <h2 className="text-2xl font-bold text-foreground">{t("step3.heading")}</h2>
              <p className="mt-1 text-[15px] text-muted-foreground">{t("step3.hint", { name: name.trim() })}</p>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-dashed border-primary/40 bg-[#eaf4f1] dark:bg-primary-soft p-3">
              <code className="min-w-0 flex-1 truncate text-left text-sm text-foreground">{url}</code>
              <Button variant="outline" onClick={copy}>
                <Copy className="size-4" aria-hidden /> {t("copy")}
              </Button>
            </div>
            <Button size="lg" onClick={again}>
              {t("addAnother")}
            </Button>
          </div>
        ) : null}
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-foreground">{t("team")}</h2>
        <MembersTab key={refresh} />
      </section>
    </div>
  );
}
