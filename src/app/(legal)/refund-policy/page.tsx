import type { Metadata } from "next";

import { ContactLine, LegalDoc } from "@/components/legal/legal-doc";
import { BUSINESS, businessName } from "@/lib/legal/business";

export const metadata: Metadata = { title: "Refund and Cancellation Policy", alternates: { canonical: "/refund-policy" } };

export default function RefundPolicyPage() {
  return (
    <LegalDoc title="Refund and Cancellation Policy">
      <p>
        {BUSINESS.brandName} is a software service delivered online; nothing is shipped. Plans are
        activated in your account as soon as payment succeeds.
      </p>

      <h2>1. Cancellation</h2>
      <ul>
        <li>Paid plans are prepaid for the term you choose and do not renew automatically, so there is nothing to cancel to stop future charges.</li>
        <li>You can stop using the service at any time. Your plan stays active until the end of the term you paid for.</li>
      </ul>

      <h2>2. Refunds on plans</h2>
      <ul>
        <li>If you are not satisfied, ask for a refund within <b>7 days</b> of your first payment for a plan and we will refund it in full.</li>
        <li>After 7 days, plan fees are not refundable, except where the service was unavailable for a significant part of the term because of a fault on our side; then we refund the unused part pro rata.</li>
      </ul>

      <h2>3. Credits bought earlier</h2>
      <ul>
        <li>We no longer sell conversation credits. Unused credits bought earlier can be refunded within <b>7 days</b> of purchase.</li>
        <li>Used credits, free trial chats and referral rewards are not refundable.</li>
      </ul>

      <h2>4. Charges we can&rsquo;t refund</h2>
      <p>
        WhatsApp template or marketing message charges are billed by Meta, not by us, so they are outside this policy. Payment
        gateway or bank charges on a refund may be deducted where the law allows.
      </p>

      <h2>5. Failed or duplicate payments</h2>
      <p>
        If money left your account but the plan did not appear, or you were charged twice, contact us with
        the payment ID from your receipt. Amounts debited for a failed payment are usually reversed by your bank
        within 5–7 working days.
      </p>

      <h2>6. How refunds are paid</h2>
      <p>
        Approved refunds go back to the original payment method within 5–7 working days of approval.
      </p>

      <h2>7. Contact</h2>
      <ContactLine label="Business" value={businessName()} />
      <ContactLine label="Email" value={BUSINESS.supportEmail} href={`mailto:${BUSINESS.supportEmail}`} />
      <ContactLine label="Phone" value={BUSINESS.supportPhone} href={`tel:${BUSINESS.supportPhone.replace(/\s/g, "")}`} />
    </LegalDoc>
  );
}
