import { Baloo_2, Mukta } from "next/font/google";

import { LandingV2Runtime } from "./landing-v2-runtime";
import type { LandingLang } from "./init";
import { LANDING_V2_MARKUP } from "./markup";
import "./landing-v2.css";

const heading = Baloo_2({ subsets: ["latin", "devanagari"], weight: ["600", "700"], variable: "--lv2-head", display: "swap" });
const body = Mukta({ subsets: ["latin", "devanagari"], weight: ["400", "500", "700"], variable: "--lv2-body", display: "swap" });

const LANGS: readonly LandingLang[] = ["en", "hi", "mr"];

/** The approved landing page (Dec 2026) in English, Hindi or Marathi. */
export function LandingV2({ locale }: { locale: string }) {
  const lang: LandingLang = (LANGS as readonly string[]).includes(locale) ? (locale as LandingLang) : "en";
  return (
    <>
      <div
        id="lv2"
        className={`lv2 ${heading.variable} ${body.variable}`}
        dangerouslySetInnerHTML={{ __html: LANDING_V2_MARKUP[lang] }}
      />
      <LandingV2Runtime rootId="lv2" initial={lang} />
    </>
  );
}
