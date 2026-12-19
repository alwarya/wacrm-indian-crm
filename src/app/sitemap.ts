import type { MetadataRoute } from "next";

import { publishedPosts } from "@/content/blog";
import { BUSINESS } from "@/lib/legal/business";
import { INDEXABLE_PATHS, POLICY_PATHS, SITE_URL } from "@/lib/seo/site";

const PRIORITY: Record<(typeof INDEXABLE_PATHS)[number], number> = {
  "/": 1,
  "/features": 0.8,
  "/pricing": 0.8,
  "/blog": 0.7,
  "/kakaji": 0.8,
  "/skillup": 0.8,
  "/skillup/lesson-1": 0.7,
  "/skillup/lesson-2": 0.7,
  "/skillup/lesson-3": 0.7,
  "/skillup/lesson-4": 0.7,
  "/skillup/lesson-5": 0.7,
  "/skillup/whatsapp-api/app-limit": 0.7,
  "/skillup/whatsapp-api/api-vs-app": 0.7,
  "/skillup/whatsapp-api/messaging-limit": 0.7,
  "/skillup/whatsapp-api/why-verification": 0.7,
  "/skillup/whatsapp-api/meta-charges": 0.7,
  "/skillup/whatsapp-api/app-or-api": 0.7,
  "/contact": 0.5,
  "/terms": 0.3,
  "/privacy": 0.3,
  "/refund-policy": 0.3,
  "/data-deletion": 0.2,
};

const isPolicy = (path: string) => (POLICY_PATHS as readonly string[]).includes(path);

/**
 * Rebuilt every hour, so a blog post dated today joins the sitemap on
 * its day without a new deploy.
 */
export const revalidate = 3600;

/**
 * Every indexable public page; the app and auth pages are noindex.
 * lastmod: policy pages use the date the policies last changed; blog
 * posts use their own published or updated date; the other marketing
 * pages use the deploy (build) time, since their copy ships with each
 * release.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const built = new Date();
  const pages: MetadataRoute.Sitemap = INDEXABLE_PATHS.map((path) => ({
    url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
    lastModified: isPolicy(path) ? new Date(BUSINESS.policiesUpdated) : built,
    changeFrequency: isPolicy(path) ? "yearly" : "weekly",
    priority: PRIORITY[path],
  }));
  const posts: MetadataRoute.Sitemap = publishedPosts().map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt ?? post.publishedAt),
    changeFrequency: "monthly",
    priority: 0.6,
  }));
  return [...pages, ...posts];
}
