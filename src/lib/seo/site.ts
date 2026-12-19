import { BUSINESS, WHATSAPP_DEMO_NUMBER, WHATSAPP_DEMO_URL } from "@/lib/legal/business";
import { PLANS } from "@/lib/billing/plans";

/**
 * Absolute site origin for canonical URLs, the sitemap and JSON-LD.
 * Follows NEXT_PUBLIC_SITE_URL so a preview still links to itself;
 * production is https://folloup.in.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "") || "https://folloup.in";

/**
 * Public pages that search engines may index (also the sitemap). The
 * language is a cookie, not part of the URL, so each page has one URL.
 * Blog posts (/blog/<slug>) are added to the sitemap from src/content/blog.
 */
export const MARKETING_PATHS = [
  "/",
  "/features",
  "/pricing",
  "/blog",
  "/kakaji",
  "/skillup",
  "/skillup/lesson-1",
  "/skillup/lesson-2",
  "/skillup/lesson-3",
  "/skillup/lesson-4",
  "/skillup/lesson-5",
  "/skillup/whatsapp-api/app-limit",
  "/skillup/whatsapp-api/api-vs-app",
  "/skillup/whatsapp-api/messaging-limit",
  "/skillup/whatsapp-api/why-verification",
  "/skillup/whatsapp-api/meta-charges",
  "/skillup/whatsapp-api/app-or-api",
  "/skillup/broadcast-sales/why-broadcast-fails",
  "/skillup/broadcast-sales/right-customer-list",
  "/skillup/broadcast-sales/offer-that-works",
  "/skillup/broadcast-sales/right-time",
  "/skillup/broadcast-sales/template-approval",
  "/skillup/broadcast-sales/measure-result",
  "/skillup/appointment-reminder/cost-of-no-show",
  "/skillup/appointment-reminder/when-to-remind",
  "/skillup/appointment-reminder/confirm-or-cancel",
  "/skillup/appointment-reminder/payment-reminder",
  "/skillup/appointment-reminder/setup-flow",
  "/skillup/winback-customers/old-customer-gold",
  "/skillup/winback-customers/who-stopped-coming",
  "/skillup/winback-customers/winback-message",
  "/skillup/winback-customers/discount-trap",
  "/skillup/winback-customers/monthly-winback-plan",
  "/contact",
] as const;
export const POLICY_PATHS = ["/terms", "/privacy", "/refund-policy", "/data-deletion"] as const;
export const INDEXABLE_PATHS = [...MARKETING_PATHS, ...POLICY_PATHS] as const;

/** Digits only, with country code: "+91 96996 26418" -> "919699626418". */
export const whatsappDigits = (): string => WHATSAPP_DEMO_NUMBER;

/** Click-to-chat link for the business WhatsApp number. */
export const whatsappUrl = (): string => WHATSAPP_DEMO_URL;

/** E.164-style legal support phone for schema.org: "+91-9699626418". */
export const schemaPhone = (): string => {
  const d = BUSINESS.supportPhone.replace(/\D/g, "");
  return d.startsWith("91") ? `+91-${d.slice(2)}` : `+${d}`;
};

const paid = PLANS.filter((p) => p.monthlyInr > 0).map((p) => p.monthlyInr);
export const PRICE_LOW_INR = Math.min(...PLANS.map((p) => p.monthlyInr));
export const PRICE_HIGH_INR = Math.max(...paid);

/** Serialize JSON-LD for a <script> tag without allowing `</script>` breakouts. */
export const jsonLd = (data: unknown): string => JSON.stringify(data).replace(/</g, "\\u003c");

/**
 * Split the one-line BUSINESS.address ("street…, Nagpur, Maharashtra 440027, India")
 * into schema.org PostalAddress parts. Returns null when it doesn't match,
 * so no half-guessed address is published.
 */
export function postalAddress(): Record<string, string> | null {
  const m = BUSINESS.address.match(/^(.*),\s*([^,]+),\s*([^,]+?)\s+(\d{6}),\s*India$/);
  if (!m) return null;
  return {
    "@type": "PostalAddress",
    streetAddress: m[1],
    addressLocality: m[2],
    addressRegion: m[3],
    postalCode: m[4],
    addressCountry: "IN",
  };
}
