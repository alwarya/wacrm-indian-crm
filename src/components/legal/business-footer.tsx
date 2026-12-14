import { getTranslations } from "next-intl/server";

import { BrandLogo } from "@/components/brand/brand-logo";
import { LegalLinks } from "@/components/legal/legal-links";
import { BUSINESS, businessName } from "@/lib/legal/business";

/**
 * Site footer with the operating business's KYC details. Payment
 * gateways (PhonePe, Razorpay) reject a website that doesn't show the
 * KYC business name, a postal address, a phone number and an email, so
 * every public page renders this.
 */
export async function BusinessFooter() {
  const t = await getTranslations("Legal.footer");
  const phoneHref = `tel:${BUSINESS.supportPhone.replace(/\s/g, "")}`;
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-5xl space-y-4 px-4 py-8 text-center text-[13px] text-muted-foreground sm:px-6">
        <BrandLogo className="mx-auto h-8" alt={BUSINESS.brandName} />
        <LegalLinks />
        <address className="space-y-1 not-italic">
          <p className="font-semibold text-foreground">{businessName()}</p>
          {BUSINESS.address ? <p>{BUSINESS.address}</p> : null}
          <p className="flex flex-wrap justify-center gap-x-4 gap-y-1">
            {BUSINESS.supportPhone ? (
              <span>
                {t("phone")}: <a href={phoneHref} className="text-primary hover:underline">{BUSINESS.supportPhone}</a>
              </span>
            ) : null}
            {BUSINESS.supportEmail ? (
              <span>
                {t("email")}: <a href={`mailto:${BUSINESS.supportEmail}`} className="text-primary hover:underline">{BUSINESS.supportEmail}</a>
              </span>
            ) : null}
            {BUSINESS.gstin ? <span>GSTIN: {BUSINESS.gstin}</span> : null}
          </p>
        </address>
        <p>{t("copyright", { year: new Date().getFullYear(), name: businessName() })}</p>
      </div>
    </footer>
  );
}
