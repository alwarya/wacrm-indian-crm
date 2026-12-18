import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BellRing, BookOpen, Clock, MessageCircle, ShieldCheck } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { KakajiAvatar } from "@/components/kakaji/kakaji-avatar";
import { SkillUpChatPreview } from "@/components/skillup/skillup-chat-preview";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { SKILLUP_WHATSAPP_URL } from "@/lib/skillup/lessons";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Seo.kakaji");
  return pageMetadata({
    title: t("title"),
    description: t("description"),
    path: "/kakaji",
  });
}

const PRIMARY_CTA =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-[15px] font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

const SECONDARY_CTA =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-primary bg-card px-5 py-2.5 text-[15px] font-semibold text-primary transition-colors hover:bg-primary-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export default async function KakajiPage() {
  const t = await getTranslations("KakajiPage");
  const sender = t("senderName");

  const sampleChats = [
    {
      initial: t("chats.c1.initial"),
      name: t("chats.c1.name"),
      status: t("chats.c1.status"),
      verified: true,
      senderName: sender,
      messages: [
        { id: "k1-1", sender: "customer" as const, text: t("chats.c1.m1") },
        { id: "k1-2", sender: "shop" as const, text: t("chats.c1.m2") },
        { id: "k1-3", sender: "system" as const, text: t("chats.c1.m3") },
      ],
    },
    {
      initial: t("chats.c2.initial"),
      name: t("chats.c2.name"),
      status: t("chats.c2.status"),
      verified: true,
      senderName: sender,
      messages: [
        { id: "k2-1", sender: "customer" as const, text: t("chats.c2.m1") },
        { id: "k2-2", sender: "shop" as const, text: t("chats.c2.m2") },
        { id: "k2-3", sender: "system" as const, text: t("chats.c2.m3") },
      ],
    },
    {
      initial: t("chats.c3.initial"),
      name: t("chats.c3.name"),
      status: t("chats.c3.status"),
      verified: true,
      senderName: sender,
      messages: [
        {
          id: "k3-1",
          sender: "shop" as const,
          text: t("chats.c3.m1"),
          card: {
            kind: "payment" as const,
            title: t("chats.c3.cardTitle"),
            meta: t("chats.c3.cardMeta"),
          },
        },
        { id: "k3-2", sender: "customer" as const, text: t("chats.c3.m2") },
        { id: "k3-3", sender: "system" as const, text: t("chats.c3.m3") },
      ],
    },
  ];

  const duties = [
    { key: "replies", icon: Clock },
    { key: "reminders", icon: BellRing },
    { key: "official", icon: ShieldCheck },
  ] as const;

  return (
    <div className="space-y-12 sm:space-y-16">
      {/* Intro Section */}
      <section className="rounded-2xl border border-border bg-card p-6 sm:p-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
          <KakajiAvatar size="lg" />
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wide text-primary">
              {t("byLine")}
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-[42px] sm:leading-tight">
              {t("heading")}
            </h1>
            <p className="mt-3 text-lg font-semibold leading-snug text-primary sm:text-xl">
              {t("subtitle")}
            </p>
            <p className="mt-2.5 text-[15px] leading-relaxed text-muted-foreground sm:text-base">
              {t("intro")}
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={SKILLUP_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={PRIMARY_CTA}
              >
                <MessageCircle className="size-4" aria-hidden />
                <span>{t("whatsappCta")}</span>
              </a>
              <Link href="/skillup" className={SECONDARY_CTA}>
                <BookOpen className="size-4" aria-hidden />
                <span>{t("skillupCta")}</span>
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* What Kakaji does for shops */}
      <section aria-labelledby="kakaji-duties" className="space-y-5">
        <h2
          id="kakaji-duties"
          className="text-xl font-bold tracking-tight text-foreground sm:text-2xl"
        >
          {t("dutiesHeading")}
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {duties.map(({ key, icon: Icon }) => (
            <div
              key={key}
              className="rounded-2xl border border-border bg-card p-5"
            >
              <span className="inline-flex size-10 items-center justify-center rounded-full bg-primary-soft text-primary">
                <Icon className="size-5" aria-hidden />
              </span>
              <h3 className="mt-3 text-base font-bold text-foreground">
                {t(`duties.${key}.title`)}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {t(`duties.${key}.desc`)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3 Sample Chats */}
      <section aria-labelledby="kakaji-chats" className="space-y-5">
        <h2
          id="kakaji-chats"
          className="text-xl font-bold tracking-tight text-foreground sm:text-2xl"
        >
          {t("chatsHeading")}
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {sampleChats.map((chat, idx) => (
            <SkillUpChatPreview key={idx} {...chat} compact mode="once" />
          ))}
        </div>
      </section>
    </div>
  );
}
