import type { SkillUpChatMessage, SkillUpChatPreviewProps } from "@/components/skillup/skillup-chat-preview";
import type { SkillUpLessonMeta } from "./lessons";

type Translator = (key: string) => string;

/**
 * Builds localized props for the SkillUp hero looping chat.
 */
export function getHeroChatProps(t: Translator): SkillUpChatPreviewProps {
  const messages: SkillUpChatMessage[] = [
    { id: "h1", sender: "customer", text: t("heroChat.m1") },
    { id: "h2", sender: "shop", text: t("heroChat.m2") },
    { id: "h3", sender: "customer", text: t("heroChat.m3") },
    {
      id: "h4",
      sender: "shop",
      text: t("heroChat.m4"),
      card: {
        kind: "catalog",
        title: t("heroChat.cardTitle"),
        meta: t("heroChat.cardMeta"),
      },
    },
  ];

  return {
    initial: t("heroChat.initial"),
    name: t("heroChat.name"),
    status: t("heroChat.status"),
    verified: true,
    senderName: t("heroChat.name"),
    floatingBadge: t("heroChat.badge"),
    messages,
    mode: "loop",
  };
}

/**
 * Builds localized props for a specific lesson's sample chat preview.
 */
export function getLessonChatProps(
  lessonKey: SkillUpLessonMeta["key"],
  t: Translator,
  compact = false,
): SkillUpChatPreviewProps {
  const base = `lessons.${lessonKey}.chat`;
  let messages: SkillUpChatMessage[] = [];
  let verified = false;

  switch (lessonKey) {
    case "lesson1":
      verified = true;
      messages = [
        { id: "l1-1", sender: "customer", text: t(`${base}.m1`) },
        { id: "l1-2", sender: "shop", text: t(`${base}.m2`) },
        { id: "l1-3", sender: "system", text: t(`${base}.m3`) },
      ];
      break;
    case "lesson2":
      messages = [
        { id: "l2-1", sender: "customer", text: t(`${base}.m1`) },
        {
          id: "l2-2",
          sender: "shop",
          text: t(`${base}.m2`),
          card: {
            kind: "catalog",
            title: t(`${base}.cardTitle`),
            meta: t(`${base}.cardMeta`),
          },
        },
      ];
      break;
    case "lesson3":
      messages = [
        {
          id: "l3-1",
          sender: "shop",
          text: t(`${base}.m1`),
          card: {
            kind: "button",
            title: t(`${base}.cardTitle`),
            meta: t(`${base}.cardMeta`),
          },
        },
        { id: "l3-2", sender: "customer", text: t(`${base}.m2`) },
      ];
      break;
    case "lesson4":
      messages = [
        {
          id: "l4-1",
          sender: "shop",
          text: t(`${base}.m1`),
          card: {
            kind: "payment",
            title: t(`${base}.cardTitle`),
            meta: t(`${base}.cardMeta`),
          },
        },
        { id: "l4-2", sender: "customer", text: t(`${base}.m2`) },
        { id: "l4-3", sender: "system", text: t(`${base}.m3`) },
      ];
      break;
    case "lesson5":
      messages = [
        { id: "l5-1", sender: "shop", text: t(`${base}.m1`) },
        { id: "l5-2", sender: "customer", text: t(`${base}.m2`) },
        { id: "l5-3", sender: "system", text: t(`${base}.m3`) },
      ];
      break;
  }

  return {
    initial: t(`${base}.initial`),
    name: t(`${base}.name`),
    status: t(`${base}.status`),
    verified,
    senderName: t(`${base}.name`),
    messages,
    mode: "once",
    compact,
  };
}
