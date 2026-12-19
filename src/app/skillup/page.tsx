import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock, MessageCircle } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { KakajiAvatar } from "@/components/kakaji/kakaji-avatar";
import { SkillUpChatPreview } from "@/components/skillup/skillup-chat-preview";
import { getHeroChatProps, getLessonChatProps } from "@/lib/skillup/chat-data";
import {
  SKILLUP_BRAND_NAME,
  SKILLUP_LESSONS,
  SKILLUP_WHATSAPP_URL,
} from "@/lib/skillup/lessons";
import { ALL_NEW_SERIES } from "@/lib/skillup/series";
import { pageMetadata } from "@/lib/seo/page-metadata";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Seo.skillup");
  return pageMetadata({
    title: t("title"),
    description: t("description"),
    path: "/skillup",
  });
}

const PRIMARY_CTA =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-[15px] font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

const SECONDARY_CTA =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-primary bg-card px-5 py-2.5 text-[15px] font-semibold text-primary transition-colors hover:bg-primary-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export default async function SkillUpPage() {
  const t = await getTranslations("SkillUp");
  const tWa = await getTranslations("skillupWhatsappApi.series");
  const tBroadcast = await getTranslations("skillupBroadcastSales.series");
  const tReminder = await getTranslations("skillupAppointmentReminder.series");
  const tWinback = await getTranslations("skillupWinbackCustomers.series");
  const seriesTranslators = {
    "broadcast-sales": tBroadcast,
    "appointment-reminder": tReminder,
    "winback-customers": tWinback,
  } as const;
  const heroChat = getHeroChatProps((key) => t(key));

  return (
    <div className="space-y-12 sm:space-y-16">
      {/* Header / Hero Section */}
      <section className="rounded-2xl border border-border bg-card p-5 sm:p-10">
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-10">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-primary">
              <BookOpen className="size-3.5" aria-hidden />
              {t("hero.badge")}
            </span>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-[42px] sm:leading-tight">
              {SKILLUP_BRAND_NAME}
            </h1>
            <p className="mt-3 text-lg font-semibold leading-snug text-primary sm:text-xl">
              {t("hero.subtitle")}
            </p>
            <p className="mt-2.5 text-[15px] leading-relaxed text-muted-foreground sm:text-base">
              {t("hero.note")}
            </p>
            <div className="mt-4 rounded-xl border border-border bg-background/60 p-3.5 sm:p-4">
              <div className="flex items-start gap-3">
                <KakajiAvatar pose="namaste" size="sm" />
                <div className="min-w-0 space-y-1.5">
                  <p className="text-sm leading-relaxed text-foreground">
                    {t("hero.introSummary")}
                  </p>
                  <Link
                    href="/kakaji"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span>{t("hero.meetKakaji")}</span>
                    <ArrowRight className="size-3.5" aria-hidden />
                  </Link>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link href="/skillup/lesson-1" className={PRIMARY_CTA}>
                <span>{t("hero.primaryCta")}</span>
                <ArrowRight className="size-4" aria-hidden />
              </Link>
              <a
                href={SKILLUP_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={SECONDARY_CTA}
              >
                <MessageCircle className="size-4" aria-hidden />
                <span>{t("hero.secondaryCta")}</span>
              </a>
            </div>
          </div>

          <SkillUpChatPreview {...heroChat} />
        </div>
      </section>

      {/* New Series: Understanding WhatsApp Business API */}
      <section
        aria-labelledby="wa-api-series-heading"
        className="rounded-2xl border border-primary/30 bg-card p-5 sm:p-8"
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-2xl space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-3 py-1 text-xs font-bold text-primary">
              <BookOpen className="size-3.5" aria-hidden />
              {tWa("badge")}
            </span>
            <h2
              id="wa-api-series-heading"
              className="text-xl font-bold tracking-tight text-foreground sm:text-2xl"
            >
              {tWa("title")}
            </h2>
            <p className="text-sm font-semibold text-primary sm:text-base">
              {tWa("subtitle")}
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
              {tWa("description")}
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs font-semibold text-muted-foreground">
              <span className="rounded-full bg-muted px-2.5 py-1">{tWa("lessonCount")}</span>
              <span className="rounded-full bg-muted px-2.5 py-1">{tWa("duration")}</span>
              <span className="rounded-full bg-muted px-2.5 py-1">{tWa("level")}</span>
            </div>
          </div>
          <Link
            href="/skillup/whatsapp-api/app-limit"
            className={`${PRIMARY_CTA} shrink-0`}
          >
            <span>{tWa("startButton")}</span>
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </section>

      {/* Series 2, 3, 4 */}
      <div className="space-y-4">
        {ALL_NEW_SERIES.map((series) => {
          const ts = seriesTranslators[series.id];
          return (
            <section
              key={series.id}
              aria-labelledby={`${series.id}-series-heading`}
              className="rounded-2xl border border-primary/30 bg-card p-5 sm:p-8"
            >
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="max-w-2xl space-y-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-3 py-1 text-xs font-bold text-primary">
                    <BookOpen className="size-3.5" aria-hidden />
                    {ts("badge")}
                  </span>
                  <h2
                    id={`${series.id}-series-heading`}
                    className="text-xl font-bold tracking-tight text-foreground sm:text-2xl"
                  >
                    {ts("title")}
                  </h2>
                  <p className="text-sm font-semibold text-primary sm:text-base">
                    {ts("subtitle")}
                  </p>
                  <p className="text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                    {ts("description")}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 pt-1 text-xs font-semibold text-muted-foreground">
                    <span className="rounded-full bg-muted px-2.5 py-1">
                      {ts("lessonCount")}
                    </span>
                    <span className="rounded-full bg-muted px-2.5 py-1">
                      {ts("duration")}
                    </span>
                    <span className="rounded-full bg-muted px-2.5 py-1">
                      {ts("level")}
                    </span>
                  </div>
                </div>
                <Link
                  href={`${series.basePath}/${series.firstSlug}`}
                  className={`${PRIMARY_CTA} shrink-0`}
                >
                  <span>{ts("startButton")}</span>
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              </div>
            </section>
          );
        })}
      </div>

      {/* 5 Lesson Cards */}
      <section aria-labelledby="lessons-heading" className="space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="lessons-heading"
            className="text-xl font-bold tracking-tight text-foreground sm:text-2xl"
          >
            {t("listHeading")}
          </h2>
          <span className="text-sm font-medium text-muted-foreground">
            {t("lessonCount")}
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SKILLUP_LESSONS.map((lesson) => (
            <article
              key={lesson.slug}
              className="flex min-w-0 flex-col justify-between rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/40"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-7 items-center rounded-full bg-primary-soft px-2.5 text-xs font-bold text-primary">
                    {t("lessonLabel", { number: lesson.number })}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground">
                    <Clock className="size-3.5" aria-hidden />
                    {t("readTime")}
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-bold leading-snug text-foreground">
                  {t(`lessons.${lesson.key}.title`)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {t(`lessons.${lesson.key}.benefit`)}
                </p>
                <div className="mt-4">
                  <SkillUpChatPreview {...getLessonChatProps(lesson.key, (key) => t(key), true)} />
                </div>
              </div>

              <div className="mt-5 pt-2">
                <Link
                  href={`/skillup/${lesson.slug}`}
                  className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-lg border border-primary bg-card px-4 text-sm font-semibold text-primary transition-colors hover:bg-primary-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span>{t("readButton")}</span>
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Bottom CTA Section */}
      <section className="rounded-2xl border border-border bg-card p-6 sm:p-10">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
            <KakajiAvatar pose="happy" size="xl" />
            <div className="max-w-xl">
              <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                {t("bottom.headline")}
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground sm:text-base">
                {t("bottom.copy")}
              </p>
            </div>
          </div>
          <a
            href={SKILLUP_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`${PRIMARY_CTA} shrink-0`}
          >
            <MessageCircle className="size-4" aria-hidden />
            <span>{t("bottom.cta")}</span>
          </a>
        </div>
      </section>
    </div>
  );
}
