import type { ReactNode } from "react";
import { Baloo_2, Mukta, Plus_Jakarta_Sans } from "next/font/google";

import { LandingV2Runtime } from "./landing-v2-runtime";
import type { LandingLang } from "./init";
import { LANDING_V2_MARKUP } from "./markup";
import "./landing-v2.css";

const heading = Baloo_2({ subsets: ["latin", "devanagari"], weight: ["600", "700"], variable: "--lv2-head", display: "swap" });
const body = Mukta({ subsets: ["latin", "devanagari"], weight: ["400", "500", "700"], variable: "--lv2-body", display: "swap" });
const heroDisplay = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["700", "800"], variable: "--lv2-hero-font", display: "swap" });

const LANGS: readonly LandingLang[] = ["en", "hi", "mr"];
const SPLIT_MARKER = '<section id="who"';

/** The approved landing page (Dec 2026) in English, Hindi or Marathi. */
export function LandingV2({
  locale,
  kakajiSlot,
}: {
  locale: string;
  kakajiSlot?: ReactNode;
}) {
  const lang: LandingLang = (LANGS as readonly string[]).includes(locale) ? (locale as LandingLang) : "en";
  const html = LANDING_V2_MARKUP[lang];
  const splitIdx = kakajiSlot ? html.indexOf(SPLIT_MARKER) : -1;

  if (splitIdx === -1) {
    return (
      <>
        <div
          id="lv2"
          className={`lv2 ${heading.variable} ${body.variable} ${heroDisplay.variable}`}
          dangerouslySetInnerHTML={{ __html: html }}
        />
        <LandingV2Runtime rootId="lv2" initial={lang} />
      </>
    );
  }

  const beforeWho = html.slice(0, splitIdx);
  const fromWho = html.slice(splitIdx);

  return (
    <>
      <div id="lv2" className={`lv2 ${heading.variable} ${body.variable} ${heroDisplay.variable}`}>
        <div dangerouslySetInnerHTML={{ __html: beforeWho }} />
        {kakajiSlot}
        <div dangerouslySetInnerHTML={{ __html: fromWho }} />
      </div>
      <LandingV2Runtime rootId="lv2" initial={lang} />
    </>
  );
}
