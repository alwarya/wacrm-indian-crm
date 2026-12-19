import { WHATSAPP_DEMO_URL } from "@/lib/legal/business";

export const SKILLUP_SLUGS = [
  "lesson-1",
  "lesson-2",
  "lesson-3",
  "lesson-4",
  "lesson-5",
] as const;

export type SkillUpSlug = (typeof SKILLUP_SLUGS)[number];

export interface SkillUpLessonMeta {
  slug: SkillUpSlug;
  number: number;
  key: "lesson1" | "lesson2" | "lesson3" | "lesson4" | "lesson5";
  nextSlug: SkillUpSlug | null;
}

export const SKILLUP_LESSONS: readonly SkillUpLessonMeta[] = [
  { slug: "lesson-1", number: 1, key: "lesson1", nextSlug: "lesson-2" },
  { slug: "lesson-2", number: 2, key: "lesson2", nextSlug: "lesson-3" },
  { slug: "lesson-3", number: 3, key: "lesson3", nextSlug: "lesson-4" },
  { slug: "lesson-4", number: 4, key: "lesson4", nextSlug: "lesson-5" },
  { slug: "lesson-5", number: 5, key: "lesson5", nextSlug: null },
] as const;

export function getSkillUpLesson(slug: string): SkillUpLessonMeta | undefined {
  return SKILLUP_LESSONS.find((lesson) => lesson.slug === slug);
}

export const SKILLUP_BRAND_NAME = "SkillUp by FolloUp";
export const SKILLUP_WHATSAPP_URL = WHATSAPP_DEMO_URL;
