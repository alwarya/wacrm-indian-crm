import { WHATSAPP_DEMO_URL } from "@/lib/legal/business";

export const WA_API_SLUGS = [
  "app-limit",
  "api-vs-app",
  "messaging-limit",
  "why-verification",
  "meta-charges",
  "app-or-api",
] as const;

export type WaApiSlug = (typeof WA_API_SLUGS)[number];

export interface WaApiLessonMeta {
  slug: WaApiSlug;
  number: number;
  key: "l1" | "l2" | "l3" | "l4" | "l5" | "l6";
  correctIndex: number;
  prevSlug: WaApiSlug | null;
  nextSlug: WaApiSlug | null;
  seoTitle: string;
  seoDescription: string;
}

export const WA_API_LESSONS: readonly WaApiLessonMeta[] = [
  {
    slug: "app-limit",
    number: 1,
    key: "l1",
    correctIndex: 1, // 256
    prevSlug: null,
    nextSlug: "api-vs-app",
    seoTitle: "WhatsApp Broadcast Limit 256 Explained | Skill Up by FolloUp",
    seoDescription:
      "Learn the WhatsApp broadcast limit 256 on the Business app, why unsaved contacts miss your offers, and how shops handle 1,500+ customers.",
  },
  {
    slug: "api-vs-app",
    number: 2,
    key: "l2",
    correctIndex: 1, // No
    prevSlug: "app-limit",
    nextSlug: "messaging-limit",
    seoTitle: "WhatsApp Business App vs API: Simple Comparison | Skill Up",
    seoDescription:
      "WhatsApp Business app vs API compared simply for Indian shops: broadcast reach, team size, buttons, customer history, and ban risk.",
  },
  {
    slug: "messaging-limit",
    number: 3,
    key: "l3",
    correctIndex: 1, // 250
    prevSlug: "api-vs-app",
    nextSlug: "why-verification",
    seoTitle: "WhatsApp Business API Messaging Limits (250 to Unlimited) | Skill Up",
    seoDescription:
      "Understand WhatsApp API daily messaging limits for Indian businesses: start at 250 people/day and grow to 2,000, 10,000, and Unlimited.",
  },
  {
    slug: "why-verification",
    number: 4,
    key: "l4",
    correctIndex: 1, // 2,000
    prevSlug: "messaging-limit",
    nextSlug: "meta-charges",
    seoTitle: "WhatsApp Business Verification vs Blue Tick Explained | Skill Up",
    seoDescription:
      "Learn the difference between Meta Business Verification and the WhatsApp Blue Tick, documents needed, and what each actually changes.",
  },
  {
    slug: "meta-charges",
    number: 5,
    key: "l5",
    correctIndex: 1, // Utility
    prevSlug: "why-verification",
    nextSlug: "app-or-api",
    seoTitle: "WhatsApp Business API Charges India (Meta Rates) | Skill Up",
    seoDescription:
      "Exact WhatsApp Business API charges in India: Marketing Rs 0.8631, Utility Rs 0.115, Authentication Rs 0.115, and free Service replies.",
  },
  {
    slug: "app-or-api",
    number: 6,
    key: "l6",
    correctIndex: 1, // API
    prevSlug: "meta-charges",
    nextSlug: null,
    seoTitle: "WhatsApp Business App vs API: Which Fits Your Shop? | Skill Up",
    seoDescription:
      "A simple checklist comparing WhatsApp Business app vs API so salon, clinic, coaching, and retail owners can pick the right option.",
  },
] as const;

export function getWaApiLesson(slug: string): WaApiLessonMeta | undefined {
  return WA_API_LESSONS.find((lesson) => lesson.slug === slug);
}

export const WA_API_CONTACT_URL = WHATSAPP_DEMO_URL;
