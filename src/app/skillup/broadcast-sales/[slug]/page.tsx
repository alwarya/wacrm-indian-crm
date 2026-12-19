import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { SeriesLessonView } from "@/components/skillup/series-lesson-view";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { BROADCAST_SALES_SERIES, getSeriesLesson } from "@/lib/skillup/series";

export function generateStaticParams() {
  return BROADCAST_SALES_SERIES.lessons.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lesson = getSeriesLesson(BROADCAST_SALES_SERIES, slug);
  if (!lesson) return {};
  return pageMetadata({
    title: lesson.seoTitle,
    description: lesson.seoDescription,
    path: `${BROADCAST_SALES_SERIES.basePath}/${lesson.slug}`,
  });
}

export default async function BroadcastSalesLessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = getSeriesLesson(BROADCAST_SALES_SERIES, slug);
  if (!lesson) notFound();
  return <SeriesLessonView series={BROADCAST_SALES_SERIES} lesson={lesson} />;
}
