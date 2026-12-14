import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Bot, CheckCheck, FileText, IndianRupee, Megaphone, MessageCircle, Users, Workflow } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { DemoMyBusinessCard } from "@/components/demo/demo-my-business-card";
import { BusinessFooter } from "@/components/legal/business-footer";
import { DEMO_COOKIE_NAME, isDemoEnvForced, isSupabaseConfigured } from "@/lib/demo/mode";
import { BUSINESS } from "@/lib/legal/business";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: { absolute: `${BUSINESS.brandName} — WhatsApp CRM for Indian businesses` },
};

const FEATURES = [
  { key: "inbox", icon: MessageCircle },
  { key: "contacts", icon: Users },
  { key: "broadcasts", icon: Megaphone },
  { key: "ai", icon: Bot },
  { key: "invoices", icon: FileText },
  { key: "automations", icon: Workflow },
] as const;

const CTA =
  "inline-flex h-11 items-center justify-center rounded-lg px-5 text-[15px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

/**
 * Public home page. Signed-in users (and Demo Mode) go straight to the
 * dashboard; everyone else — customers, Meta, payment-gateway reviewers
 * — sees what FolloUp is and who runs it.
 */
export default async function HomePage() {
  const demo = (await cookies()).get(DEMO_COOKIE_NAME)?.value === "1";
  if (isDemoEnvForced() || !isSupabaseConfigured() || demo) redirect("/dashboard");
  const {
    data: { user },
  } = await (await createClient()).auth.getUser();
  if (user) redirect("/dashboard");

  const t = await getTranslations("Landing");
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link href="/" className="text-xl font-bold tracking-tight text-primary">
            {BUSINESS.brandName}
          </Link>
          <nav className="flex items-center gap-2 sm:gap-4">
            <Link href="/pricing" className="text-[15px] font-semibold text-muted-foreground hover:text-primary">
              {t("nav.pricing")}
            </Link>
            <Link href="/login" className={`${CTA} border border-primary bg-card text-primary hover:bg-primary-soft`}>
              {t("nav.login")}
            </Link>
          </nav>
        </div>
      </header>

      <main>
        <section className="mx-auto grid max-w-5xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:py-20">
          <div className="text-center lg:text-left">
            <h1 className="text-[32px] font-bold leading-tight tracking-tight text-foreground sm:text-[44px]">
              {t("hero.title")}
            </h1>
            <p className="mt-4 text-[17px] leading-relaxed text-muted-foreground">{t("hero.subtitle")}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
              <Link href="/signup" className={`${CTA} bg-primary text-primary-foreground hover:bg-primary-hover`}>
                {t("hero.cta")}
              </Link>
              <a href="#demo" className={`${CTA} border border-primary bg-card text-primary hover:bg-primary-soft`}>
                {t("hero.demoCta")}
              </a>
            </div>
            <p className="mt-3 text-[13px] text-muted-foreground">{t("hero.note")}</p>
            <p className="mt-6 flex flex-wrap items-center justify-center gap-2 text-sm text-muted-foreground lg:justify-start">
              <span>{t("hero.languages")}</span>
              {["English", "हिंदी", "मराठी"].map((lang) => (
                <span key={lang} lang={lang === "English" ? "en" : lang === "हिंदी" ? "hi" : "mr"} className="rounded-full border border-border bg-card px-3 py-1 font-semibold text-foreground">
                  {lang}
                </span>
              ))}
            </p>
          </div>
          <ChatPreview />
        </section>

        <section id="demo" className="scroll-mt-6 bg-primary-soft py-14">
          <div className="mx-auto flex max-w-5xl flex-col items-center px-4 text-center sm:px-6">
            <h2 className="text-2xl font-bold text-foreground">{t("demo.title")}</h2>
            <p className="mt-2 max-w-xl text-[15px] text-muted-foreground">{t("demo.subtitle")}</p>
            <DemoMyBusinessCard className="mt-6 w-full max-w-md text-left" />
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
          <h2 className="text-center text-2xl font-bold text-foreground">{t("features.title")}</h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(({ key, icon: Icon }) => (
              <li key={key} className="rounded-2xl border border-border bg-card p-6 shadow-[0_1px_3px_rgba(3,62,46,0.06),0_4px_16px_rgba(3,62,46,0.05)]">
                <span className="flex size-12 items-center justify-center rounded-xl bg-primary-soft">
                  <Icon className="size-6 text-primary" strokeWidth={1.5} aria-hidden />
                </span>
                <h3 className="mt-4 text-base font-bold text-foreground">{t(`features.${key}.title`)}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{t(`features.${key}.desc`)}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-card py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <h2 className="text-center text-2xl font-bold text-foreground">{t("steps.title")}</h2>
            <ol className="mt-8 grid gap-5 sm:grid-cols-3">
              {(["one", "two", "three"] as const).map((k, i) => (
                <li key={k} className="rounded-2xl border border-border p-6">
                  <span className="flex size-10 items-center justify-center rounded-full bg-[#023d39] text-base font-bold text-white">{i + 1}</span>
                  <h3 className="mt-4 text-base font-bold text-foreground">{t(`steps.${k}.title`)}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{t(`steps.${k}.desc`)}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-16 text-center sm:px-6">
          <h2 className="text-2xl font-bold text-foreground">{t("cta.title")}</h2>
          <p className="mt-2 text-[15px] text-muted-foreground">{t("cta.subtitle")}</p>
          <Link href="/signup" className={`${CTA} mt-6 bg-primary text-primary-foreground hover:bg-primary-hover`}>
            {t("hero.cta")}
          </Link>
        </section>
      </main>

      <BusinessFooter />
    </div>
  );
}

/**
 * Static WhatsApp-style chat showing the everyday job FolloUp does: a
 * Hinglish order, a UPI advance link and a paid receipt. Decorative only.
 */
function ChatPreview() {
  return (
    <div aria-hidden className="mx-auto w-full max-w-[340px] rounded-[2rem] border border-border bg-card p-2 shadow-[0_8px_40px_rgba(3,62,46,0.14)]">
      <div className="overflow-hidden rounded-[1.6rem] bg-[#efeae2]">
        <div className="flex items-center gap-3 bg-[#023d39] px-4 py-3 text-white">
          <span className="flex size-9 items-center justify-center rounded-full bg-white/15 text-sm font-bold">P</span>
          <div className="leading-tight">
            <p className="text-sm font-semibold">Priya Deshmukh</p>
            <p className="text-xs text-white/70">Cake order · Follow-up today</p>
          </div>
        </div>
        <div className="space-y-2 px-3 py-4 text-[13.5px] leading-snug text-[#111b21]">
          <p className="max-w-[80%] rounded-lg rounded-tl-none bg-white px-3 py-2 shadow-sm">
            2 kg chocolate cake Saturday 5 baje tak mil jayega?
          </p>
          <p className="ml-auto max-w-[80%] rounded-lg rounded-tr-none bg-[#d9fdd3] px-3 py-2 shadow-sm">
            Haan ji! ₹1,400 total. ₹500 advance ka UPI link bhej rahe hain 👇
          </p>
          <div className="ml-auto max-w-[80%] rounded-lg rounded-tr-none bg-[#d9fdd3] p-1.5 shadow-sm">
            <div className="flex items-center gap-2 rounded-md bg-white px-3 py-2">
              <span className="flex size-8 items-center justify-center rounded-full bg-[#e6f2ed] text-[#0b5c4a]">
                <IndianRupee className="size-4" />
              </span>
              <div className="leading-tight">
                <p className="text-[13px] font-semibold">Pay ₹500 advance</p>
                <p className="text-[11px] text-[#667781]">UPI · Priya&apos;s Cakes</p>
              </div>
            </div>
          </div>
          <p className="max-w-[80%] rounded-lg rounded-tl-none bg-white px-3 py-2 shadow-sm">Paid ✅ Thank you!</p>
          <p className="mx-auto flex w-fit items-center gap-1.5 rounded-full bg-white/80 px-3 py-1 text-[11.5px] font-semibold text-[#0b5c4a]">
            <CheckCheck className="size-3.5" />
            ₹500 received · tagged Cake-Order
          </p>
        </div>
      </div>
    </div>
  );
}
