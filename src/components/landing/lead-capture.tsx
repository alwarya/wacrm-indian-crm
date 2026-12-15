"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowRight, Loader2 } from "lucide-react";

import { parseIndianMobile } from "@/lib/leads/indian-mobile";

/**
 * The big "enter your WhatsApp number" box at the top of the home page.
 * Saves the number as a lead (/api/leads), then opens signup with it
 * filled in. The notice under the button is the consent: tapping the
 * button is the affirmative act, and the same text is stored with the lead.
 */
export function LeadCapture({ className = "" }: { className?: string }) {
  const t = useTranslations("Landing.lead");
  const router = useRouter();
  const id = useId();
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const national = parseIndianMobile(phone);
    if (!national) {
      setError(t("errorInvalid"));
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: national, consent: true, website }),
      });
      if (res.status === 429 || res.status === 400) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        setError(data?.error ?? t("errorGeneric"));
        setBusy(false);
        return;
      }
    } catch {
      // Network trouble: still let them sign up.
    }
    router.push(`/signup?phone=${national}`);
  }

  return (
    <form
      onSubmit={submit}
      noValidate
      className={`rounded-2xl border border-border bg-card p-4 text-left shadow-[0_1px_3px_rgba(3,62,46,0.06),0_8px_28px_rgba(3,62,46,0.08)] sm:p-5 ${className}`}
    >
      <label htmlFor={`${id}-phone`} className="block text-[15px] font-bold text-foreground">
        {t("label")}
      </label>
      <div className="mt-2 flex flex-col gap-2.5 sm:flex-row">
        <div
          className={`flex h-14 min-w-0 flex-1 items-center rounded-xl border-2 bg-background transition-colors focus-within:border-primary ${
            error ? "border-destructive" : "border-border"
          }`}
        >
          <span className="select-none border-r border-border px-3.5 text-lg font-semibold text-muted-foreground" aria-hidden>
            +91
          </span>
          <input
            id={`${id}-phone`}
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            maxLength={16}
            placeholder={t("placeholder")}
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (error) setError(null);
            }}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${id}-error` : `${id}-consent`}
            className="h-full min-w-0 flex-1 bg-transparent px-3 text-lg font-semibold tracking-wide text-foreground outline-none placeholder:font-normal placeholder:tracking-normal placeholder:text-muted-foreground/70"
          />
        </div>
        <button
          type="submit"
          disabled={busy}
          className="inline-flex h-14 shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-[16px] font-bold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-70"
        >
          {busy ? <Loader2 className="size-5 animate-spin" aria-hidden /> : null}
          {t("submit")}
          {busy ? null : <ArrowRight className="size-5" aria-hidden />}
        </button>
      </div>
      {/* Honeypot for bots: hidden from people and screen readers. */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
        aria-hidden
      />
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm font-semibold text-destructive">
          {error}
        </p>
      ) : null}
      <p id={`${id}-consent`} className="mt-2.5 text-[12.5px] leading-relaxed text-muted-foreground">
        {t("consent")}{" "}
        <Link href="/privacy" className="font-semibold text-primary underline-offset-2 hover:underline">
          {t("privacy")}
        </Link>
      </p>
    </form>
  );
}
