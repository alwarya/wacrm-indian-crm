import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { KakajiIntroSection } from "@/components/kakaji/kakaji-intro-section";
import { pageMetadata } from "@/lib/seo/page-metadata";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Seo.kakaji");
  return pageMetadata({
    title: t("title"),
    description: t("description"),
    path: "/kakaji",
  });
}

export default function KakajiPage() {
  return <KakajiIntroSection headingAs="h1" />;
}
