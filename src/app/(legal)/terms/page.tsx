import type { Metadata } from "next";

import { ContactLine, LegalDoc } from "@/components/legal/legal-doc";
import { BUSINESS, businessName } from "@/lib/legal/business";

export const metadata: Metadata = { title: "Terms and Conditions", alternates: { canonical: "/terms" } };

export default function TermsPage() {
  const name = businessName();
  return (
    <LegalDoc title="Terms and Conditions">
      <p>
        These terms govern your use of {BUSINESS.brandName}, a WhatsApp customer relationship management service
        operated by {name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;). By creating an account or paying for a plan you agree
        to them on behalf of yourself and the business you represent.
      </p>

      <h2>1. Who operates this service</h2>
      <p>
        {BUSINESS.brandName} is a {BUSINESS.entityType}. This website and the {BUSINESS.brandName} service are
        operated under the guidelines of the proprietor and managed by {BUSINESS.proprietor}.
      </p>

      <h2>2. The service</h2>
      <p>
        {BUSINESS.brandName} lets a business connect its own WhatsApp Business number through Meta&rsquo;s WhatsApp
        Cloud API and use a shared inbox, contacts, broadcasts, automations, AI replies and invoicing tools. You need
        your own Meta Business account and WhatsApp Business number; Meta&rsquo;s own terms and policies also apply to
        your use of WhatsApp.
      </p>

      <h2>3. Your account</h2>
      <ul>
        <li>You must give accurate details and keep your login secure. You are responsible for everything done through your account, including by team members you invite.</li>
        <li>You must be at least 18 and authorised to act for the business.</li>
      </ul>

      <h2>4. Plans, message charges and payment</h2>
      <ul>
        <li>Plan prices are listed on our <a href="/pricing" className="text-primary underline">pricing page</a> (Free, Dukaan ₹499/month, Badi Dukaan ₹999/month). Paid plans are prepaid for the term you choose (1 or 12 months) and do not renew automatically.</li>
        <li>No extra per-message charge from FolloUp. Meta template or marketing charges, if applicable, are billed to you directly by Meta at actual cost and are separate from our fees. Detailed Meta bill breakdown is coming soon.</li>
        <li>Existing accounts that previously held conversation credits retain their balance. Unused purchased credits remain eligible for refund as stated in our Refund and Cancellation Policy.</li>
        <li>Payments are processed by our payment gateway partner. We do not see or store your card or bank details.</li>
        <li>Prices do not include GST. GST is not charged currently and will be shown before payment if applicable later.</li>
        <li>Refunds and cancellations follow our <a href="/refund-policy" className="text-primary underline">Refund and Cancellation Policy</a>.</li>
      </ul>

      <h2>4A. Referral programme (Coming soon)</h2>
      <ul>
        <li>Referral payouts and dashboard referral links/QR codes are currently <b>coming soon</b> and are not yet live.</li>
        <li>When launched: ₹50 per referred shop on its first paid monthly plan, and up to ₹600 on an upfront yearly payment (your own second shop is excluded).</li>
        <li>Planned payout schedule: on the 7th of the following month via bank transfer / UPI once accrued balance reaches the minimum payout of ₹200. Balances below ₹200 carry forward to the next cycle.</li>
        <li>Any referral payout is reversed if the referred shop&rsquo;s payment is refunded or charged back.</li>
      </ul>

      <h2>5. Acceptable use</h2>
      <p>You agree not to use {BUSINESS.brandName} to:</p>
      <ul>
        <li>message people who have not opted in to hear from you, or send spam;</li>
        <li>send unlawful, misleading, abusive or infringing content;</li>
        <li>break WhatsApp&rsquo;s Business and Commerce Policies or any Indian law, including the IT Act, 2000 and the Digital Personal Data Protection Act, 2023;</li>
        <li>attempt to access other customers&rsquo; data or disrupt the service.</li>
      </ul>
      <p>We may suspend an account that breaks these rules, after notice where practical.</p>

      <h2>6. Your data</h2>
      <p>
        You own the contacts, messages and other content you bring to {BUSINESS.brandName}. We process it only to run
        the service for you, as described in our <a href="/privacy" className="text-primary underline">Privacy Policy</a>.
        You are responsible for having a lawful basis to message your customers and to store their details.
      </p>

      <h2>7. Availability and changes</h2>
      <p>
        We work to keep the service available but do not guarantee it will be uninterrupted. Features that depend on
        Meta, WhatsApp or AI providers can change or stop when those providers change. We may update these terms; we
        will post the new version here and, for material changes, tell account owners by email or in the app.
      </p>

      <h2>8. Liability</h2>
      <p>
        The service is provided &ldquo;as is&rdquo;. To the extent the law allows, we are not liable for indirect or
        consequential losses, and our total liability for any claim is limited to the fees you paid us in the three
        months before the claim.
      </p>

      <h2>9. Ending your account</h2>
      <p>
        You can stop using the service at any time. We may close accounts that break these terms. After closure we
        delete your data as described in the Privacy Policy.
      </p>

      <h2>10. Governing law</h2>
      <p>
        These terms are governed by the laws of India.{" "}
        {BUSINESS.city ? `Courts at ${BUSINESS.city} have exclusive jurisdiction.` : null}
      </p>

      <h2>11. Contact</h2>
      <ContactLine label="Business" value={name} />
      <ContactLine label="Proprietor" value={BUSINESS.proprietor} />
      <ContactLine label="Address" value={BUSINESS.address} />
      <ContactLine label="Email" value={BUSINESS.supportEmail} href={`mailto:${BUSINESS.supportEmail}`} />
      <ContactLine label="Phone" value={BUSINESS.supportPhone} href={`tel:${BUSINESS.supportPhone.replace(/\s/g, "")}`} />
      <ContactLine label="GSTIN" value={BUSINESS.gstin} />
    </LegalDoc>
  );
}
