import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  MessageCircle,
} from "lucide-react";
import { getTranslations } from "next-intl/server";

import { KakajiAvatar } from "@/components/kakaji/kakaji-avatar";
import { LessonQuiz } from "@/components/skillup/lesson-quiz";
import {
  SERIES_CONTACT_URL,
  type SeriesLessonMeta,
  type SkillUpSeriesConfig,
} from "@/lib/skillup/series";

const PRIMARY_CTA =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-[15px] font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

const SECONDARY_CTA =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-primary bg-card px-5 py-2.5 text-[15px] font-semibold text-primary transition-colors hover:bg-primary-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

/**
 * Shared lesson layout for Broadcast Sales, Appointment Reminder, and Winback series.
 * Reuses existing KakajiAvatar, LessonQuiz, progress bar, and green Kakaji Tip box
 * with zero hardcoded user-facing strings.
 */
export async function SeriesLessonView({
  series,
  lesson,
}: {
  series: SkillUpSeriesConfig;
  lesson: SeriesLessonMeta;
}) {
  const t = await getTranslations(series.namespace);
  const k = lesson.key;
  const total = series.lessons.length;
  const progressPct = Math.round((lesson.number / total) * 100);

  return (
    <article className="mx-auto max-w-3xl space-y-6 sm:space-y-8">
      {/* Header + Progress */}
      <div className="space-y-4">
        <Link
          href="/skillup"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ArrowLeft className="size-4" aria-hidden />
          <span>{t("common.backToSkillup")}</span>
        </Link>

        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
            <span className="inline-flex h-7 items-center rounded-full bg-primary-soft px-3 text-primary">
              {t("common.lessonOfTotal", { number: lesson.number, total })}
            </span>
            <span className="inline-flex items-center gap-1 text-muted-foreground">
              <Clock className="size-3.5" aria-hidden />
              {t("common.readTime")}
            </span>
          </div>
          <div
            role="progressbar"
            aria-valuenow={lesson.number}
            aria-valuemin={1}
            aria-valuemax={total}
            className="h-2 w-full overflow-hidden rounded-full bg-muted"
          >
            <div
              className="h-full rounded-full bg-primary transition-all"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <h1 className="text-2xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">
          {t(`${k}.title`)}
        </h1>
        <p className="text-[15px] leading-relaxed text-muted-foreground sm:text-base">
          {t(`${k}.intro`)}
        </p>
      </div>

      {/* Lesson Body */}
      <div className="space-y-6 rounded-2xl border border-border bg-card p-5 sm:p-8">
        <ul className="space-y-2.5">
          {lesson.pointKeys.map((p) => (
            <li
              key={p}
              className="flex items-start gap-2.5 text-[15px] leading-relaxed text-foreground"
            >
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
              <span>{t(`${k}.points.${p}`)}</span>
            </li>
          ))}
        </ul>

        {lesson.hasExampleBox ? (
          <div className="rounded-xl border border-primary/20 bg-primary-soft/50 p-4 sm:p-5">
            <p className="text-sm font-bold text-primary">{t(`${k}.exampleTitle`)}</p>
            <p className="mt-1.5 text-[15px] leading-relaxed text-foreground">
              {t(`${k}.exampleBody`)}
            </p>
            <p className="mt-1.5 text-[15px] font-semibold leading-relaxed text-foreground">
              {t(`${k}.exampleNote`)}
            </p>
          </div>
        ) : null}

        {lesson.hasFlowBox ? (
          <div className="rounded-xl border border-border bg-background/60 p-4 sm:p-5">
            <p className="text-sm font-bold text-foreground">{t(`${k}.flowTitle`)}</p>
            <ol className="mt-3 grid gap-2 sm:grid-cols-2">
              {(["s1", "s2", "s3", "s4"] as const).map((step, idx) => (
                <li
                  key={step}
                  className="flex items-start gap-2.5 rounded-lg border border-border bg-card p-3 text-sm text-foreground"
                >
                  <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                    {idx + 1}
                  </span>
                  <span className="leading-snug">{t(`${k}.flow.${step}`)}</span>
                </li>
              ))}
            </ol>
          </div>
        ) : null}

        {/* Internal links */}
        {lesson.hasPricingLink || lesson.crossLinkHref || lesson.isLast ? (
          <div className="flex flex-wrap gap-3 pt-1">
            {lesson.isLast ? (
              <a
                href={SERIES_CONTACT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={PRIMARY_CTA}
              >
                <MessageCircle className="size-4" aria-hidden />
                <span>{t("common.finalCta")}</span>
              </a>
            ) : null}
            {lesson.hasPricingLink ? (
              <Link href="/pricing" className={SECONDARY_CTA}>
                <span>{t("common.seePricing")}</span>
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            ) : null}
            {lesson.crossLinkHref ? (
              <Link href={lesson.crossLinkHref} className={SECONDARY_CTA}>
                <span>{t(`${k}.crossLinkLabel`)}</span>
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            ) : null}
          </div>
        ) : null}
      </div>

      {/* Green Kakaji Tip Box */}
      <div className="flex items-start gap-4 rounded-2xl border border-primary/30 bg-primary-soft p-5">
        <KakajiAvatar pose="thumbsup" size="md" />
        <div className="min-w-0">
          <p className="text-sm font-bold text-primary">{t("common.kakajiTip")}</p>
          <p className="mt-1 text-[15px] leading-relaxed text-foreground">
            {t(`${k}.tip`)}
          </p>
        </div>
      </div>

      {/* Quiz */}
      <LessonQuiz
        heading={t("common.quizHeading")}
        question={t(`${k}.quiz.question`)}
        options={[
          t(`${k}.quiz.options.0`),
          t(`${k}.quiz.options.1`),
          t(`${k}.quiz.options.2`),
        ]}
        correctIndex={lesson.correctIndex}
        correctMessage={t(`${k}.quiz.correctMsg`)}
        wrongMessage={t(`${k}.quiz.wrongMsg`)}
      />

      {/* Series Complete Badge */}
      {lesson.isLast ? (
        <div className="flex items-center gap-4 rounded-2xl border border-primary bg-card p-5 sm:p-6">
          <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary">
            <Award className="size-6" aria-hidden />
          </span>
          <div className="min-w-0">
            <p className="text-base font-bold text-primary">{t("common.completeBadge")}</p>
            <p className="mt-0.5 text-sm leading-relaxed text-foreground">
              {t("common.completeText")}
            </p>
          </div>
        </div>
      ) : null}

      {/* Prev / Next Navigation */}
      <nav
        aria-label="Lesson navigation"
        className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between"
      >
        {lesson.prevSlug ? (
          <Link href={`${series.basePath}/${lesson.prevSlug}`} className={SECONDARY_CTA}>
            <ArrowLeft className="size-4" aria-hidden />
            <span>{t("common.prevLesson")}</span>
          </Link>
        ) : (
          <Link href="/skillup" className={SECONDARY_CTA}>
            <ArrowLeft className="size-4" aria-hidden />
            <span>{t("common.backToSkillup")}</span>
          </Link>
        )}

        {lesson.nextSlug ? (
          <Link href={`${series.basePath}/${lesson.nextSlug}`} className={PRIMARY_CTA}>
            <span>{t("common.nextLesson")}</span>
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        ) : (
          <Link href="/skillup" className={PRIMARY_CTA}>
            <span>{t("common.backToSkillup")}</span>
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        )}
      </nav>
    </article>
  );
}
