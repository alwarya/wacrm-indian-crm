import type { MetadataRoute } from "next";

import { INDEXABLE_PATHS, SITE_URL } from "@/lib/seo/site";

const PRIORITY: Record<(typeof INDEXABLE_PATHS)[number], number> = {
  "/": 1,
  "/features": 0.8,
  "/pricing": 0.8,
  "/contact": 0.5,
};

/** Only the indexable marketing pages; the app and auth pages are noindex. */
export default function sitemap(): MetadataRoute.Sitemap {
  return INDEXABLE_PATHS.map((path) => ({
    url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
    changeFrequency: "monthly",
    priority: PRIORITY[path],
  }));
}
