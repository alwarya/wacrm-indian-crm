import { GoogleTagManager } from "@/components/analytics/google-tag-manager";
import { MicrosoftClarity } from "@/components/analytics/microsoft-clarity";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  ArrowRight,
  BadgeCheck,
  Bot,
  CheckCircle2,
  ChevronDown,
  FileText,
  GraduationCap,
  History,
  LockKeyhole,
  Megaphone,
  MessageCircle,
  MessagesSquare,
  RefreshCcw,
  ShieldCheck,
  Smartphone,
  Stethoscope,
  Store,
  Timer,
  UserCheck,
  BellRing,
  Workflow,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { getFormatter, getLocale, getTranslations } from "next-intl/server";

import { DemoMyBusinessCard } from "@/components/demo/demo-my-business-card";
import { LandingNav } from "@/components/landing/landing-nav";
import { LeadCapture } from "@/components/landing/lead-capture";
import { LiveChatDemo } from "@/components/landing/live-chat-demo";
import { StickyWhatsAppCta } from "@/components/landing/sticky-whatsapp-cta";
import { PlanPicker } from "@/components/pricing/plan-picker";
import { BusinessFooter } from "@/components/legal/business-footer";
import { DEMO_COOKIE_NAME, isDemoEnvForced, isSupabaseConfigured } from "@/lib/demo/mode";
import { PLANS, TRIAL_DAYS } from "@/lib/billing/plans";
import { BUSINESS } from "@/lib/legal/business";
import { pageMetadata } from "@/lib/seo/page-metadata";
import {
  jsonLd,
  postalAddress,
  PRICE_HIGH_INR,
  PRICE_LOW_INR,
  schemaPhone,
  SITE_URL,
  whatsappUrl,
} from "@/lib/seo/site";
import { createClient } from "@/lib/supabase/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Seo.home");
  return pageMetadata({ title: t("title"), description: t("description"), path: "/" });
}

const FAQ_KEYS = ["what", "official", "free", "languages", "nagpur", "payments"] as const;

const HERO_CHIPS = [
  { key: "official", icon: BadgeCheck },
  { key: "number", icon: Smartphone },
  { key: "renew", icon: RefreshCcw },
] as const;

const STEPS = ["one", "two", "three"] as const;

const AUDIENCES: ReadonlyArray<{ key: string; icon: LucideIcon }> = [
  { key: "shops", icon: Store },
  { key: "clinics", icon: Stethoscope },
  { key: "coaching", icon: GraduationCap },
  { key: "services", icon: Wrench },
];

const FEATURES: ReadonlyArray<{ key: string; icon: LucideIcon }> = [
  { key: "inbox", icon: MessagesSquare },
  { key: "followups", icon: BellRing },
  { key: "broadcasts", icon: Megaphone },
  { key: "ai", icon: Bot },
  { key: "invoices", icon: FileText },
  { key: "automations", icon: Workflow },
  { key: "history", icon: History },
  { key: "window", icon: Timer },
];

const SHOWCASE_POINTS = [
  { key: "team", icon: UserCheck },
  { key: "customer", icon: History },
  { key: "window", icon: Timer },
] as const;

const SAFETY: ReadonlyArray<{ key: string; icon: LucideIcon }> = [
  { key: "approvals", icon: CheckCircle2 },
  { key: "templates", icon: ShieldCheck },
  { key: "yours", icon: LockKeyhole },
];

/** Inbox mock rows: avatar tint, and which status chip each row shows. */
const INBOX_ROWS = [
  { key: "r1", tint: "bg-[#fde2c8] text-[#9a4a00]", hot: true },
  { key: "r2", tint: "bg-[#d7ecff] text-[#0b4f8a]", hot: false },
  { key: "r3", tint: "bg-[#e7dcff] text-[#5b2a9e]", hot: false },
  { key: "r4", tint: "bg-[#d9f2e3] text-[#0b5c4a]", hot: false },
] as const;

/** Locales that have their own app screenshots in public/landing/. */
const SCREENSHOT_LOCALES = ["en", "hi", "mr", "es", "pt", "ko"] as const;

const FOCUS = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";
const BTN = `inline-flex h-12 items-center justify-center gap-2 rounded-xl px-6 text-base font-semibold transition-colors ${FOCUS}`;
const BTN_PRIMARY = `${BTN} bg-primary text-primary-foreground hover:bg-primary-hover`;
const BTN_SECONDARY = `${BTN} border border-border bg-card text-foreground hover:border-primary hover:text-primary`;
const H2 = "text-[32px] font-bold leading-[1.08] tracking-[-0.025em] text-foreground text-balance sm:text-[44px]";
const SOFT = "bg-[#f3f7f4] dark:bg-white/[0.03]";
const CARD = "rounded-2xl border border-border bg-card";

/**
 * Public home page. Signed-in users (and Demo Mode) go straight to the
 * dashboard; everyone else — customers, Meta, payment-gateway reviewers
 * — sees what FolloUp is and who runs it. Chat-first and calm: one big
 * idea per section, the product shown as chats rather than described.
 */
export default async function HomePage() {
  const demo = (await cookies()).get(DEMO_COOKIE_NAME)?.value === "1";
  if (isDemoEnvForced() || !isSupabaseConfigured() || demo) redirect("/dashboard");
  const {
    data: { user },
  } = await (await createClient()).auth.getUser();
  if (user) redirect("/dashboard");

  const t = await getTranslations("Landing");
  const tSeo = await getTranslations("Seo");
  const format = await getFormatter();
  const locale = await getLocale();
  const shotLocale = (SCREENSHOT_LOCALES as readonly string[]).includes(locale) ? locale : "en";
  const phone = BUSINESS.supportPhone;
  const faqParams = { days: TRIAL_DAYS, phone };
  const faqs = FAQ_KEYS.map((k) => ({ key: k, q: t(`faq.${k}.q`), a: t(`faq.${k}.a`, faqParams) }));

  const address = postalAddress();
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#software`,
        name: BUSINESS.brandName,
        url: SITE_URL,
        description: tSeo("softwareDescription"),
        applicationCategory: "BusinessApplication",
        applicationSubCategory: "CRM",
        operatingSystem: "Web",
        inLanguage: ["en", "hi", "mr"],
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "INR",
          lowPrice: PRICE_LOW_INR,
          highPrice: PRICE_HIGH_INR,
          offerCount: PLANS.length,
          url: `${SITE_URL}/pricing`,
        },
        provider: { "@id": `${SITE_URL}/#business` },
      },
      {
        "@type": "LocalBusiness",
        "@id": `${SITE_URL}/#business`,
        name: BUSINESS.brandName,
        url: SITE_URL,
        image: `${SITE_URL}/opengraph-image`,
        logo: `${SITE_URL}/brand/folloup-logo-square-512.png`,
        description: tSeo("businessDescription"),
        telephone: schemaPhone(),
        email: BUSINESS.contactEmail,
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: BUSINESS.supportEmail,
          telephone: schemaPhone(),
          areaServed: "IN",
          availableLanguage: ["English", "Hindi", "Marathi"],
        },
        ...(address ? { address } : {}),
        areaServed: [
          { "@type": "City", name: "Nagpur" },
          { "@type": "Country", name: "India" },
        ],
        priceRange: tSeo("priceRange", { high: format.number(PRICE_HIGH_INR) }),
        founder: { "@type": "Person", name: BUSINESS.proprietor },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: faqs.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-background">
      <GoogleTagManager />
      <MicrosoftClarity />
      <LandingNav
        brand={BUSINESS.brandName}
        links={[
          { href: "#features", label: t("nav.features") },
          { href: "#who", label: t("nav.who") },
          { href: "#pricing", label: t("nav.pricing") },
          { href: "#faq", label: t("nav.faq") },
        ]}
        login={t("nav.login")}
        demo={t("nav.demo")}
        languageLabel={t("nav.language")}
        menuLabel={t("nav.menu")}
        closeLabel={t("nav.close")}
      />

      <main>
        {/* 1. Hero: the chat is the product. */}
        <section id="hero" className={`${SOFT} border-b border-border/60`}>
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-16 lg:py-24">
            <div className="min-w-0 text-center lg:text-left">
              <h1 className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-card px-3 py-1.5 text-[13px] font-semibold text-primary">
                <span className="size-1.5 rounded-full bg-[#25d366]" aria-hidden />
                {t("hero.title")}
              </h1>
              <p className="mx-auto mt-6 max-w-[14ch] text-[42px] font-bold leading-[1.02] tracking-[-0.035em] text-foreground text-balance sm:text-[60px] lg:mx-0">
                {t("hero.tagline")}
              </p>
              <p className="mx-auto mt-5 max-w-[46ch] text-[17px] leading-relaxed text-muted-foreground sm:text-lg lg:mx-0">
                {t("hero.subline")}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
                <a href="#demo" className={BTN_PRIMARY}>
                  {t("hero.demo")}
                  <ArrowRight className="size-4" aria-hidden />
                </a>
                <a href="#pricing" className={BTN_SECONDARY}>
                  {t("hero.pricing")}
                </a>
              </div>
              <ul className="mt-7 flex flex-wrap justify-center gap-x-5 gap-y-2.5 lg:justify-start">
                {HERO_CHIPS.map(({ key, icon: Icon }) => (
                  <li key={key} className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
                    <Icon className="size-4 text-primary" strokeWidth={2} aria-hidden />
                    {t(`hero.chips.${key}`)}
                  </li>
                ))}
              </ul>
            </div>
            <LiveChatDemo
              initial={t("chat.initial")}
              name={t("chat.name")}
              status={t("chat.status")}
              timer={t("chat.timer")}
              typingLabel={t("chat.typing")}
              items={[
                { kind: "in", text: t("chat.ask") },
                { kind: "out", text: t("chat.ai"), badge: t("chat.aiLabel") },
                { kind: "note", text: t("chat.assigned") },
                { kind: "out", text: t("chat.staff") },
                { kind: "pdf", title: t("chat.pdfTitle"), meta: t("chat.pdfMeta") },
                { kind: "in", text: t("chat.thanks") },
              ]}
            />
          </div>
        </section>

        {/* 2. Daily business, one chat away + the demo picker. */}
        <section aria-labelledby="steps-title" className="py-20 lg:py-28">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <div className="text-center">
              <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                <MessageCircle className="size-4" aria-hidden />
                {t("steps.eyebrow")}
              </p>
              <h2 id="steps-title" className={`mt-3 ${H2}`}>{t("steps.title")}</h2>
            </div>
            <ol className="mt-10 divide-y divide-border border-y border-border">
              {STEPS.map((k, i) => (
                <li key={k} className="flex items-start gap-4 py-5">
                  <span
                    className={`flex size-10 shrink-0 items-center justify-center rounded-full text-[15px] font-bold ${
                      i === 0 ? "bg-primary text-primary-foreground ring-4 ring-primary/15" : "border border-border bg-card text-muted-foreground"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <div className="pt-1.5">
                    <h3 className="text-lg font-semibold text-foreground">{t(`steps.${k}.title`)}</h3>
                    <p className="mt-0.5 text-[15px] text-muted-foreground">{t(`steps.${k}.desc`)}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div id="demo" className="mt-12 scroll-mt-24 text-center">
              <h3 className="text-xl font-bold text-foreground sm:text-2xl">{t("demo.title")}</h3>
              <DemoMyBusinessCard className="mx-auto mt-5 w-full max-w-md text-left shadow-[0_20px_50px_-24px_rgba(3,62,46,0.35)]" />
            </div>
          </div>
        </section>

        {/* 3. One FolloUp, many shops. */}
        <section id="who" aria-labelledby="who-title" className={`${SOFT} scroll-mt-16 py-16 lg:py-28`}>
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 id="who-title" className={`text-center ${H2}`}>{t("who.title")}</h2>
            <ul className="-mx-4 mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
              {AUDIENCES.map(({ key, icon: Icon }) => (
                <li key={key} className={`${CARD} flex w-[80%] max-w-[320px] shrink-0 snap-center flex-col p-4 sm:w-auto sm:max-w-none`}>
                  <h3 className="flex items-center gap-2 text-[15px] font-semibold text-foreground">
                    <span className="flex size-8 items-center justify-center rounded-lg bg-primary-soft">
                      <Icon className="size-4 text-primary" strokeWidth={2} aria-hidden />
                    </span>
                    {t(`who.${key}.title`)}
                  </h3>
                  <div className="mt-4 flex-1 space-y-2 rounded-xl bg-[#efeae2] p-3 text-[13.5px] leading-snug text-[#111b21] dark:bg-[#0b141a] dark:text-[#e9edef]">
                    <p className="w-fit max-w-[88%] rounded-2xl rounded-tl-md bg-white px-3 py-2 shadow-sm dark:bg-[#202c33]">{t(`who.${key}.ask`)}</p>
                    <p className="ml-auto w-fit max-w-[88%] rounded-2xl rounded-tr-md bg-[#d9fdd3] px-3 py-2 shadow-sm dark:bg-[#005c4b]">{t(`who.${key}.reply`)}</p>
                  </div>
                  <p className="mt-3 flex items-center gap-1.5 text-sm font-semibold text-primary">
                    <CheckCircle2 className="size-4" aria-hidden />
                    {t(`who.${key}.outcome`)}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 4. What's on your mind? */}
        <section id="features" aria-labelledby="features-title" className="scroll-mt-16 py-16 lg:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 id="features-title" className={`text-center ${H2}`}>{t("features.title")}</h2>
            <ul className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
              {FEATURES.map(({ key, icon: Icon }) => (
                <li key={key} className={`${CARD} flex flex-col p-4 sm:p-5`}>
                  <Icon className="size-5 text-primary" strokeWidth={1.75} aria-hidden />
                  <h3 className="mt-3 text-[15px] font-semibold leading-snug text-foreground sm:text-base">{t(`features.${key}.title`)}</h3>
                  <p className="mt-1 flex-1 text-[13px] leading-relaxed text-muted-foreground sm:text-sm">{t(`features.${key}.desc`)}</p>
                  <p aria-hidden className="mt-3 w-fit max-w-full truncate rounded-full bg-primary-soft px-2.5 py-1 text-xs font-semibold tabular-nums text-primary">
                    {t(`features.${key}.detail`)}
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-center">
              <Link href="/features" className={`inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 text-[15px] font-semibold text-primary hover:underline ${FOCUS}`}>
                {t("features.more")}
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </p>
          </div>
        </section>

        {/* 5. From "can you…?" to done: real screenshot + inbox mock. */}
        <section aria-labelledby="showcase-title" className={`${SOFT} py-16 lg:py-28`}>
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
            <div className="min-w-0">
              <h2 id="showcase-title" className={`text-center lg:text-left ${H2}`}>{t("showcase.title")}</h2>
              <p className="mt-4 text-center text-[17px] text-muted-foreground lg:text-left">{t("showcase.subtitle")}</p>
              <div className="mt-8 flex flex-col items-center gap-6 sm:flex-row sm:items-start lg:items-center">
                <figure className="w-[190px] shrink-0 overflow-hidden rounded-[1.6rem] border-[6px] border-[#0d1f1c] bg-card shadow-[0_20px_40px_-16px_rgba(3,62,46,0.35)]">
                  <Image
                    src={`/landing/chat-phone-${shotLocale}.webp`}
                    alt={t("showcase.altPhone")}
                    width={585}
                    height={1266}
                    sizes="190px"
                    className="h-auto w-full"
                  />
                </figure>
                <ul className="w-full max-w-sm space-y-4">
                  {SHOWCASE_POINTS.map(({ key, icon: Icon }) => (
                    <li key={key} className="flex items-center gap-3">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-card shadow-sm ring-1 ring-border">
                        <Icon className="size-[18px] text-primary" strokeWidth={1.75} aria-hidden />
                      </span>
                      <span className="text-[15px] font-semibold text-foreground">{t(`showcase.points.${key}.title`)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <InboxMock t={t} />
          </div>
        </section>

        {/* 6. Fast, but never out of control. */}
        <section aria-labelledby="safety-title" className="py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 id="safety-title" className={`text-center ${H2}`}>{t("safety.title")}</h2>
            <ul className="mt-10 grid gap-4 md:grid-cols-3">
              {SAFETY.map(({ key, icon: Icon }) => (
                <li key={key} className={`${CARD} flex gap-4 p-5 md:flex-col md:p-6`}>
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary-soft">
                    <Icon className="size-5 text-primary" strokeWidth={1.75} aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold leading-snug text-foreground">{t(`safety.${key}.title`)}</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">{t(`safety.${key}.desc`)}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 7. Pricing (shared plan cards with the 1/3/12 month switch). */}
        <section id="pricing" aria-labelledby="pricing-title" className={`${SOFT} scroll-mt-16 py-16 lg:py-28`}>
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <h2 id="pricing-title" className={`text-center ${H2}`}>{t("pricing.title")}</h2>
            <p className="mx-auto mt-3 max-w-xl text-center text-[17px] text-muted-foreground">{t("pricing.trial", { days: TRIAL_DAYS })}</p>
            <div className="mt-10">
              <PlanPicker variant="compact" />
            </div>
            <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-relaxed text-muted-foreground">{t("pricing.note")}</p>
            <p className="mt-4 text-center">
              <Link href="/pricing" className={`inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 text-[15px] font-semibold text-primary hover:underline ${FOCUS}`}>
                {t("pricing.cta")}
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </p>
          </div>
        </section>

        {/* 8. FAQ (unchanged questions and answers). */}
        <section id="faq" aria-labelledby="faq-title" className="mx-auto max-w-3xl scroll-mt-16 px-4 py-16 sm:px-6 lg:py-28">
          <h2 id="faq-title" className={`text-center ${H2}`}>{t("faq.title")}</h2>
          <div className={`mt-10 divide-y divide-border ${CARD}`}>
            {faqs.map(({ key, q, a }) => (
              <details key={key} className="group px-5 sm:px-6">
                <summary className={`flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-lg py-3 text-base font-semibold text-foreground ${FOCUS} [&::-webkit-details-marker]:hidden`}>
                  <h3>{q}</h3>
                  <ChevronDown className="size-5 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none" aria-hidden />
                </summary>
                <p className="pb-4 text-[15px] leading-relaxed text-muted-foreground">{a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* 9. Final call to action. */}
        <section id="get-started" aria-labelledby="cta-title" className="bg-[#023d39] py-20 text-white lg:py-24">
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
            <h2 id="cta-title" className="text-[32px] font-bold leading-[1.08] tracking-[-0.025em] text-balance sm:text-[44px]">{t("cta.title")}</h2>
            <p className="mt-3 text-[17px] text-white/75">{t("cta.team")}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <a href="#demo" className={`${BTN} bg-white text-[#023d39] hover:bg-[#e6f2ed]`}>
                {t("cta.demo")}
                <ArrowRight className="size-4" aria-hidden />
              </a>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className={`${BTN} border border-white/30 text-white hover:bg-white/10`}
              >
                <MessageCircle className="size-5" aria-hidden />
                {t("cta.whatsappOn", { phone })}
              </a>
            </div>
            <div className="mx-auto mt-12 max-w-xl border-t border-white/15 pt-8 text-left">
              <p className="text-center text-sm font-semibold text-white/80">{t("cta.callback")}</p>
              <LeadCapture className="mt-4" />
            </div>
          </div>
        </section>
      </main>

      <BusinessFooter />
      {/* Room under the footer so the phone-only sticky WhatsApp button never covers it. */}
      <div aria-hidden className="h-[calc(4.75rem+env(safe-area-inset-bottom))] sm:hidden" />
      <StickyWhatsAppCta href={whatsappUrl()} label={t("cta.whatsapp")} heroId="hero" endId="get-started" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} />
    </div>
  );
}

/**
 * A larger FolloUp inbox drawn in HTML: chats with an owner, tags, a deal
 * stage and the 24-hour reply timer. Decorative; the real screenshot sits
 * beside it.
 */
function InboxMock({ t }: { t: (key: string) => string }) {
  return (
    <div aria-hidden className={`${CARD} overflow-hidden shadow-[0_2px_6px_rgba(3,62,46,0.05),0_30px_70px_-24px_rgba(3,62,46,0.3)]`}>
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
        <p className="text-[15px] font-bold text-foreground">{t("mock.title")}</p>
        <div className="flex gap-1.5 text-xs font-semibold">
          <span className="rounded-full bg-[#023d39] px-2.5 py-1 text-white dark:bg-primary">{t("mock.all")}</span>
          <span className="rounded-full bg-muted px-2.5 py-1 text-muted-foreground">{t("mock.mine")}</span>
          <span className="hidden rounded-full bg-muted px-2.5 py-1 text-muted-foreground sm:inline">{t("mock.unassigned")}</span>
        </div>
      </div>
      <ul className="divide-y divide-border">
        {INBOX_ROWS.map(({ key, tint, hot }) => (
          <li key={key} className={`flex gap-3 px-4 py-3.5 ${hot ? "bg-primary-soft/60" : ""}`}>
            <span className={`flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-bold ${tint}`}>{t(`mock.${key}.initial`)}</span>
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-2">
                <p className="truncate text-[14.5px] font-semibold text-foreground">{t(`mock.${key}.name`)}</p>
                <span className={`flex shrink-0 items-center gap-1 text-[11.5px] font-semibold tabular-nums ${hot ? "text-amber-700 dark:text-amber-400" : "text-muted-foreground"}`}>
                  <Timer className="size-3" />
                  {t(`mock.${key}.timer`)}
                </span>
              </div>
              <p className="truncate text-[13px] text-muted-foreground">{t(`mock.${key}.msg`)}</p>
              <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[11px] font-semibold">
                <span className="rounded-md bg-[#e6f2ed] px-1.5 py-0.5 text-[#0b5c4a] dark:bg-primary/15 dark:text-[#7fe0b8]">{t(`mock.${key}.tag`)}</span>
                <span className="rounded-md bg-[#fff3d6] px-1.5 py-0.5 text-[#7a5200] dark:bg-amber-400/15 dark:text-amber-300">{t(`mock.${key}.stage`)}</span>
                <span className="flex items-center gap-1 rounded-md bg-muted px-1.5 py-0.5 text-muted-foreground">
                  <UserCheck className="size-3" />
                  {t(`mock.${key}.owner`)}
                </span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
