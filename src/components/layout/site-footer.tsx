import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { BrandLogo } from "@/components/brand/brand-logo";
import { BUSINESS, businessName } from "@/lib/legal/business";
import { whatsappUrl } from "@/lib/seo/site";

/**
 * Single unified site footer modeled on Zerodha's airy 5-column layout
 * (#fbfbfb surface, 1px #eee borders, 18px medium headings, 14px links,
 * copyright + icon in left column) using FolloUp's #086054 logo and
 * #0b5d4f hover color.
 */
export async function SiteFooter({
  bottomSpaceForWa = false,
}: {
  bottomSpaceForWa?: boolean;
}) {
  const tNav = await getTranslations("Legal.nav");
  const tFoot = await getTranslations("Legal.footer");
  const tSite = await getTranslations("SiteFooter");
  const waHref = whatsappUrl();

  const linkClass =
    "text-[14px] font-normal leading-7 text-[#666] transition-colors hover:text-[#0b5d4f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b5d4f]";
  const headingClass =
    "mb-2.5 text-[18px] font-medium leading-9 text-[#162d28]";

  return (
    <footer
      className={`border-t border-[#eee] bg-[#fbfbfb] font-sans text-[#162d28] ${
        bottomSpaceForWa ? "pt-10 pb-24 lg:pb-8" : "pt-10 pb-8"
      }`}
    >
      <div className="mx-auto max-w-[1100px] px-5">
        <div className="grid grid-cols-1 gap-8 min-[420px]:grid-cols-2 lg:grid-cols-[240px_repeat(4,minmax(0,1fr))] lg:gap-10">
          {/* Left column: BrandLogo, copyright, divider, WhatsApp */}
          <div className="min-[420px]:col-span-2 lg:col-span-1">
            <Link
              href="/"
              aria-label={BUSINESS.brandName}
              className="inline-block py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b5d4f]"
            >
              <BrandLogo className="h-7" alt={BUSINESS.brandName} />
            </Link>

            <p className="mt-3 text-[12.8px] leading-relaxed text-[#666]">
              {tFoot("copyright", {
                year: new Date().getFullYear(),
                name: businessName(),
              })}
            </p>

            <hr className="my-4 border-0 border-t border-[#eee]" />

            <div className="flex items-center gap-3">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={tSite("whatsappLabel")}
                className="inline-flex size-8 items-center justify-center rounded-full text-[#666] transition-colors hover:bg-[#eaf4f1] hover:text-[#0b5d4f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b5d4f]"
              >
                <MessageCircle className="size-5" aria-hidden />
              </a>
            </div>
          </div>

          {/* Column 1: Product */}
          <div>
            <h2 className={headingClass}>{tSite("product")}</h2>
            <ul className="space-y-1.5">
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
          <div>
            <h2 className={headingClass}>{tSite("seekho")}</h2>
            <ul className="space-y-1.5">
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
          <div>
            <h2 className={headingClass}>{tSite("company")}</h2>
            <ul className="space-y-1.5">
              <li>
                <Link href="/contact" className={linkClass}>
                  {tNav("contact")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Legal */}
          <div>
            <h2 className={headingClass}>{tSite("legal")}</h2>
            <ul className="space-y-1.5">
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
        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-[#eee] pt-5 text-[12px] text-[#666] sm:flex-row">
          <p>{tSite("madeInNagpur")}</p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-[#9b9b9b]">
            <Link href="/terms" className="hover:text-[#0b5d4f]">
              {tNav("terms")}
            </Link>
            <Link href="/privacy" className="hover:text-[#0b5d4f]">
              {tNav("privacy")}
            </Link>
            <Link href="/sitemap.xml" className="hover:text-[#0b5d4f]">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
