import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { SeriesLessonView } from "@/components/skillup/series-lesson-view";
import { pageMetadata } from "@/lib/seo/page-metadata";
import {
  APPOINTMENT_REMINDER_SERIES,
  getSeriesLesson,
} from "@/lib/skillup/series";

export function generateStaticParams() {
  return APPOINTMENT_REMINDER_SERIES.lessons.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lesson = getSeriesLesson(APPOINTMENT_REMINDER_SERIES, slug);
  if (!lesson) return {};
  return pageMetadata({
    title: lesson.seoTitle,
    description: lesson.seoDescription,
    path: `${APPOINTMENT_REMINDER_SERIES.basePath}/${lesson.slug}`,
  });
}

export default async function AppointmentReminderLessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = getSeriesLesson(APPOINTMENT_REMINDER_SERIES, slug);
  if (!lesson) notFound();
  return (
    <SeriesLessonView series={APPOINTMENT_REMINDER_SERIES} lesson={lesson} />
  );
}
