import type { Metadata } from "next";

import { ContactLine, LegalDoc } from "@/components/legal/legal-doc";
import { BUSINESS, businessName } from "@/lib/legal/business";

export const metadata: Metadata = {
  title: "Data Deletion Instructions",
  alternates: { canonical: "/data-deletion" },
};

/**
 * Public data-deletion instructions. Meta asks every app that uses
 * Facebook Login (we use it for WhatsApp Embedded Signup) for a "Data
 * deletion instructions URL"; this page is that URL.
 */
export default function DataDeletionPage() {
  const mail = `mailto:${BUSINESS.supportEmail}?subject=${encodeURIComponent("Data deletion request")}`;
  return (
    <LegalDoc title="Data Deletion Instructions">
      <p>
        You can ask {BUSINESS.brandName} to delete your data at any time. This page explains how, for businesses that
        use {BUSINESS.brandName} and for the people who message those businesses on WhatsApp.
      </p>

      <h2>1. Delete your whole account</h2>
      <ol>
        <li>
          Email <a href={mail}>{BUSINESS.supportEmail}</a> from the email address you use to log in, with the subject
          &ldquo;Data deletion request&rdquo;.
        </li>
        <li>Tell us your business name and, if you have one, the WhatsApp number connected to it.</li>
        <li>
          We reply within <b>3 working days</b> to confirm the request, and delete your account and business content
          within <b>30 days</b>. We email you when it is done.
        </li>
      </ol>
      <p>
        We keep only records the law requires us to keep, such as payment and tax records (8 years). See our{" "}
        <a href="/privacy">Privacy Policy</a> for details.
      </p>

      <h2>2. Delete part of your data yourself</h2>
      <ul>
        <li>
          <b>Contacts:</b> in {BUSINESS.brandName}, open Contacts, select the contacts and choose Delete. Their
          conversations are removed with them.
        </li>
        <li>
          <b>WhatsApp connection:</b> open Settings &rarr; WhatsApp number and choose Reset Configuration. This deletes
          the saved WhatsApp access token and number details.
        </li>
        <li>
          <b>Team members:</b> an owner or admin can remove a member under Settings &rarr; Team members.
        </li>
      </ul>

      <h2>3. Remove {BUSINESS.brandName} from Facebook</h2>
      <p>
        If you connected WhatsApp with &ldquo;Connect with Facebook&rdquo;, you can also stop our access from Meta&rsquo;s
        side:
      </p>
      <ol>
        <li>On Facebook, go to Settings &amp; privacy &rarr; Settings &rarr; Apps and websites (or Business Integrations).</li>
        <li>Find {BUSINESS.brandName} and choose Remove.</li>
        <li>
          In Meta Business Suite, under Business settings &rarr; Accounts &rarr; WhatsApp accounts, you can remove{" "}
          {BUSINESS.brandName} as a partner.
        </li>
      </ol>
      <p>
        Removing the app stops new data from reaching us. To delete what we already hold, also send the email in
        section 1.
      </p>

      <h2>4. If you message a business that uses {BUSINESS.brandName}</h2>
      <p>
        The business decides what to keep about you, so ask them first. If they don&rsquo;t answer, email us with the
        business name and your WhatsApp number, and we will help them handle your request.
      </p>

      <h2>5. Contact</h2>
      <ContactLine label="Business" value={businessName()} />
      <ContactLine label="Email" value={BUSINESS.supportEmail} href={mail} />
      <ContactLine label="Phone" value={BUSINESS.supportPhone} href={`tel:${BUSINESS.supportPhone.replace(/\s/g, "")}`} />
    </LegalDoc>
  );
}
