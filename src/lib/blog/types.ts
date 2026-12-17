/**
 * One blog post on folloup.in/blog. Posts live as small TypeScript files
 * in src/content/blog/ (see the README there) so they ship with the
 * build and are type-checked like the rest of the site.
 */
export type BlogPost = {
  /** Web address after /blog/: lowercase words joined by hyphens. */
  slug: string;
  /** The heading on the page (H1). */
  title: string;
  /**
   * The title Google shows, about 50 to 60 characters, with the main
   * search phrase near the start. Falls back to `title`.
   */
  seoTitle?: string;
  /** Meta description and the summary on the blog index, about 150 characters. */
  description: string;
  /**
   * Day the post goes live, YYYY-MM-DD (India time). A post with a date
   * in the future stays hidden (404, not listed, not in the sitemap)
   * until that day, so a post can be merged ahead of its slot.
   */
  publishedAt: string;
  /** Day of the last real edit, YYYY-MM-DD. Shown as "Updated" and sent to Google. */
  updatedAt?: string;
  /** Byline. Defaults to the FolloUp team. */
  author?: string;
  /** Search phrases the post is written for (schema.org keywords). */
  keywords: string[];
  /** BCP 47 language of the post text. Defaults to "en-IN". */
  language?: string;
  /**
   * The article in simple Markdown: "## " and "### " headings, "- " and
   * "1. " lists, "> " quotes, **bold** and [links](/pricing). A blank
   * line starts a new paragraph. Don't repeat the title as "# ".
   */
  body: string;
};
