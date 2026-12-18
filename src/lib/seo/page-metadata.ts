import type { Metadata } from "next";

// The share card from src/app/opengraph-image.tsx. Listed explicitly
// because a page that sets openGraph replaces the inherited image.
const SHARE_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "FolloUp: WhatsApp CRM for Indian businesses",
};

/**
 * Metadata for an indexable public page: an exact title (no "— FolloUp"
 * template), description, canonical URL, and matching Open Graph and
 * Twitter tags. Open Graph is replaced, not merged, by Next when a page
 * sets it, so every field is filled here.
 */
export function pageMetadata({
  title,
  description,
  path,
  article,
}: {
  title: string;
  description: string;
  path: string;
  /** For a blog post: Open Graph type "article" with its dates and author. */
  article?: { publishedTime: string; modifiedTime?: string; authors?: string[]; tags?: string[] };
}): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      ...(article ? { type: "article" as const, ...article } : { type: "website" as const }),
      siteName: "FolloUp",
      locale: "en_IN",
      url: path,
      title,
      description,
      images: [SHARE_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [SHARE_IMAGE.url],
    },
  };
}
