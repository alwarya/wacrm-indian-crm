import type { Metadata } from "next";
import Link from "next/link";
import {
  Bot,
  FileText,
  KanbanSquare,
  LayoutTemplate,
  ListChecks,
  Megaphone,
  MessageCircle,
  ShieldCheck,
  UserCog,
  Users,
  Workflow,
} from "lucide-react";
import { getTranslations } from "next-intl/server";

import { BUSINESS } from "@/lib/legal/business";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { whatsappUrl } from "@/lib/seo/site";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Seo.features");
  return pageMetadata({ title: t("title"), description: t("description"), path: "/features" });
}

// Every item is a shipped part of the app (inbox, templates, AI agents,
// contacts, pipelines, invoices, broadcasts, automations, flows, roles).
const GROUPS = [
  {
    key: "chat",
    items: [
      { key: "inbox", icon: MessageCircle },
      { key: "templates", icon: LayoutTemplate },
      { key: "ai", icon: Bot },
    ],
  },
  {
    key: "sell",
    items: [
      { key: "contacts", icon: Users },
      { key: "pipelines", icon: KanbanSquare },
      { key: "invoices", icon: FileText },
    ],
  },
  {
    key: "grow",
    items: [
      { key: "broadcasts", icon: Megaphone },
      { key: "automations", icon: Workflow },
      { key: "forms", icon: ListChecks },
      { key: "team", icon: UserCog },
    ],
  },
] as const;

const CTA =
  "inline-flex h-11 items-center justify-center rounded-lg px-5 text-[15px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export default async function FeaturesPage() {
  const t = await getTranslations("Features");
  const tl = await getTranslations("Landing");

  return (
    <div className="space-y-10">
      <header className="text-center">
        <h1 className="text-[28px] font-bold leading-tight text-foreground">{t("title")}</h1>
        <p className="mx-auto mt-2 max-w-2xl text-[15px] text-muted-foreground">{t("subtitle")}</p>
      </header>

      <section className="flex gap-4 rounded-2xl border border-border bg-primary-soft p-6">
        <ShieldCheck className="size-6 shrink-0 text-primary" strokeWidth={1.5} aria-hidden />
        <div>
          <h2 className="text-base font-bold text-foreground">{t("official.title")}</h2>
          <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">{t("official.desc")}</p>
        </div>
      </section>

      {GROUPS.map((group) => (
        <section key={group.key}>
          <h2 className="text-xl font-bold text-foreground">{t(`groups.${group.key}`)}</h2>
          <ul className="mt-4 grid gap-5 sm:grid-cols-2">
            {group.items.map(({ key, icon: Icon }) => (
              <li
                key={key}
                className="rounded-2xl border border-border bg-card p-6 shadow-[0_1px_3px_rgba(3,62,46,0.06),0_4px_16px_rgba(3,62,46,0.05)]"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-primary-soft">
                  <Icon className="size-6 text-primary" strokeWidth={1.5} aria-hidden />
                </span>
                <h3 className="mt-4 text-base font-bold text-foreground">{t(`items.${key}.title`)}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{t(`items.${key}.desc`)}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section className="rounded-2xl border border-border bg-card p-8 text-center">
        <h2 className="text-2xl font-bold text-foreground">{t("cta.title")}</h2>
        <p className="mx-auto mt-2 max-w-xl text-[15px] text-muted-foreground">{t("cta.subtitle")}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/signup" className={`${CTA} bg-primary text-primary-foreground hover:bg-primary-hover`}>
            {tl("hero.cta")}
          </Link>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className={`${CTA} gap-2 border border-primary bg-card text-primary hover:bg-primary-soft`}
          >
            <MessageCircle className="size-5" aria-hidden />
            {tl("cta.whatsapp")}
          </a>
        </div>
        <p className="mt-3 text-[13px] text-muted-foreground">
          {tl("cta.whatsappNote", { phone: BUSINESS.supportPhone })}
        </p>
        <p className="mt-4 text-sm">
          <Link href="/pricing" className="font-semibold text-primary hover:underline">
            {tl("pricing.cta")}
          </Link>
        </p>
      </section>
    </div>
  );
}
