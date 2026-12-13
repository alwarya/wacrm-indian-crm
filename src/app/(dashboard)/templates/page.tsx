"use client";

import { FileText } from "lucide-react";
import { useTranslations } from "next-intl";

import { TemplateManager } from "@/components/settings/template-manager";

export default function TemplatesPage() {
  const t = useTranslations("Sidebar");
  return (
    <div className="mx-auto w-full max-w-[1400px] space-y-6">
      <h1 className="flex items-center gap-3 text-[28px] font-semibold tracking-tight text-primary">
        <FileText className="size-7" strokeWidth={1.5} aria-hidden />
        {t("templates")}
      </h1>
      <TemplateManager />
    </div>
  );
}
