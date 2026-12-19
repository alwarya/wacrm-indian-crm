import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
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
import { pageMetadata } from "@/lib/seo/page-metadata";
import {
  getWaApiLesson,
  WA_API_CONTACT_URL,
  WA_API_LESSONS,
  WA_API_SLUGS,
} from "@/lib/skillup/whatsapp-api";

export function generateStaticParams() {
  return WA_API_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lesson = getWaApiLesson(slug);
  if (!lesson) return {};

  return pageMetadata({
    title: lesson.seoTitle,
    description: lesson.seoDescription,
    path: `/skillup/whatsapp-api/${lesson.slug}`,
  });
}

const PRIMARY_CTA =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-[15px] font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

const SECONDARY_CTA =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-primary bg-card px-5 py-2.5 text-[15px] font-semibold text-primary transition-colors hover:bg-primary-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export default async function WaApiLessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = getWaApiLesson(slug);
  if (!lesson) notFound();

  const t = await getTranslations("skillupWhatsappApi");
  const k = lesson.key;
  const total = WA_API_LESSONS.length;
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
        {k === "l1" ? (
          <>
            <ul className="space-y-2.5">
              {(["p1", "p2", "p3", "p4", "p5"] as const).map((p) => (
                <li
                  key={p}
                  className="flex items-start gap-2.5 text-[15px] leading-relaxed text-foreground"
                >
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                  <span>{t(`l1.points.${p}`)}</span>
                </li>
              ))}
            </ul>
            <div className="rounded-xl border border-border bg-background p-4">
              <h2 className="text-sm font-bold text-primary">{t("l1.exampleTitle")}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-foreground">{t("l1.exampleBody")}</p>
            </div>
          </>
        ) : null}

        {k === "l2" ? (
          <>
            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full min-w-[480px] text-left text-sm">
                <thead className="bg-muted text-foreground">
                  <tr>
                    <th className="px-4 py-3 font-bold">{t("l2.table.colFeature")}</th>
                    <th className="px-4 py-3 font-bold">{t("l2.table.colApp")}</th>
                    <th className="px-4 py-3 font-bold text-primary">{t("l2.table.colApi")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {(["1", "2", "3", "4", "5", "6", "7"] as const).map((r) => (
                    <tr key={r}>
                      <td className="px-4 py-3 font-semibold text-foreground">
                        {t(`l2.table.r${r}f`)}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {t(`l2.table.r${r}a`)}
                      </td>
                      <td className="px-4 py-3 font-medium text-foreground">
                        {t(`l2.table.r${r}b`)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="space-y-2.5">
              {(["p1", "p2", "p3", "p4"] as const).map((p) => (
                <li
                  key={p}
                  className="flex items-start gap-2.5 text-[15px] leading-relaxed text-foreground"
                >
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                  <span>{t(`l2.points.${p}`)}</span>
                </li>
              ))}
            </ul>
          </>
        ) : null}

        {k === "l3" ? (
          <>
            <div className="space-y-3">
              <h2 className="text-base font-bold text-foreground">{t("l3.ladderTitle")}</h2>
              <div className="space-y-2.5">
                {(["1", "2", "3", "4", "5"] as const).map((n, idx) => (
                  <div
                    key={n}
                    className="flex items-center gap-3 rounded-xl border border-border bg-background p-3"
                  >
                    <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                      {idx + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-foreground">{t(`l3.steps.s${n}`)}</p>
                      <p className="text-xs text-muted-foreground">{t(`l3.steps.s${n}d`)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <ul className="space-y-2.5">
              {(["p1", "p2", "p3", "p4"] as const).map((p) => (
                <li
                  key={p}
                  className="flex items-start gap-2.5 text-[15px] leading-relaxed text-foreground"
                >
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                  <span>{t(`l3.points.${p}`)}</span>
                </li>
              ))}
            </ul>
          </>
        ) : null}

        {k === "l4" ? (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2.5 rounded-xl border border-border bg-background p-4">
                <h2 className="text-base font-bold text-foreground">{t("l4.card1Title")}</h2>
                <p className="text-xs font-semibold text-primary">{t("l4.card1Docs")}</p>
                <ul className="space-y-2 text-sm text-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                    <span>{t("l4.card1P1")}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                    <span>{t("l4.card1P2")}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                    <span>{t("l4.card1P3")}</span>
                  </li>
                </ul>
              </div>
              <div className="space-y-2.5 rounded-xl border border-border bg-background p-4">
                <h2 className="text-base font-bold text-foreground">{t("l4.card2Title")}</h2>
                <p className="text-xs font-semibold text-primary">{t("l4.card2Docs")}</p>
                <ul className="space-y-2 text-sm text-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                    <span>{t("l4.card2P1")}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                    <span>{t("l4.card2P2")}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                    <span>{t("l4.card2P3")}</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950 dark:border-amber-500/40 dark:bg-amber-950/30 dark:text-amber-100">
              <AlertTriangle className="mt-0.5 size-4 shrink-0 text-amber-600" aria-hidden />
              <div>
                <p className="font-bold">{t("l4.warningTitle")}</p>
                <p className="mt-0.5">{t("l4.warningBody")}</p>
              </div>
            </div>
          </>
        ) : null}

        {k === "l5" ? (
          <>
            <h2 className="text-base font-bold text-foreground">{t("l5.tableTitle")}</h2>
            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full min-w-[460px] text-left text-sm">
                <thead className="bg-muted text-foreground">
                  <tr>
                    <th className="px-4 py-3 font-bold">{t("l5.colType")}</th>
                    <th className="px-4 py-3 font-bold text-primary">{t("l5.colRate")}</th>
                    <th className="px-4 py-3 font-bold">{t("l5.colExample")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {(["1", "2", "3", "4"] as const).map((r) => (
                    <tr key={r}>
                      <td className="px-4 py-3 font-semibold text-foreground">{t(`l5.r${r}t`)}</td>
                      <td className="px-4 py-3 font-bold text-foreground tabular-nums">{t(`l5.r${r}r`)}</td>
                      <td className="px-4 py-3 text-muted-foreground">{t(`l5.r${r}e`)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="rounded-xl border border-border bg-background p-4">
              <h3 className="text-sm font-bold text-primary">{t("l5.ruleTitle")}</h3>
              <p className="mt-1 text-sm leading-relaxed text-foreground">{t("l5.ruleBody")}</p>
            </div>
            <div className="rounded-xl border border-border bg-background p-4 space-y-1.5">
              <h3 className="text-sm font-bold text-foreground">{t("l5.exampleTitle")}</h3>
              <p className="text-sm font-medium text-foreground">{t("l5.example1")}</p>
              <p className="text-sm font-medium text-foreground">{t("l5.example2")}</p>
            </div>
            <div className="flex flex-col gap-3 rounded-xl border border-primary/25 bg-primary-soft p-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm font-semibold text-foreground">{t("l5.separateNote")}</p>
              <Link href="/pricing" className={`${SECONDARY_CTA} shrink-0`}>
                <span>{t("common.seePricing")}</span>
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </>
        ) : null}

        {k === "l6" ? (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2.5 rounded-xl border border-border bg-background p-4">
                <h2 className="text-base font-bold text-foreground">{t("l6.appTitle")}</h2>
                <ul className="space-y-2 text-sm text-foreground">
                  {(["app1", "app2", "app3"] as const).map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden />
                      <span>{t(`l6.${item}`)}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-2.5 rounded-xl border border-primary/40 bg-primary-soft/50 p-4">
                <h2 className="text-base font-bold text-primary">{t("l6.apiTitle")}</h2>
                <ul className="space-y-2 text-sm text-foreground">
                  {(["api1", "api2", "api3", "api4", "api5"] as const).map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                      <span>{t(`l6.${item}`)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="space-y-2 rounded-xl border border-border bg-background p-4">
              <h2 className="text-base font-bold text-foreground">{t("l6.questionsTitle")}</h2>
              <ol className="list-decimal space-y-1.5 pl-5 text-sm text-foreground">
                <li>{t("l6.q1")}</li>
                <li>{t("l6.q2")}</li>
                <li>{t("l6.q3")}</li>
              </ol>
              <p className="pt-1 text-sm font-semibold text-primary">{t("l6.questionsNote")}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={WA_API_CONTACT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={PRIMARY_CTA}
              >
                <MessageCircle className="size-4" aria-hidden />
                <span>{t("common.talkToKakaji")}</span>
              </a>
              <Link href="/pricing" className={SECONDARY_CTA}>
                <span>{t("common.seePricing")}</span>
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </>
        ) : null}
      </div>

      {/* Green Kakaji Tip Box */}
      <div className="flex items-start gap-3.5 rounded-2xl border border-primary/30 bg-primary-soft p-5">
        <KakajiAvatar pose="thumbsup" size="md" />
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-wide text-primary">
            {t("common.kakajiTip")}
          </p>
          <p className="mt-1 text-[15px] font-medium leading-relaxed text-foreground">
            {t(`${k}.tip`)}
          </p>
        </div>
      </div>

      {/* Interactive 1-Question Quiz */}
      <LessonQuiz
        heading={t("common.quizHeading")}
        question={t(`${k}.quiz.question`)}
        options={[
          t(`${k}.quiz.o1`),
          t(`${k}.quiz.o2`),
          t(`${k}.quiz.o3`),
        ]}
        correctIndex={lesson.correctIndex}
        correctMessage={t(`${k}.quiz.correct`)}
        wrongMessage={t(`${k}.quiz.wrong`)}
      />

      {/* Series Complete Badge on Lesson 6 */}
      {lesson.nextSlug === null ? (
        <div className="flex flex-col items-center gap-2 rounded-2xl border border-primary/40 bg-primary-soft p-6 text-center">
          <span className="inline-flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Award className="size-6" aria-hidden />
          </span>
          <p className="text-lg font-bold text-primary">{t("common.completeBadge")}</p>
          <p className="max-w-md text-sm text-foreground">{t("common.completeText")}</p>
        </div>
      ) : null}

      {/* Previous / Next Navigation */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {lesson.prevSlug ? (
          <Link href={`/skillup/whatsapp-api/${lesson.prevSlug}`} className={SECONDARY_CTA}>
            <ArrowLeft className="size-4" aria-hidden />
            <span>{t("common.prevLesson")}</span>
          </Link>
        ) : (
          <span />
        )}

        {lesson.nextSlug ? (
          <Link href={`/skillup/whatsapp-api/${lesson.nextSlug}`} className={PRIMARY_CTA}>
            <span>{t("common.nextLesson")}</span>
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        ) : (
          <Link href="/skillup" className={PRIMARY_CTA}>
            <span>{t("common.backToSkillup")}</span>
          </Link>
        )}
      </div>
    </article>
  );
}
