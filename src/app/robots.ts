import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/seo/site";

/**
 * Only the API is blocked. The logged-in app (/dashboard, /inbox, …),
 * /login and /signup are noindex through their meta tags and an
 * X-Robots-Tag header (next.config.ts). A robots.txt Disallow would stop
 * crawlers from ever seeing that noindex, so those paths stay crawlable.
 */
const PRIVATE = ["/api/", "/auth/"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "Googlebot", allow: "/", disallow: PRIVATE },
      { userAgent: "Bingbot", allow: "/", disallow: PRIVATE },
      { userAgent: "*", allow: "/", disallow: PRIVATE },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
