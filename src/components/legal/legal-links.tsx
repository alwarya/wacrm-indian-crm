import Link from "next/link";
import { getTranslations } from "next-intl/server";

export const LEGAL_PAGES = ["features", "pricing", "blog", "skillup", "terms", "privacy", "refund-policy", "data-deletion", "contact"] as const;

/** Footer links to the public pages: features, pricing, the blog and the policies. */
export async function LegalLinks({ className }: { className?: string }) {
  const t = await getTranslations("Legal.nav");
  return (
    <nav aria-label={t("label")} className={className}>
      <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[13px] text-muted-foreground">
        {LEGAL_PAGES.map((page) => (
          <li key={page}>
            <Link href={`/${page}`} className="hover:text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              {t(page)}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
