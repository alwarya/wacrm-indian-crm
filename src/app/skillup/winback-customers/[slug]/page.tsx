import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { SeriesLessonView } from "@/components/skillup/series-lesson-view";
import { pageMetadata } from "@/lib/seo/page-metadata";
import {
  getSeriesLesson,
  WINBACK_CUSTOMERS_SERIES,
} from "@/lib/skillup/series";

export function generateStaticParams() {
  return WINBACK_CUSTOMERS_SERIES.lessons.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lesson = getSeriesLesson(WINBACK_CUSTOMERS_SERIES, slug);
  if (!lesson) return {};
  return pageMetadata({
    title: lesson.seoTitle,
    description: lesson.seoDescription,
    path: `${WINBACK_CUSTOMERS_SERIES.basePath}/${lesson.slug}`,
  });
}

export default async function WinbackCustomersLessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = getSeriesLesson(WINBACK_CUSTOMERS_SERIES, slug);
  if (!lesson) notFound();
  return <SeriesLessonView series={WINBACK_CUSTOMERS_SERIES} lesson={lesson} />;
}
