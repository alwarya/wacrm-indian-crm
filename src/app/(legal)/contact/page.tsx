import type { Metadata } from "next";

import { ContactLine, LegalDoc } from "@/components/legal/legal-doc";
import { BUSINESS, businessName } from "@/lib/legal/business";

export const metadata: Metadata = { title: "Contact Us" };

export default function ContactPage() {
  return (
    <LegalDoc title="Contact Us">
      <p>Questions about {BUSINESS.brandName}, your plan or a payment? Reach us here.</p>
      <ContactLine label="Business" value={businessName()} />
      <ContactLine label="Registered address" value={BUSINESS.address} />
      <ContactLine label="Email" value={BUSINESS.supportEmail} href={`mailto:${BUSINESS.supportEmail}`} />
      <ContactLine label="Phone / WhatsApp" value={BUSINESS.supportPhone} href={`tel:${BUSINESS.supportPhone.replace(/\s/g, "")}`} />
      <ContactLine label="Support hours" value={BUSINESS.supportHours} />
      <ContactLine label="GSTIN" value={BUSINESS.gstin} />
      <p>For a payment, include the Razorpay payment ID from your receipt so we can find it quickly.</p>
    </LegalDoc>
  );
}
