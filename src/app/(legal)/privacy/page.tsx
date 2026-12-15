import type { Metadata } from "next";

import { ContactLine, LegalDoc } from "@/components/legal/legal-doc";
import { BUSINESS, businessName } from "@/lib/legal/business";

export const metadata: Metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy" } };

export default function PrivacyPage() {
  const name = businessName();
  return (
    <LegalDoc title="Privacy Policy">
      <p>
        This policy explains what personal data {name} collects when you use {BUSINESS.brandName}, why, and the
        choices you have. It is written to meet the Digital Personal Data Protection Act, 2023 and the IT Rules, 2011.
      </p>

      <h2>1. What we collect</h2>
      <ul>
        <li><b>Account details</b>: your name, email, phone, business name and the team members you invite.</li>
        <li><b>Business content</b>: the customer contacts, WhatsApp messages, media, notes, products and invoices you bring into the app. For this content you are the data fiduciary and we process it on your behalf.</li>
        <li><b>WhatsApp connection</b>: your WhatsApp Business Account and phone number IDs and the access token Meta issues; tokens are stored encrypted.</li>
        <li><b>Payments</b>: the plan or credits you bought, amounts and payment IDs. Card, UPI and bank details are handled by our payment gateway partner and never reach us.</li>
        <li><b>Usage and device data</b>: log-in times, pages used and technical logs needed to run and secure the service.</li>
      </ul>

      <h2>2. Why we use it</h2>
      <ul>
        <li>to provide the service: send and receive your WhatsApp messages, run automations and AI replies you switch on, and generate invoices;</li>
        <li>to bill you and keep tax and accounting records;</li>
        <li>to keep the service secure and fix problems;</li>
        <li>to contact you about your account and important changes.</li>
      </ul>
      <p>We do not sell personal data and do not use your customers&rsquo; messages for advertising.</p>

      <h2>3. Who processes it</h2>
      <ul>
        <li>Supabase (database and file storage, hosted in Mumbai, India);</li>
        <li>Vercel (application hosting, served from Mumbai, India);</li>
        <li>Meta Platforms (WhatsApp Cloud API) for message delivery;</li>
        <li>AI providers you enable in AI settings, which receive the conversation text needed to draft a reply;</li>
        <li>Our payment gateway partner, for payments.</li>
      </ul>
      <p>Each processes data only to provide its part of the service. Some providers may process data outside India.</p>

      <h2>4. How long we keep it</h2>
      <p>
        We keep your data while your account is active. When you close your account we delete business content within
        30 days, except records we must keep by law (such as payment and tax records, kept for 8 years).
      </p>

      <h2>5. Your rights</h2>
      <p>
        You can access, correct or delete your personal data, withdraw consent and nominate someone to act for you, by
        writing to us at the contact below. See <a href="/data-deletion">how to delete your data</a>. Your customers can reach us too; we will help you respond to their requests.
      </p>

      <h2>6. Security</h2>
      <p>
        Data is encrypted in transit; access tokens are encrypted at rest; access inside each business is limited by
        role. No system is perfectly secure, and we will notify you and the authorities of a breach as the law requires.
      </p>

      <h2>7. Grievance officer</h2>
      <ContactLine label="Name" value={BUSINESS.grievanceOfficer || name} />
      <ContactLine label="Email" value={BUSINESS.supportEmail} href={`mailto:${BUSINESS.supportEmail}`} />
      <ContactLine label="Phone" value={BUSINESS.supportPhone} href={`tel:${BUSINESS.supportPhone.replace(/\s/g, "")}`} />
      <ContactLine label="Address" value={BUSINESS.address} />
      <p>We acknowledge complaints within 48 hours and resolve them within 30 days.</p>
    </LegalDoc>
  );
}
