import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { KakajiAvatar } from "@/components/kakaji/kakaji-avatar";
import { SkillUpChatPreview } from "@/components/skillup/skillup-chat-preview";
import { SKILLUP_WHATSAPP_URL } from "@/lib/skillup/lessons";

const PRIMARY_CTA =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#0b5d4f] px-6 py-2.5 text-[15px] font-semibold !text-white transition-colors hover:bg-[#094c40] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b5d4f]";

const SECONDARY_CTA =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#0b5d4f] bg-white px-5 py-2.5 text-[15px] font-semibold !text-[#0b5d4f] transition-colors hover:bg-[#eaf4f1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b5d4f]";

/**
 * Shared Kakaji introduction section: exact heading, Namaste avatar,
 * and 3 compact visual cards combining each duty with a mini WhatsApp chat.
 * Reused on both /kaka and the homepage.
 */
export async function KakajiIntroSection({
  headingAs = "h1",
  embedded = false,
}: {
  headingAs?: "h1" | "h2";
  embedded?: boolean;
}) {
  const t = await getTranslations("KakajiPage");
  const HeadingTag = headingAs;

  const cards = [
    {
      key: "replies" as const,
      pose: "support" as const,
      chat: {
        initial: t("chats.c1.initial"),
        name: t("chats.c1.name"),
        status: t("chats.c1.status"),
        verified: true,
        messages: [
          { id: "k1-1", sender: "customer" as const, text: t("chats.c1.m1") },
          { id: "k1-2", sender: "shop" as const, text: t("chats.c1.m2") },
          { id: "k1-3", sender: "customer" as const, text: t("chats.c1.m3") },
          { id: "k1-4", sender: "system" as const, text: t("chats.c1.m4") },
        ],
      },
    },
    {
      key: "reminders" as const,
      pose: "thumbsup" as const,
      chat: {
        initial: t("chats.c2.initial"),
        name: t("chats.c2.name"),
        status: t("chats.c2.status"),
        verified: true,
        messages: [
          { id: "k2-1", sender: "customer" as const, text: t("chats.c2.m1") },
          { id: "k2-2", sender: "shop" as const, text: t("chats.c2.m2") },
          { id: "k2-3", sender: "system" as const, text: t("chats.c2.m3") },
        ],
      },
    },
    {
      key: "official" as const,
      pose: "happy" as const,
      chat: {
        initial: t("chats.c3.initial"),
        name: t("chats.c3.name"),
        status: t("chats.c3.status"),
        verified: true,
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
    },
  ];

  const content = (
    <div className="space-y-7 font-sans">
      {/* Compact Heading Header */}
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center">
        <KakajiAvatar pose="namaste" size="xl" alt="Kaka" />
        <HeadingTag className="!m-0 !text-center text-2xl font-bold leading-tight tracking-tight text-[#162d28] sm:text-[36px]">
          {t("heading")}
        </HeadingTag>
        <p className="!m-0 max-w-2xl text-center text-[15px] leading-relaxed text-[#4a5f55] sm:text-base">
          {t("subLine")}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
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
            <span>{t("skillupCta")}</span>
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>

      {/* 3 Visual Mini-Cards with Mini Chats */}
      <div className="grid gap-4 md:grid-cols-3">
        {cards.map(({ key, pose, chat }) => (
          <div
            key={key}
            className="flex flex-col justify-between gap-4 rounded-2xl border border-[#e3decf] bg-white p-5"
          >
            <div className="flex items-start gap-3">
              <KakajiAvatar pose={pose} size="md" />
              <div className="min-w-0">
                <h3 className="!m-0 text-base font-bold leading-snug text-[#162d28]">
                  {t(`cards.${key}.title`)}
                </h3>
                <p className="mt-1 text-sm leading-snug text-[#4a5f55]">
                  {t(`cards.${key}.line`)}
                </p>
              </div>
            </div>
            <SkillUpChatPreview {...chat} compact mode="once" />
          </div>
        ))}
      </div>
    </div>
  );

  if (embedded) {
    return (
      <section id="kakaji" className="!bg-[#fbf9f1] !py-11 sm:!py-14">
        <div className="mx-auto max-w-[1120px] px-5">{content}</div>
      </section>
    );
  }

  return content;
}
