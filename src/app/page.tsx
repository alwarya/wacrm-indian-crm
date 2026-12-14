import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Bot, FileText, Megaphone, MessageCircle, Users, Workflow } from "lucide-react";
import { getTranslations } from "next-intl/server";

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
            <Link href="/pricing" className="hidden text-[15px] font-semibold text-muted-foreground hover:text-primary sm:inline">
              {t("nav.pricing")}
            </Link>
            <Link href="/login" className={`${CTA} border border-primary bg-card text-primary hover:bg-primary-soft`}>
              {t("nav.login")}
            </Link>
          </nav>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-5xl px-4 py-16 text-center sm:px-6">
          <h1 className="mx-auto max-w-3xl text-[32px] font-bold leading-tight tracking-tight text-foreground sm:text-[40px]">
            {t("hero.title")}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-[17px] leading-relaxed text-muted-foreground">{t("hero.subtitle")}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/signup" className={`${CTA} bg-primary text-primary-foreground hover:bg-primary-hover`}>
              {t("hero.cta")}
            </Link>
            <Link href="/pricing" className={`${CTA} border border-primary bg-card text-primary hover:bg-primary-soft`}>
              {t("hero.pricing")}
            </Link>
          </div>
          <p className="mt-3 text-[13px] text-muted-foreground">{t("hero.note")}</p>
        </section>

        <section className="mx-auto max-w-5xl px-4 pb-16 sm:px-6">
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
