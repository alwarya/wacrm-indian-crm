import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { getFormatter, getLocale, getTranslations } from "next-intl/server";

import { MarkdownBody } from "@/components/blog/markdown-body";
import { findPublishedPost, publishedPosts } from "@/content/blog";
import { postDate, postDateIso } from "@/lib/blog/dates";
import { readingMinutes, wordCount } from "@/lib/blog/markdown";
import { BUSINESS } from "@/lib/legal/business";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { jsonLd, SITE_URL } from "@/lib/seo/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = findPublishedPost((await params).slug);
  if (!post) return { title: "Not found", robots: { index: false } };
  return pageMetadata({
    title: post.seoTitle ?? post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    article: {
      publishedTime: postDateIso(post.publishedAt),
      ...(post.updatedAt ? { modifiedTime: postDateIso(post.updatedAt) } : {}),
      authors: [post.author ?? BUSINESS.brandName],
      tags: post.keywords,
    },
  });
}

const CTA =
  "inline-flex h-11 items-center justify-center rounded-lg px-5 text-[15px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

/** One blog post, with a demo / pricing call to action and links to other posts. */
export default async function BlogPostPage({ params }: Props) {
  const post = findPublishedPost((await params).slug);
  if (!post) notFound();

  const t = await getTranslations("Blog");
  const tNav = await getTranslations("Legal.nav");
  const format = await getFormatter();
  const locale = await getLocale();
  const url = `${SITE_URL}/blog/${post.slug}`;
  const language = post.language ?? "en-IN";
  const others = publishedPosts().filter((p) => p.slug !== post.slug).slice(0, 3);
  const showDate = (day: string) =>
    format.dateTime(postDate(day), { dateStyle: "long", timeZone: "Asia/Kolkata" });

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#post`,
        headline: post.seoTitle ?? post.title,
        name: post.title,
        description: post.description,
        url,
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        datePublished: postDateIso(post.publishedAt),
        dateModified: postDateIso(post.updatedAt ?? post.publishedAt),
        inLanguage: language,
        keywords: post.keywords.join(", "),
        wordCount: wordCount(post.body),
        image: `${SITE_URL}/opengraph-image`,
        author: post.author
          ? { "@type": "Person", name: post.author }
          : { "@type": "Organization", name: BUSINESS.brandName, url: SITE_URL },
        publisher: {
          "@type": "Organization",
          name: BUSINESS.brandName,
          url: SITE_URL,
          logo: { "@type": "ImageObject", url: `${SITE_URL}/brand/folloup-logo-square-512.png` },
        },
        isPartOf: { "@type": "Blog", "@id": `${SITE_URL}/blog#blog`, url: `${SITE_URL}/blog` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: t("home"), item: SITE_URL },
          { "@type": "ListItem", position: 2, name: tNav("blog"), item: `${SITE_URL}/blog` },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
        ],
      },
    ],
  };

  return (
    <div className="mx-auto max-w-3xl">
      <nav aria-label={t("breadcrumbLabel")} className="text-[13px] text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link href="/" className="hover:text-primary hover:underline">{t("home")}</Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link href="/blog" className="hover:text-primary hover:underline">{tNav("blog")}</Link>
          </li>
        </ol>
      </nav>

      {!locale.startsWith("en") && !language.startsWith(locale) ? (
        <p className="mt-4 rounded-lg bg-primary-soft px-4 py-2 text-[13px] text-foreground">{t("englishOnly")}</p>
      ) : null}

      <article lang={language} className="mt-6">
        <header>
          <h1 className="text-[28px] font-bold leading-tight text-foreground sm:text-[36px]">{post.title}</h1>
          <p className="mt-4 flex flex-wrap gap-x-2 gap-y-1 text-[14px] text-muted-foreground">
            <span>{t("by", { author: post.author ?? t("team") })}</span>
            <span aria-hidden>·</span>
            <time dateTime={post.publishedAt}>{t("published", { date: showDate(post.publishedAt) })}</time>
            {post.updatedAt ? (
              <>
                <span aria-hidden>·</span>
                <time dateTime={post.updatedAt}>{t("updated", { date: showDate(post.updatedAt) })}</time>
              </>
            ) : null}
            <span aria-hidden>·</span>
            <span>{t("minutesRead", { minutes: readingMinutes(post.body) })}</span>
          </p>
        </header>

        <div className="mt-6">
          <MarkdownBody source={post.body} />
        </div>
      </article>

      <section className="mt-12 rounded-2xl border border-border bg-primary-soft p-8 text-center">
        <h2 className="text-2xl font-bold text-foreground">{t("cta.title")}</h2>
        <p className="mx-auto mt-2 max-w-xl text-[15px] text-muted-foreground">{t("cta.subtitle")}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/#demo" className={`${CTA} bg-primary text-primary-foreground hover:bg-primary-hover`}>
            {t("cta.demo")}
          </Link>
          <Link href="/pricing" className={`${CTA} border border-primary bg-card text-primary hover:bg-card/70`}>
            {t("cta.pricing")}
          </Link>
        </div>
      </section>

      {others.length ? (
        <section className="mt-12">
          <h2 className="text-xl font-bold text-foreground">{t("more")}</h2>
          <ul className="mt-4 space-y-3">
            {others.map((p) => (
              <li key={p.slug} lang={p.language ?? "en-IN"}>
                <Link href={`/blog/${p.slug}`} className="text-[16px] font-semibold text-primary hover:underline">
                  {p.title}
                </Link>
                <p className="mt-0.5 text-sm text-muted-foreground">{p.description}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <p className="mt-10">
        <Link href="/blog" className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-primary hover:underline">
          {t("allPosts")}
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </p>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} />
    </div>
  );
}
