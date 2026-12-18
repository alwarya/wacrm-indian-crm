import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, MessageCircle } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { KakajiAvatar } from "@/components/kakaji/kakaji-avatar";
import { CopyTemplateBox } from "@/components/skillup/copy-template-box";
import { SkillUpChatPreview } from "@/components/skillup/skillup-chat-preview";
import { getLessonChatProps } from "@/lib/skillup/chat-data";
import {
  getSkillUpLesson,
  SKILLUP_BRAND_NAME,
  SKILLUP_SLUGS,
  SKILLUP_WHATSAPP_URL,
} from "@/lib/skillup/lessons";
import { pageMetadata } from "@/lib/seo/page-metadata";

export function generateStaticParams() {
  return SKILLUP_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lesson = getSkillUpLesson(slug);
  if (!lesson) return {};

  const t = await getTranslations("SkillUp");
  const title = t(`lessons.${lesson.key}.title`);
  const benefit = t(`lessons.${lesson.key}.benefit`);

  return pageMetadata({
    title: `${title} — ${SKILLUP_BRAND_NAME}`,
    description: benefit,
    path: `/skillup/${lesson.slug}`,
  });
}

export default async function SkillUpLessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = getSkillUpLesson(slug);
  if (!lesson) notFound();

  const t = await getTranslations("SkillUp");
  const prefix = `lessons.${lesson.key}` as const;

  const paragraphs = [
    t(`${prefix}.p1`),
    t(`${prefix}.p2`),
    t(`${prefix}.p3`),
    t(`${prefix}.p4`),
  ];

  const bullets = [
    t(`${prefix}.b1`),
    t(`${prefix}.b2`),
    t(`${prefix}.b3`),
    t(`${prefix}.b4`),
  ];

  return (
    <article className="mx-auto max-w-3xl space-y-8">
      <div>
        <Link
          href="/skillup"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ArrowLeft className="size-4" aria-hidden />
          <span>{t("backToAll")}</span>
        </Link>

        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <span className="inline-flex h-7 items-center rounded-full bg-primary-soft px-3 text-xs font-bold text-primary">
            {t("lessonOfTotal", { number: lesson.number, total: 5 })}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground">
            <Clock className="size-3.5" aria-hidden />
            {t("readTime")}
          </span>
        </div>

        <h1 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">
          {t(`${prefix}.title`)}
        </h1>
        <p className="mt-2 text-base font-medium text-primary sm:text-lg">
          {t(`${prefix}.benefit`)}
        </p>
      </div>

      {/* Lesson Chat Preview */}
      <SkillUpChatPreview {...getLessonChatProps(lesson.key, (key) => t(key), false)} />

      {/* Lesson Body */}
      <div className="space-y-4 rounded-2xl border border-border bg-card p-5 sm:p-8">
        {paragraphs.map((text, idx) => (
          <p
            key={idx}
            className="text-[15px] leading-relaxed text-foreground sm:text-base"
          >
            {text}
          </p>
        ))}

        <div className="mt-6 border-t border-border pt-5">
          <h2 className="flex items-center gap-2.5 text-base font-bold text-foreground sm:text-lg">
            <KakajiAvatar pose="thumbsup" size="sm" />
            <span>{t("keyPointsHeading")}</span>
          </h2>
          <ul className="mt-3 space-y-2.5">
            {bullets.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-[15px] leading-relaxed text-foreground"
              >
                <CheckCircle2
                  className="mt-0.5 size-4 shrink-0 text-primary"
                  aria-hidden
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Ready-to-copy WhatsApp Template */}
      <section aria-labelledby="template-heading" className="space-y-3">
        <h2
          id="template-heading"
          className="text-lg font-bold text-foreground sm:text-xl"
        >
          {t("templateHeading")}
        </h2>
        <CopyTemplateBox
          label={t("templateLabel")}
          template={String(t.raw(`${prefix}.template`))}
          copyLabel={t("copyButton")}
          copiedLabel={t("copiedButton")}
        />
      </section>

      {/* Bottom CTAs */}
      <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <a
          href={SKILLUP_WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-[15px] font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <MessageCircle className="size-4" aria-hidden />
          <span>{t("useTemplateCta")}</span>
        </a>

        {lesson.nextSlug ? (
          <Link
            href={`/skillup/${lesson.nextSlug}`}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-primary bg-card px-5 py-2.5 text-[15px] font-semibold text-primary transition-colors hover:bg-primary-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span>{t("nextLesson")}</span>
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        ) : (
          <Link
            href="/skillup"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-primary bg-card px-5 py-2.5 text-[15px] font-semibold text-primary transition-colors hover:bg-primary-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span>{t("backToAll")}</span>
          </Link>
        )}
      </div>
    </article>
  );
}
