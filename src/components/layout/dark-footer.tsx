import Link from "next/link";
import { getTranslations } from "next-intl/server";

import { LEGAL_PAGES } from "@/components/legal/legal-links";
import { BUSINESS, businessName } from "@/lib/legal/business";

/**
 * Single dark-green site footer used on the landing page and /skillup.
 * Combines the FolloUp wordmark, all public & policy links, KYC business
 * details (address, phone, email), and copyright in one footer.
 */
export async function DarkFooter({
  bottomSpaceForWa = false,
}: {
  bottomSpaceForWa?: boolean;
}) {
  const tNav = await getTranslations("Legal.nav");
  const tFooter = await getTranslations("Legal.footer");
  const phoneHref = `tel:${BUSINESS.supportPhone.replace(/\s/g, "")}`;

  return (
    <footer
      className={`bg-[#023d39] text-[#CFE3D8] ${
        bottomSpaceForWa ? "pt-10 pb-24 lg:pb-8" : "py-10"
      }`}
    >
      <div className="mx-auto max-w-5xl space-y-5 px-4 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/"
            aria-label={BUSINESS.brandName}
            className="inline-flex w-fit items-center text-[22px] font-extrabold tracking-tight text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            Follo<span className="text-[#f59e0b]">Up</span>
          </Link>

          <nav aria-label={tNav("label")}>
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px]">
              {LEGAL_PAGES.map((page) => (
                <li key={page}>
                  <Link
                    href={`/${page}`}
                    className="text-[#CFE3D8] transition-colors hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                  >
                    {tNav(page)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="border-t border-white/15 pt-5 text-center space-y-2">
          <p className="text-sm font-medium text-white">
            {tFooter("madeInNagpur")}
          </p>

          <address className="space-y-1 text-xs leading-relaxed text-[#CFE3D8]/85 not-italic">
            <p className="font-semibold text-white/95">{businessName()}</p>
            {BUSINESS.address ? <p>{BUSINESS.address}</p> : null}
            <p className="flex flex-wrap justify-center gap-x-4 gap-y-1">
              {BUSINESS.supportPhone ? (
                <span>
                  {tFooter("phone")}:{" "}
                  <a href={phoneHref} className="text-white underline-offset-2 hover:underline">
                    {BUSINESS.supportPhone}
                  </a>
                </span>
              ) : null}
              {BUSINESS.supportEmail ? (
                <span>
                  {tFooter("email")}:{" "}
                  <a
                    href={`mailto:${BUSINESS.supportEmail}`}
                    className="text-white underline-offset-2 hover:underline"
                  >
                    {BUSINESS.supportEmail}
                  </a>
                </span>
              ) : null}
              {BUSINESS.gstin ? <span>GSTIN: {BUSINESS.gstin}</span> : null}
            </p>
          </address>

          <p className="text-xs text-[#CFE3D8]/75">
            {tFooter("copyright", {
              year: new Date().getFullYear(),
              name: businessName(),
            })}
          </p>
        </div>
      </div>
    </footer>
  );
}
