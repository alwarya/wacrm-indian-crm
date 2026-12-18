"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { LOCALE_COOKIE } from "@/i18n/locales";

import { initLandingV2, type LandingLang } from "./init";

/**
 * Starts the landing page's animations and switches once the server
 * markup is on screen. The EN / हिं / मरा buttons switch the copy in place
 * and remember the choice in the same cookie the rest of the app reads.
 */
export function LandingV2Runtime({ rootId, initial }: { rootId: string; initial: LandingLang }) {
  const router = useRouter();
  useEffect(() => {
    const root = document.getElementById(rootId);
    if (!root) return;
    return initLandingV2(root, initial, (lang) => {
      document.cookie = `${LOCALE_COOKIE}=${lang}; path=/; max-age=31536000; samesite=lax`;
      router.refresh();
    });
  }, [rootId, initial, router]);
  return null;
}
