import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFormatter, getTranslations } from "next-intl/server";

import { publishedPosts } from "@/content/blog";
import { BUSINESS } from "@/lib/legal/business";
import { postDate } from "@/lib/blog/dates";
import { readingMinutes } from "@/lib/blog/markdown";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { jsonLd, SITE_URL } from "@/lib/seo/site";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Seo.blog");
  return pageMetadata({ title: t("title"), description: t("description"), path: "/blog" });
}

/** The blog index: every live post, newest first. */
export default async function BlogIndexPage() {
  const t = await getTranslations("Blog");
  const tNav = await getTranslations("Legal.nav");
  const format = await getFormatter();
  const posts = publishedPosts();

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": `${SITE_URL}/blog#blog`,
        name: t("title"),
        description: t("subtitle"),
        url: `${SITE_URL}/blog`,
        inLanguage: "en-IN",
        publisher: { "@type": "Organization", name: BUSINESS.brandName, url: SITE_URL },
        blogPost: posts.map((p) => ({
          "@type": "BlogPosting",
          headline: p.title,
          description: p.description,
          url: `${SITE_URL}/blog/${p.slug}`,
          datePublished: p.publishedAt,
          dateModified: p.updatedAt ?? p.publishedAt,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: t("home"), item: SITE_URL },
          { "@type": "ListItem", position: 2, name: tNav("blog"), item: `${SITE_URL}/blog` },
        ],
      },
    ],
  };

  return (
    <div className="mx-auto max-w-3xl">
      <header className="text-center">
        <h1 className="text-[28px] font-bold leading-tight text-foreground sm:text-[34px]">{t("title")}</h1>
        <p className="mx-auto mt-2 max-w-2xl text-[16px] text-muted-foreground">{t("subtitle")}</p>
      </header>

      {posts.length ? (
        <ul className="mt-10 space-y-5">
          {posts.map((post) => (
            <li
              key={post.slug}
              className="relative rounded-2xl border border-border bg-card p-6 shadow-[0_1px_3px_rgba(3,62,46,0.06),0_4px_16px_rgba(3,62,46,0.05)] focus-within:ring-2 focus-within:ring-ring"
            >
              <article lang={post.language ?? "en-IN"}>
                <p className="text-[13px] text-muted-foreground">
                  <time dateTime={post.publishedAt}>{format.dateTime(postDate(post.publishedAt), { dateStyle: "long", timeZone: "Asia/Kolkata" })}</time>
                  {" · "}
                  {t("minutesRead", { minutes: readingMinutes(post.body) })}
                </p>
                <h2 className="mt-2 text-xl font-bold leading-snug text-foreground">
                  <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 after:rounded-2xl hover:text-primary focus-visible:outline-none">
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{post.description}</p>
                <p aria-hidden className="mt-4 inline-flex items-center gap-1.5 text-[15px] font-semibold text-primary">
                  {t("readMore")}
                  <ArrowRight className="size-4" />
                </p>
              </article>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-10 rounded-2xl border border-dashed border-border bg-card p-8 text-center text-[15px] text-muted-foreground">
          {t("empty")}
        </p>
      )}

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} />
    </div>
  );
}
