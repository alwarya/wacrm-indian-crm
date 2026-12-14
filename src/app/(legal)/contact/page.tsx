import type { Metadata } from "next";

import { ContactLine, LegalDoc } from "@/components/legal/legal-doc";
import { getTranslations } from "next-intl/server";

import { BUSINESS, businessName } from "@/lib/legal/business";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { whatsappUrl } from "@/lib/seo/site";

// The policy pages are English-only by design, so the title and
// description stay English too (one language per page).
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations({ locale: "en", namespace: "Seo.contact" });
  return pageMetadata({ title: t("title"), description: t("description"), path: "/contact" });
}

export default function ContactPage() {
  return (
    <LegalDoc title="Contact Us">
      <p>Questions about {BUSINESS.brandName}, your plan or a payment? Reach us here.</p>
      <ContactLine label="Business" value={businessName()} />
      <ContactLine label="Registered address" value={BUSINESS.address} />
      <ContactLine label="Support email" value={BUSINESS.supportEmail} href={`mailto:${BUSINESS.supportEmail}`} />
      <ContactLine label="General enquiries" value={BUSINESS.contactEmail} href={`mailto:${BUSINESS.contactEmail}`} />
      <ContactLine label="Phone / WhatsApp" value={BUSINESS.supportPhone} href={`tel:${BUSINESS.supportPhone.replace(/\s/g, "")}`} />
      <ContactLine label="WhatsApp chat" value={whatsappUrl().replace("https://", "")} href={whatsappUrl()} />
      <ContactLine label="Support hours" value={BUSINESS.supportHours} />
      <ContactLine label="GSTIN" value={BUSINESS.gstin} />
      <p>For a payment, include the payment ID from your receipt so we can find it quickly.</p>
    </LegalDoc>
  );
}
