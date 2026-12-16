"use client";

import { ClipboardList, MessageCircle, PenLine } from "lucide-react";
import { useTranslations } from "next-intl";

const STEPS = [
  { key: "step1", icon: ClipboardList },
  { key: "step2", icon: PenLine },
  { key: "step3", icon: MessageCircle },
] as const;

/** Three step boxes plus a phone mockup showing a form running inside WhatsApp. */
export function FormsHowItWorks() {
  const t = useTranslations("Flows.list.how");

  return (
    <section
      aria-label={t("heading")}
      className="grid gap-6 rounded-2xl bg-card p-6 shadow-[0_1px_3px_rgba(2,61,57,0.06),0_8px_24px_rgba(2,61,57,0.05)] lg:grid-cols-[minmax(0,1fr)_240px] lg:items-center"
    >
      <div>
        <h2 className="text-lg font-bold text-foreground">{t("heading")}</h2>
        <ol className="mt-4 grid gap-3 sm:grid-cols-3">
          {STEPS.map(({ key, icon: Icon }, i) => (
            <li key={key} className="rounded-xl border border-dashed border-primary/50 bg-[#eaf4f1] dark:bg-primary-soft p-4">
              <span className="flex size-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                {i + 1}
              </span>
              <Icon className="mt-3 size-6 text-primary" strokeWidth={1.5} aria-hidden />
              <p className="mt-2 text-[15px] font-bold text-foreground">{t(`${key}.title`)}</p>
              <p className="mt-1 text-sm text-muted-foreground">{t(`${key}.desc`)}</p>
            </li>
          ))}
        </ol>
      </div>
      <div aria-hidden className="mx-auto w-[200px] rounded-[28px] border-[6px] border-[#023d39] bg-[#efeae2] p-3 shadow-[0_8px_24px_rgba(2,61,57,0.2)]">
        <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-[#023d39]/30" />
        <div className="space-y-2 text-xs text-[#111b21]">
          <p className="max-w-[85%] rounded-xl rounded-tl-sm bg-white px-3 py-2">{t("mock1")}</p>
          <p className="ml-auto max-w-[85%] rounded-xl rounded-tr-sm bg-[#d9fdd3] px-3 py-2">{t("mock2")}</p>
          <p className="max-w-[85%] rounded-xl rounded-tl-sm bg-white px-3 py-2">{t("mock3")}</p>
        </div>
      </div>
    </section>
  );
}
