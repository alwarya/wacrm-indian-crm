import { GoogleTagManager } from "@/components/analytics/google-tag-manager";
import { MicrosoftClarity } from "@/components/analytics/microsoft-clarity";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getFormatter, getLocale, getTranslations } from "next-intl/server";

import LANDING_V2_COPY from "@/components/landing/v2/copy.json";
import { LandingV2 } from "@/components/landing/v2/landing-v2";
import { KakajiChatWidget } from "@/components/kakaji/kakaji-chat-widget";
import { KakajiIntroSection } from "@/components/kakaji/kakaji-intro-section";
import { SiteFooter } from "@/components/layout/site-footer";
import { DEMO_COOKIE_NAME, isDemoEnvForced, isSupabaseConfigured } from "@/lib/demo/mode";
import { PLANS } from "@/lib/billing/plans";
import { BUSINESS } from "@/lib/legal/business";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { jsonLd, postalAddress, PRICE_HIGH_INR, PRICE_LOW_INR, schemaPhone, SITE_URL } from "@/lib/seo/site";
import { createClient } from "@/lib/supabase/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Seo.home");
  return pageMetadata({ title: t("title"), description: t("description"), path: "/" });
}

const FAQ_COUNT = [0, 1, 2, 3, 4, 5] as const;

/**
 * Public home page. Signed-in users (and Demo Mode) go straight to the
 * dashboard; everyone else — customers, Meta, payment-gateway reviewers
 * — sees what FolloUp is and who runs it.
 */
export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ preview?: string }>;
}) {
  const sp = await searchParams;
  const demo = (await cookies()).get(DEMO_COOKIE_NAME)?.value === "1";
  const isDev = process.env.NODE_ENV === "development";
  if (sp.preview !== "1" && (isDemoEnvForced() || (!isDev && (demo || !isSupabaseConfigured())))) {
    redirect("/dashboard");
  }
  if (isSupabaseConfigured()) {
    const {
      data: { user },
    } = await (await createClient()).auth.getUser();
    if (user) redirect("/dashboard");
  }

  const tSeo = await getTranslations("Seo");
  const format = await getFormatter();
  const locale = await getLocale();
  // The FAQ in the structured data matches the FAQ shown on the page.
  const copy = LANDING_V2_COPY[(locale in LANDING_V2_COPY ? locale : "en") as keyof typeof LANDING_V2_COPY] as Record<string, string>;
  const faqs = FAQ_COUNT.map((i) => ({ q: copy[`q${i}`], a: copy[`a${i}`] }));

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
    <>
      <GoogleTagManager />
      <MicrosoftClarity />
      <LandingV2
        locale={locale}
        kakajiSlot={<KakajiIntroSection headingAs="h2" embedded />}
      />
      <SiteFooter bottomSpaceForWa />
      <KakajiChatWidget />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} />
    </>
  );
}
