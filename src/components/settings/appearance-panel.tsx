"use client";

import { Check, MonitorSmartphone, Moon, SunMoon, Sun } from "lucide-react";

import { useTheme } from "@/hooks/use-theme";
import { MODE_PREFS, type ModePref } from "@/lib/themes";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";
import { SettingsPanelHead } from "./settings-panel-head";

/**
 * Appearance panel — System / Light / Dark.
 *
 * The brand palette is fixed (one green identity for every account),
 * so the only per-device choice is the mode. "System" (the default)
 * follows the phone or laptop's own light/dark setting. It applies
 * and persists immediately; no save button.
 *
 * Persistence: localStorage only (device-scoped). The boot script in
 * layout.tsx replays the choice before first paint.
 */
export function AppearancePanel() {
  const { mode, modePref, setModePref } = useTheme();
  const t = useTranslations("Settings.appearance");

  return (
    <section className="max-w-3xl animate-in fade-in-50 duration-200">
      <SettingsPanelHead title={t("title")} description={t("description")} />

      <div className="space-y-3">
        <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <SunMoon className="size-4 text-muted-foreground" />
          {t("mode")}
        </h3>

        <div
          role="radiogroup"
          aria-label={t("colorMode")}
          className="grid max-w-lg grid-cols-3 gap-2 sm:gap-3"
        >
          {MODE_PREFS.map((m) => (
            <ModeCard
              key={m}
              pref={m}
              isActive={m === modePref}
              onPick={() => setModePref(m)}
              hint={
                m === "system"
                  ? t("systemNow", { mode: t(`modes.${mode}`) })
                  : undefined
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}

const ICONS: Record<ModePref, typeof Sun> = {
  system: MonitorSmartphone,
  light: Sun,
  dark: Moon,
};

function ModeCard({
  pref,
  isActive,
  onPick,
  hint,
}: {
  pref: ModePref;
  isActive: boolean;
  onPick: () => void;
  hint?: string;
}) {
  const t = useTranslations("Settings.appearance");
  const Icon = ICONS[pref];
  return (
    <button
      type="button"
      role="radio"
      onClick={onPick}
      aria-checked={isActive}
      aria-label={t("useMode", { mode: t(`modes.${pref}`) })}
      className={cn(
        "relative flex min-h-[104px] min-w-0 flex-col items-center justify-center gap-2 rounded-xl border bg-card px-2 py-4 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        isActive
          ? "border-primary bg-primary/5 ring-1 ring-primary"
          : "border-border hover:bg-muted/40",
      )}
    >
      {isActive && (
        <span
          aria-hidden
          className="absolute right-2 top-2 flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground"
        >
          <Check className="size-3" strokeWidth={3} />
        </span>
      )}
      <span
        aria-hidden
        className={cn(
          "flex size-10 shrink-0 items-center justify-center rounded-full",
          isActive ? "bg-primary/15 text-primary" : "bg-muted text-foreground",
        )}
      >
        <Icon className="size-5" />
      </span>
      <span className="w-full truncate text-sm font-semibold capitalize text-foreground">
        {t(`modes.${pref}`)}
      </span>
      {hint && (
        <span className="-mt-1.5 w-full truncate text-xs text-muted-foreground">
          {hint}
        </span>
      )}
    </button>
  );
}
