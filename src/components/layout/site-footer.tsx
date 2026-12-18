import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { BrandLogo } from "@/components/brand/brand-logo";
import { BUSINESS, businessName } from "@/lib/legal/business";
import { whatsappUrl } from "@/lib/seo/site";

/**
 * Single unified site footer (Zerodha-style 5-column layout) using FolloUp's
 * original light surface (#ffffff), #086054 BrandLogo, #0b5d4f primary hover,
 * and Inter/Noto Sans Devanagari font stack.
 */
export async function SiteFooter({
  bottomSpaceForWa = false,
}: {
  bottomSpaceForWa?: boolean;
}) {
  const tNav = await getTranslations("Legal.nav");
  const tFoot = await getTranslations("Legal.footer");
  const tSite = await getTranslations("SiteFooter");
  const phoneHref = `tel:${BUSINESS.supportPhone.replace(/\s/g, "")}`;
  const waHref = whatsappUrl();

  const linkClass =
    "text-sm text-[#4a5f55] transition-colors hover:text-[#0b5d4f] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b5d4f]";

  return (
    <footer
      className={`border-t border-[#e2e8f0] bg-white font-sans text-[#162d28] ${
        bottomSpaceForWa ? "pt-12 pb-24 lg:pb-10" : "py-12"
      }`}
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 min-[420px]:grid-cols-2 lg:grid-cols-[1.6fr_repeat(4,minmax(0,1fr))]">
          {/* Left column: BrandLogo, KYC address/phone/email, WhatsApp */}
          <div className="space-y-3 min-[420px]:col-span-2 lg:col-span-1">
            <Link
              href="/"
              aria-label={BUSINESS.brandName}
              className="inline-block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b5d4f]"
            >
              <BrandLogo className="h-8" alt={BUSINESS.brandName} />
            </Link>

            <address className="space-y-1 text-xs leading-relaxed text-[#4a5f55] not-italic">
              {BUSINESS.address ? <p>{BUSINESS.address}</p> : null}
              {BUSINESS.supportPhone ? (
                <p>
                  {tFoot("phone")}:{" "}
                  <a href={phoneHref} className="font-medium text-[#162d28] hover:text-[#0b5d4f] hover:underline">
                    {BUSINESS.supportPhone}
                  </a>
                </p>
              ) : null}
              {BUSINESS.supportEmail ? (
                <p>
                  {tFoot("email")}:{" "}
                  <a
                    href={`mailto:${BUSINESS.supportEmail}`}
                    className="font-medium text-[#162d28] hover:text-[#0b5d4f] hover:underline"
                  >
                    {BUSINESS.supportEmail}
                  </a>
                </p>
              ) : null}
            </address>

            <div className="pt-1">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={tSite("whatsappLabel")}
                className="inline-flex size-9 items-center justify-center rounded-full border border-[#e2e8f0] bg-[#eaf4f1] text-[#0b5d4f] transition-colors hover:bg-[#cfe6dc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b5d4f]"
              >
                <MessageCircle className="size-4" aria-hidden />
              </a>
            </div>
          </div>

          {/* Column 1: Product */}
          <div className="space-y-3">
            <h2 className="text-sm font-bold text-[#162d28]">{tSite("product")}</h2>
            <ul className="space-y-2">
              <li>
                <Link href="/features" className={linkClass}>
                  {tNav("features")}
                </Link>
              </li>
              <li>
                <Link href="/pricing" className={linkClass}>
                  {tNav("pricing")}
                </Link>
              </li>
              <li>
                <Link href="/invite" className={linkClass}>
                  {tSite("referral")}
                </Link>
              </li>
              <li>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  {tSite("whatsappDemo")}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2: Seekho */}
          <div className="space-y-3">
            <h2 className="text-sm font-bold text-[#162d28]">{tSite("seekho")}</h2>
            <ul className="space-y-2">
              <li>
                <Link href="/skillup" className={linkClass}>
                  {tNav("skillup")}
                </Link>
              </li>
              <li>
                <Link href="/blog" className={linkClass}>
                  {tNav("blog")}
                </Link>
              </li>
              <li>
                <Link href="/skillup/lesson-1" className={linkClass}>
                  {tSite("lesson1")}
                </Link>
              </li>
              <li>
                <Link href="/skillup/lesson-2" className={linkClass}>
                  {tSite("lesson2")}
                </Link>
              </li>
              <li>
                <Link href="/skillup/lesson-3" className={linkClass}>
                  {tSite("lesson3")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div className="space-y-3">
            <h2 className="text-sm font-bold text-[#162d28]">{tSite("company")}</h2>
            <ul className="space-y-2">
              <li>
                <Link href="/contact" className={linkClass}>
                  {tNav("contact")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Legal */}
          <div className="space-y-3">
            <h2 className="text-sm font-bold text-[#162d28]">{tSite("legal")}</h2>
            <ul className="space-y-2">
              <li>
                <Link href="/terms" className={linkClass}>
                  {tNav("terms")}
                </Link>
              </li>
              <li>
                <Link href="/privacy" className={linkClass}>
                  {tNav("privacy")}
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className={linkClass}>
                  {tNav("refund-policy")}
                </Link>
              </li>
              <li>
                <Link href="/data-deletion" className={linkClass}>
                  {tNav("data-deletion")}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col gap-2 border-t border-[#e2e8f0] pt-6 text-xs text-[#4a5f55] sm:flex-row sm:items-center sm:justify-between">
          <p>
            {tFoot("copyright", {
              year: new Date().getFullYear(),
              name: businessName(),
            })}
          </p>
          <p className="font-medium text-[#162d28]">{tSite("madeInNagpur")}</p>
        </div>
      </div>
    </footer>
  );
}
