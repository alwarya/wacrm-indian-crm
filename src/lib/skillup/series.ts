import { WHATSAPP_DEMO_URL } from "@/lib/legal/business";

export type SeriesLessonKey = "l1" | "l2" | "l3" | "l4" | "l5" | "l6";

export interface SeriesLessonMeta {
  slug: string;
  number: number;
  key: SeriesLessonKey;
  correctIndex: number;
  prevSlug: string | null;
  nextSlug: string | null;
  pointKeys: readonly string[];
  hasExampleBox?: boolean;
  hasFlowBox?: boolean;
  hasPricingLink?: boolean;
  crossLinkHref?: string;
  isLast?: boolean;
  seoTitle: string;
  seoDescription: string;
}

export interface SkillUpSeriesConfig {
  id: "broadcast-sales" | "appointment-reminder" | "winback-customers";
  namespace:
    | "skillupBroadcastSales"
    | "skillupAppointmentReminder"
    | "skillupWinbackCustomers";
  basePath: string;
  firstSlug: string;
  lessons: readonly SeriesLessonMeta[];
}

export const SERIES_CONTACT_URL = WHATSAPP_DEMO_URL;

export const BROADCAST_SALES_SERIES: SkillUpSeriesConfig = {
  id: "broadcast-sales",
  namespace: "skillupBroadcastSales",
  basePath: "/skillup/broadcast-sales",
  firstSlug: "why-broadcast-fails",
  lessons: [
    {
      slug: "why-broadcast-fails",
      number: 1,
      key: "l1",
      correctIndex: 1, // Quality rating falls
      prevSlug: null,
      nextSlug: "right-customer-list",
      pointKeys: ["p1", "p2", "p3", "p4", "p5"],
      seoTitle: "Why WhatsApp Broadcasts Fail for Shops | Skill Up by FolloUp",
      seoDescription:
        "Learn why most WhatsApp broadcast for salon and retail shops gets blocked, lowers quality rating, and how to fix it simply.",
    },
    {
      slug: "right-customer-list",
      number: 2,
      key: "l2",
      correctIndex: 1, // Right customers list
      prevSlug: "why-broadcast-fails",
      nextSlug: "offer-that-works",
      pointKeys: ["p1", "p2", "p3", "p4"],
      crossLinkHref: "/skillup/winback-customers/old-customer-gold",
      seoTitle: "Build the Right Customer List for WhatsApp Broadcast | Skill Up",
      seoDescription:
        "Stop messaging everyone the same offer. Group old customers, new enquiries, and regulars for better WhatsApp marketing for small business India.",
    },
    {
      slug: "offer-that-works",
      number: 3,
      key: "l3",
      correctIndex: 1, // Price and last date
      prevSlug: "right-customer-list",
      nextSlug: "right-time",
      pointKeys: ["p1", "p2", "p3", "p4"],
      hasExampleBox: true,
      seoTitle: "WhatsApp Broadcast Offer Examples for Salon & Shops | Skill Up",
      seoDescription:
        "Write clear WhatsApp broadcast offers with price, last date, and Book Now or Call Now buttons that actually get replies.",
    },
    {
      slug: "right-time",
      number: 4,
      key: "l4",
      correctIndex: 1, // 2 to 4
      prevSlug: "offer-that-works",
      nextSlug: "template-approval",
      pointKeys: ["p1", "p2", "p3", "p4", "p5"],
      hasPricingLink: true,
      seoTitle: "Best Time to Send WhatsApp Broadcasts in India | Skill Up",
      seoDescription:
        "Best timing for salon, coaching, and retail WhatsApp broadcasts, plus how sending 2-4 offers a month saves Rs 0.8631 + GST per message.",
    },
    {
      slug: "template-approval",
      number: 5,
      key: "l5",
      correctIndex: 1, // Approved template only
      prevSlug: "right-time",
      nextSlug: "measure-result",
      pointKeys: ["p1", "p2", "p3", "p4", "p5"],
      seoTitle: "WhatsApp Template Approval Guide for Small Shops | Skill Up",
      seoDescription:
        "Understand why Meta requires approved templates outside 24 hours, common rejection reasons, and how to include an opt-out line.",
    },
    {
      slug: "measure-result",
      number: 6,
      key: "l6",
      correctIndex: 1, // Bookings and sale
      prevSlug: "template-approval",
      nextSlug: null,
      pointKeys: ["p1", "p2", "p3", "p4"],
      hasExampleBox: true,
      hasPricingLink: true,
      isLast: true,
      seoTitle: "How to Measure WhatsApp Broadcast Sales & ROI | Skill Up",
      seoDescription:
        "Track delivered, read, replies, bookings, and sales. Real example: 500 salon offers costing Rs 432 + GST bringing Rs 5,980 in sales.",
    },
  ],
};

export const APPOINTMENT_REMINDER_SERIES: SkillUpSeriesConfig = {
  id: "appointment-reminder",
  namespace: "skillupAppointmentReminder",
  basePath: "/skillup/appointment-reminder",
  firstSlug: "cost-of-no-show",
  lessons: [
    {
      slug: "cost-of-no-show",
      number: 1,
      key: "l1",
      correctIndex: 0, // Customer forgets
      prevSlug: null,
      nextSlug: "when-to-remind",
      pointKeys: ["p1", "p2", "p3", "p4"],
      hasExampleBox: true,
      seoTitle: "Appointment Reminder WhatsApp India: Cost of No-Shows | Skill Up",
      seoDescription:
        "See how 5 missed bookings a week can cost Rs 10,000/month and why simple WhatsApp appointment reminders stop empty slots.",
    },
    {
      slug: "when-to-remind",
      number: 2,
      key: "l2",
      correctIndex: 1, // Rs 0.115
      prevSlug: "cost-of-no-show",
      nextSlug: "confirm-or-cancel",
      pointKeys: ["p1", "p2", "p3", "p4"],
      hasPricingLink: true,
      seoTitle: "When to Send WhatsApp Appointment Reminders | Skill Up",
      seoDescription:
        "Exact timing for booking confirmation, 1-day, and 2-hour reminders using Rs 0.115 + GST utility messages on WhatsApp.",
    },
    {
      slug: "confirm-or-cancel",
      number: 3,
      key: "l3",
      correctIndex: 0, // Slot can be given to another
      prevSlug: "when-to-remind",
      nextSlug: "payment-reminder",
      pointKeys: ["p1", "p2", "p3", "p4"],
      hasExampleBox: true,
      seoTitle: "WhatsApp Confirm, Reschedule & Cancel Buttons | Skill Up",
      seoDescription:
        "Use Confirm, Reschedule, and Cancel buttons in WhatsApp reminders for salon, clinic, and coaching businesses to refill slots fast.",
    },
    {
      slug: "payment-reminder",
      number: 4,
      key: "l4",
      correctIndex: 1, // Utility
      prevSlug: "confirm-or-cancel",
      nextSlug: "setup-flow",
      pointKeys: ["p1", "p2", "p3", "p4"],
      seoTitle: "Polite WhatsApp Payment Reminder Guide India | Skill Up",
      seoDescription:
        "Send polite fee and pending bill reminders on WhatsApp using utility templates before, on, and after the due date.",
    },
    {
      slug: "setup-flow",
      number: 5,
      key: "l5",
      correctIndex: 1, // Booking confirmation
      prevSlug: "payment-reminder",
      nextSlug: null,
      pointKeys: ["p1", "p2", "p3"],
      hasFlowBox: true,
      hasPricingLink: true,
      crossLinkHref: "/skillup/broadcast-sales/why-broadcast-fails",
      isLast: true,
      seoTitle: "Complete WhatsApp Appointment Reminder Flow | Skill Up",
      seoDescription:
        "Follow the step-by-step appointment reminder WhatsApp flow from booking confirmation to review request and 30-day return reminder.",
    },
  ],
};

export const WINBACK_CUSTOMERS_SERIES: SkillUpSeriesConfig = {
  id: "winback-customers",
  namespace: "skillupWinbackCustomers",
  basePath: "/skillup/winback-customers",
  firstSlug: "old-customer-gold",
  lessons: [
    {
      slug: "old-customer-gold",
      number: 1,
      key: "l1",
      correctIndex: 1, // Old customer
      prevSlug: null,
      nextSlug: "who-stopped-coming",
      pointKeys: ["p1", "p2", "p3", "p4"],
      hasExampleBox: true,
      seoTitle: "How to Bring Old Customers Back on WhatsApp | Skill Up",
      seoDescription:
        "Learn why bringing back old customers is cheaper than finding new ones, with a real 1,000-customer salon example.",
    },
    {
      slug: "who-stopped-coming",
      number: 2,
      key: "l2",
      correctIndex: 1, // Last visit date
      prevSlug: "old-customer-gold",
      nextSlug: "winback-message",
      pointKeys: ["p1", "p2", "p3", "p4"],
      seoTitle: "Find Inactive Customers (30/60/90 Day Groups) | Skill Up",
      seoDescription:
        "Segment customers who stopped visiting by 30, 60, and 90 days so every winback message feels relevant and timely.",
    },
    {
      slug: "winback-message",
      number: 3,
      key: "l3",
      correctIndex: 1, // Personal reminder with button
      prevSlug: "who-stopped-coming",
      nextSlug: "discount-trap",
      pointKeys: ["p1", "p2", "p3", "p4"],
      hasExampleBox: true,
      seoTitle: "Best Winback WhatsApp Message Examples | Skill Up",
      seoDescription:
        "Write personal WhatsApp winback messages with customer name, reason to return, and a Book My Slot button instead of spam.",
    },
    {
      slug: "discount-trap",
      number: 4,
      key: "l4",
      correctIndex: 0, // Free small service
      prevSlug: "winback-message",
      nextSlug: "monthly-winback-plan",
      pointKeys: ["p1", "p2", "p3", "p4"],
      hasPricingLink: true,
      seoTitle: "Win Back Old Customers Without Heavy Discounts | Skill Up",
      seoDescription:
        "Avoid the 50% off trap. Use small value-add benefits and see real WhatsApp winback cost math (300 contacts ≈ Rs 259 + GST).",
    },
    {
      slug: "monthly-winback-plan",
      number: 5,
      key: "l5",
      correctIndex: 1, // Every month plan
      prevSlug: "discount-trap",
      nextSlug: null,
      pointKeys: ["p1", "p2", "p3", "p4"],
      hasFlowBox: true,
      hasPricingLink: true,
      isLast: true,
      seoTitle: "Monthly WhatsApp Winback Plan for Small Business | Skill Up",
      seoDescription:
        "A repeatable 4-week plan to bring old customers back every month using WhatsApp marketing for small business India.",
    },
  ],
};

export const ALL_NEW_SERIES: readonly SkillUpSeriesConfig[] = [
  BROADCAST_SALES_SERIES,
  APPOINTMENT_REMINDER_SERIES,
  WINBACK_CUSTOMERS_SERIES,
] as const;

export function getSeriesLesson(
  series: SkillUpSeriesConfig,
  slug: string,
): SeriesLessonMeta | undefined {
  return series.lessons.find((l) => l.slug === slug);
}
