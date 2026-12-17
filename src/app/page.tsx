import { GoogleTagManager } from "@/components/analytics/google-tag-manager";
import { MicrosoftClarity } from "@/components/analytics/microsoft-clarity";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  ArrowRight,
  BadgeIndianRupee,
  Cake,
  CalendarClock,
  CheckCheck,
  ChevronDown,
  FileText,
  GraduationCap,
  Hand,
  History,
  ImageIcon,
  IndianRupee,
  Languages,
  Megaphone,
  MessageCircle,
  Mic,
  Moon,
  PhoneCall,
  Play,
  QrCode,
  Server,
  ShieldCheck,
  Smartphone,
  Stethoscope,
  Store,
  Timer,
  UserCheck,
  Users,
  Wrench,
} from "lucide-react";
import { getFormatter, getLocale, getTranslations } from "next-intl/server";

import { DemoMyBusinessCard } from "@/components/demo/demo-my-business-card";
import { FadeIn } from "@/components/landing/fade-in";
import { LanguageChips } from "@/components/landing/language-chips";
import { LanguageToggle } from "@/components/landing/language-toggle";
import { LeadCapture } from "@/components/landing/lead-capture";
import { StickyWhatsAppCta } from "@/components/landing/sticky-whatsapp-cta";
import { PlanPicker } from "@/components/pricing/plan-picker";
import { BrandLogo } from "@/components/brand/brand-logo";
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

const AUDIENCES = [
  { key: "shops", icon: Store },
  { key: "clinics", icon: Stethoscope },
  { key: "coaching", icon: GraduationCap },
  { key: "services", icon: Wrench },
] as const;

const FAQ_KEYS = [
  "what",
  "voice",
  "followups",
  "keepNumber",
  "source",
  "official",
  "free",
  "languages",
  "nagpur",
  "payments",
] as const;

const TRUST = [
  { key: "official", icon: ShieldCheck },
  { key: "india", icon: Server },
  { key: "local", icon: PhoneCall },
  { key: "honest", icon: BadgeIndianRupee },
] as const;

const SHOWCASE_POINTS = [
  { key: "team", icon: UserCheck },
  { key: "customer", icon: History },
  { key: "window", icon: Timer },
] as const;

/** Locales that have their own app screenshots in public/landing/. */
const SCREENSHOT_LOCALES = ["en", "hi", "mr", "es", "pt", "ko"] as const;

/** The headline solution: what the AI does with a voice note or a photo. */
const VOICE_POINTS = [
  { key: "listen", icon: Mic },
  { key: "look", icon: ImageIcon },
  { key: "reply", icon: Languages },
  { key: "handoff", icon: Hand },
] as const;

/**
 * Jobs WhatsApp sellers still do by hand, each turned into what FolloUp
 * does today. Only live features: copy for work still in progress (voice
 * text for staff, quote chasing, "who still owes") waits for that code.
 */
const PAINS = [
  { key: "followups", icon: CalendarClock },
  { key: "quotes", icon: FileText },
  { key: "night", icon: Moon },
  { key: "staff", icon: Users },
  { key: "ads", icon: QrCode },
  { key: "payments", icon: IndianRupee },
  { key: "offers", icon: Megaphone },
  { key: "number", icon: Smartphone },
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
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link href="/" aria-label={BUSINESS.brandName} className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <BrandLogo className="h-9" alt={BUSINESS.brandName} />
          </Link>
          <nav className="flex items-center gap-2 sm:gap-4">
            <LanguageToggle label={t("nav.language")} />
            <Link href="/features" className="hidden text-[15px] font-semibold text-muted-foreground hover:text-primary sm:inline">
              {t("nav.features")}
            </Link>
            <Link href="/pricing" className="hidden text-[15px] font-semibold text-muted-foreground hover:text-primary min-[420px]:inline">
              {t("nav.pricing")}
            </Link>
            <Link href="/blog" className="hidden text-[15px] font-semibold text-muted-foreground hover:text-primary md:inline">
              {t("nav.blog")}
            </Link>
            <Link href="/login" className={`${CTA.replace("px-5", "")} whitespace-nowrap border border-primary bg-card px-3.5 text-primary hover:bg-primary-soft sm:px-5`}>
              {t("nav.login")}
            </Link>
          </nav>
        </div>
      </header>

      <main>
        <section id="hero" className="mx-auto grid max-w-5xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:py-20">
          <div className="min-w-0 text-center lg:text-left">
            <h1 className="text-[32px] font-bold leading-tight tracking-tight text-foreground sm:text-[44px]">
              {t("hero.title")}
            </h1>
            <p className="mt-4 text-xl font-semibold leading-snug text-primary">{t("hero.tagline")}</p>
            <p className="mt-3 text-[17px] leading-relaxed text-muted-foreground">{t("hero.subtitle")}</p>
            <LeadCapture className="mx-auto mt-8 max-w-xl lg:mx-0" />
            <p className="mt-3 text-[13px] text-muted-foreground">{t("hero.note")}</p>
            <div className="mt-4 flex flex-wrap justify-center gap-3 lg:justify-start">
              <a href="#demo" className={`${CTA} border border-primary bg-card text-primary hover:bg-primary-soft`}>
                {t("hero.demoCta")}
              </a>
            </div>
            <LanguageChips label={t("hero.languages")} />
          </div>
          <ChatPreview t={t} />
        </section>

        <section id="voice-notes" aria-labelledby="voice-title" className="scroll-mt-6 px-4 pb-16 sm:px-6 lg:pb-20">
          <div className="mx-auto max-w-6xl rounded-3xl bg-primary-soft px-5 py-12 sm:px-10 lg:py-14">
            <div className="mx-auto max-w-2xl text-center">
              <p className="inline-flex items-center gap-1.5 rounded-full bg-card px-3 py-1 text-[13px] font-semibold text-primary">
                <Mic className="size-3.5" aria-hidden />
                {t("voice.eyebrow")}
              </p>
              <h2 id="voice-title" className="mt-4 text-[26px] font-bold leading-tight text-foreground sm:text-[34px]">
                {t("voice.title")}
              </h2>
              <p className="mt-3 text-[16px] leading-relaxed text-muted-foreground">{t("voice.subtitle")}</p>
            </div>
            <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {VOICE_POINTS.map(({ key, icon: Icon }, i) => (
                <FadeIn
                  as="li"
                  key={key}
                  delay={i * 80}
                  className="rounded-2xl border border-border bg-card p-6 shadow-[0_1px_3px_rgba(3,62,46,0.06),0_4px_16px_rgba(3,62,46,0.05)]"
                >
                  <span className="flex size-12 items-center justify-center rounded-xl bg-[#023d39]">
                    <Icon className="size-6 text-[#7fe0b8]" strokeWidth={1.75} aria-hidden />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-foreground">{t(`voice.${key}.title`)}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{t(`voice.${key}.desc`)}</p>
                </FadeIn>
              ))}
            </ol>
            <p className="mx-auto mt-8 max-w-2xl text-center text-[13px] text-muted-foreground">{t("voice.note")}</p>
          </div>
        </section>

        <section aria-labelledby="pains-title" className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:pb-20">
          <div className="mx-auto max-w-2xl text-center">
            <h2 id="pains-title" className="text-2xl font-bold text-foreground sm:text-[28px]">{t("pains.title")}</h2>
            <p className="mt-2 text-[15px] text-muted-foreground">{t("pains.subtitle")}</p>
          </div>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PAINS.map(({ key, icon: Icon }, i) => (
              <FadeIn
                as="li"
                key={key}
                delay={(i % 4) * 80}
                className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-[0_1px_3px_rgba(3,62,46,0.06),0_4px_16px_rgba(3,62,46,0.05)]"
              >
                <p className="text-[15px] italic leading-snug text-muted-foreground">&ldquo;{t(`pains.${key}.pain`)}&rdquo;</p>
                <div className="mt-4 border-t border-dashed border-border pt-4">
                  <h3 className="flex items-center gap-2 text-base font-bold text-foreground">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary-soft">
                      <Icon className="size-4 text-primary" strokeWidth={1.75} aria-hidden />
                    </span>
                    {t(`pains.${key}.title`)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(`pains.${key}.fix`)}</p>
                </div>
              </FadeIn>
            ))}
          </ul>
          <p className="mt-8 text-center">
            <Link href="/features" className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              {t("pains.more")}
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </p>
        </section>

        <section aria-labelledby="trust-title" className="bg-[#023d39] text-white">
          <h2 id="trust-title" className="sr-only">{t("trust.title")}</h2>
          <ul className="mx-auto grid max-w-5xl gap-x-8 gap-y-7 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:py-12">
            {TRUST.map(({ key, icon: Icon }) => (
              <li key={key} className="flex gap-3.5 lg:flex-col lg:gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/10">
                  <Icon className="size-5 text-[#7fe0b8]" strokeWidth={1.75} aria-hidden />
                </span>
                <div>
                  <h3 className="text-[15px] font-bold leading-snug">{t(`trust.${key}.title`)}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-white/75">{t(`trust.${key}.desc`, { phone })}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="showcase-title" className="overflow-hidden py-16 lg:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <h2 id="showcase-title" className="text-2xl font-bold text-foreground sm:text-[28px]">{t("showcase.title")}</h2>
              <p className="mt-2 text-[15px] text-muted-foreground">{t("showcase.subtitle")}</p>
            </div>
            <div className="mt-10 grid items-center gap-10 lg:grid-cols-[minmax(0,2.1fr)_minmax(0,1fr)] lg:gap-12">
              <div className="relative">
                <figure className="hidden overflow-hidden rounded-xl border border-border bg-card shadow-[0_2px_6px_rgba(3,62,46,0.06),0_24px_60px_rgba(3,62,46,0.14)] sm:block lg:mr-12">
                  <Image
                    src={`/landing/inbox-desktop-${shotLocale}.webp`}
                    alt={t("showcase.altDesktop")}
                    width={1600}
                    height={1000}
                    sizes="(min-width: 1024px) 680px, 90vw"
                    className="h-auto w-full"
                  />
                </figure>
                <figure className="mx-auto w-[240px] overflow-hidden rounded-[1.75rem] border-[6px] border-[#0d1f1c] bg-card shadow-[0_12px_40px_rgba(3,62,46,0.25)] sm:hidden lg:absolute lg:-bottom-10 lg:right-0 lg:block lg:w-[150px] lg:rounded-[1.4rem] lg:border-[5px]">
                  <Image
                    src={`/landing/chat-phone-${shotLocale}.webp`}
                    alt={t("showcase.altPhone")}
                    width={585}
                    height={1266}
                    sizes="240px"
                    className="h-auto w-full"
                  />
                </figure>
              </div>
              <div>
                <ul className="space-y-6">
                  {SHOWCASE_POINTS.map(({ key, icon: Icon }) => (
                    <li key={key} className="flex gap-3.5">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-soft">
                        <Icon className="size-5 text-primary" strokeWidth={1.75} aria-hidden />
                      </span>
                      <div>
                        <h3 className="text-base font-bold text-foreground">{t(`showcase.points.${key}.title`)}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{t(`showcase.points.${key}.desc`)}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                <a href="#demo" className={`${CTA} mt-8 w-full gap-2 border border-primary bg-card text-primary hover:bg-primary-soft sm:w-auto`}>
                  {t("showcase.cta")}
                  <ArrowRight className="size-4" aria-hidden />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="demo" className="scroll-mt-6 bg-primary-soft py-14">
          <div className="mx-auto flex max-w-5xl flex-col items-center px-4 text-center sm:px-6">
            <h2 className="text-2xl font-bold text-foreground">{t("demo.title")}</h2>
            <p className="mt-2 max-w-xl text-[15px] text-muted-foreground">{t("demo.subtitle")}</p>
            <DemoMyBusinessCard className="mt-6 w-full max-w-md text-left" />
          </div>
        </section>

        <section className="bg-card py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <h2 className="text-center text-2xl font-bold text-foreground">{t("who.title")}</h2>
            <p className="mx-auto mt-2 max-w-2xl text-center text-[15px] text-muted-foreground">{t("who.subtitle")}</p>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {AUDIENCES.map(({ key, icon: Icon }) => (
                <li key={key} className="overflow-hidden rounded-2xl border border-border bg-card">
                  <Image
                    src={`/landing/who-${key}.webp`}
                    alt=""
                    width={960}
                    height={640}
                    sizes="(min-width: 1024px) 240px, (min-width: 640px) 45vw, 92vw"
                    className="aspect-[16/9] h-auto w-full object-cover sm:aspect-[3/2]"
                  />
                  <div className="p-5">
                    <h3 className="flex items-center gap-2 text-base font-bold text-foreground">
                      <Icon className="size-5 shrink-0 text-primary" strokeWidth={1.75} aria-hidden />
                      {t(`who.${key}.title`)}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{t(`who.${key}.desc`)}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-16">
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

        <section className="bg-card py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <h2 className="text-center text-2xl font-bold text-foreground">{t("pricing.title")}</h2>
            <p className="mx-auto mt-2 max-w-2xl text-center text-[15px] text-muted-foreground">{t("pricing.subtitle")}</p>
            <div className="mt-8">
              <PlanPicker variant="compact" />
            </div>
            <p className="mt-8 text-center">
              <Link href="/pricing" className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                {t("pricing.cta")}
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
          <h2 className="text-center text-2xl font-bold text-foreground">{t("faq.title")}</h2>
          <div className="mt-8 divide-y divide-border rounded-2xl border border-border bg-card">
            {faqs.map(({ key, q, a }) => (
              <details key={key} className="group px-6 py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg text-base font-bold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
                  <h3>{q}</h3>
                  <ChevronDown className="size-5 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180" aria-hidden />
                </summary>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="get-started" className="bg-primary-soft py-16">
          <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
            <h2 className="text-2xl font-bold text-foreground">{t("cta.title")}</h2>
            <p className="mt-2 text-[15px] text-muted-foreground">{t("cta.subtitle")}</p>
            <LeadCapture className="mx-auto mt-6 max-w-xl" />
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className={`${CTA} gap-2 border border-primary bg-card text-primary hover:bg-primary-soft`}
              >
                <MessageCircle className="size-5" aria-hidden />
                {t("cta.whatsapp")}
              </a>
            </div>
            <p className="mt-3 text-[13px] text-muted-foreground">{t("cta.whatsappNote", { phone })}</p>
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
 * Static WhatsApp-style chat showing the job FolloUp does best: a
 * customer's voice note and photo answered with a price, a UPI advance
 * link and a paid receipt. Written in the page's
 * language (Landing.chat), so the language chips switch it too.
 * Decorative only.
 */
/** Bar heights (%) for the voice-note waveform in the hero chat. */
const VOICE_BARS = [40, 70, 55, 90, 65, 35, 80, 100, 60, 45, 75, 50, 30, 65, 85, 40, 55, 30];

function ChatPreview({ t }: { t: (key: string) => string }) {
  return (
    <div aria-hidden className="mx-auto w-full max-w-[340px] rounded-[2rem] border border-border bg-card p-2 shadow-[0_8px_40px_rgba(3,62,46,0.14)]">
      <div className="overflow-hidden rounded-[1.6rem] bg-[#efeae2]">
        <div className="flex items-center gap-3 bg-[#023d39] px-4 py-3 text-white">
          <span className="flex size-9 items-center justify-center rounded-full bg-white/15 text-sm font-bold">{t("chat.initial")}</span>
          <div className="leading-tight">
            <p className="text-sm font-semibold">{t("chat.name")}</p>
            <p className="text-xs text-white/70">{t("chat.status")}</p>
          </div>
        </div>
        <div className="space-y-2 px-3 py-4 text-[13.5px] leading-snug text-[#111b21]">
          <div className="flex w-[72%] items-center gap-2.5 rounded-lg rounded-tl-none bg-white px-3 py-2 shadow-sm">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#0b5c4a] text-white">
              <Play className="ml-0.5 size-3.5 fill-current" />
            </span>
            <span className="flex h-6 flex-1 items-center gap-[3px]">
              {VOICE_BARS.map((h, i) => (
                <span key={i} className="w-[3px] rounded-full bg-[#8696a0]" style={{ height: `${h}%` }} />
              ))}
            </span>
            <span className="flex items-center gap-1 text-[11px] text-[#667781]">
              <Mic className="size-3 text-[#53bdeb]" />
              {t("chat.voice")}
            </span>
          </div>
          <div className="w-[72%] rounded-lg rounded-tl-none bg-white p-1 shadow-sm">
            <div className="flex aspect-[3/2] items-center justify-center rounded-md bg-gradient-to-br from-[#f6d7c3] via-[#e9a97f] to-[#8a4b2a]">
              <Cake className="size-12 text-white/90" strokeWidth={1.25} />
            </div>
            <p className="px-2 pb-1 pt-1.5">{t("chat.ask")}</p>
          </div>
          <p className="ml-auto max-w-[80%] rounded-lg rounded-tr-none bg-[#d9fdd3] px-3 py-2 shadow-sm">{t("chat.reply")}</p>
          <div className="ml-auto max-w-[80%] rounded-lg rounded-tr-none bg-[#d9fdd3] p-1.5 shadow-sm">
            <div className="flex items-center gap-2 rounded-md bg-white px-3 py-2">
              <span className="flex size-8 items-center justify-center rounded-full bg-[#e6f2ed] text-[#0b5c4a]">
                <IndianRupee className="size-4" />
              </span>
              <div className="leading-tight">
                <p className="text-[13px] font-semibold">{t("chat.payTitle")}</p>
                <p className="text-[11px] text-[#667781]">{t("chat.payMeta")}</p>
              </div>
            </div>
          </div>
          <p className="max-w-[80%] rounded-lg rounded-tl-none bg-white px-3 py-2 shadow-sm">{t("chat.paid")}</p>
          <p className="mx-auto flex w-fit items-center gap-1.5 rounded-full bg-white/80 px-3 py-1 text-[11.5px] font-semibold text-[#0b5c4a]">
            <CheckCheck className="size-3.5" />
            {t("chat.receipt")}
          </p>
        </div>
      </div>
    </div>
  );
}
