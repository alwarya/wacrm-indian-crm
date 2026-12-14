"use client";

import { useEffect } from "react";

/**
 * Keeps two CSS variables on <html> in step with the *visual* viewport:
 *   --vv-height  the height the person can actually see
 *   --vv-top     how far the browser has panned the page down
 *
 * Why: iOS Safari ignores `interactive-widget=resizes-content` (set in the
 * root layout). When the keyboard opens it keeps the layout viewport (and so
 * `100dvh`) full height and pans the page instead, which pushes the app
 * header off the top and leaves the chat composer behind the keyboard's
 * accessory bar. Sizing the app shell to `--vv-height` and moving it down
 * by `--vv-top` pins it to the part of the screen that is still visible.
 *
 * It also sets `data-keyboard="open"` on <html> while the on-screen keyboard
 * is up (the visible height dropped well below the tallest seen at this
 * width), so phone chrome marked `.kb-hide` can step aside and leave room
 * for the conversation and the composer.
 *
 * iOS 26 Safari draws its floating address bar ("folloup.in") over the top
 * of the keyboard but still counts that strip as visible, so on iOS the
 * shell also leaves a small gap (`--kb-gap`, see globals.css) while the
 * keyboard is open. `data-ios` on <html> turns that on.
 *
 * Debug: open any page with `?vvdebug=1` to show the live numbers in a small
 * box (stays on for the tab; `?vvdebug=0` turns it off).
 *
 * On desktop and Android these equal `100dvh` and `0px`, so nothing changes.
 * While the person pinch-zooms (scale != 1) the variables are removed, so
 * zooming never shrinks the app.
 */
export function useVisualViewportVars() {
  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;
    const root = document.documentElement;
    let frame = 0;
    // Tallest visible height seen at the current width: the keyboard-closed
    // height. Reset when the width changes (rotation).
    let fullHeight = 0;
    let lastWidth = 0;
    const KEYBOARD_MIN_PX = 120;
    const timers: number[] = [];

    const ua = navigator.userAgent;
    const isIOS =
      /iP(hone|ad|od)/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
    if (isIOS) root.dataset.ios = "";

    const debug = readDebugFlag();
    const box = debug ? makeDebugBox() : null;

    const apply = () => {
      frame = 0;
      if (Math.abs(vv.scale - 1) > 0.01) {
        root.style.removeProperty("--vv-height");
        root.style.removeProperty("--vv-top");
        delete root.dataset.keyboard;
        return;
      }
      if (window.innerWidth !== lastWidth) {
        lastWidth = window.innerWidth;
        fullHeight = 0;
      }
      fullHeight = Math.max(fullHeight, vv.height, window.innerHeight);
      if (fullHeight - vv.height > KEYBOARD_MIN_PX) root.dataset.keyboard = "open";
      else delete root.dataset.keyboard;
      root.style.setProperty("--vv-height", `${Math.round(vv.height)}px`);
      root.style.setProperty("--vv-top", `${Math.max(0, Math.round(vv.offsetTop))}px`);
      if (box) {
        box.style.top = `${Math.round(vv.offsetTop) + 4}px`;
        box.textContent =
          `inner ${window.innerHeight} vv ${Math.round(vv.height)} top ${Math.round(vv.offsetTop)} ` +
          `scrollY ${Math.round(window.scrollY)} scale ${vv.scale.toFixed(2)} kb ${root.dataset.keyboard ?? "-"}`;
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(apply);
    };
    // Safari keeps adjusting for a moment after the keyboard animation, and
    // doesn't always send a last event, so measure again once it settles.
    const settle = () => {
      schedule();
      for (const ms of [120, 350, 700]) timers.push(window.setTimeout(schedule, ms));
    };

    apply();
    vv.addEventListener("resize", schedule);
    vv.addEventListener("scroll", schedule);
    window.addEventListener("scroll", schedule, { passive: true });
    document.addEventListener("focusin", settle);
    document.addEventListener("focusout", settle);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      timers.forEach((t) => window.clearTimeout(t));
      vv.removeEventListener("resize", schedule);
      vv.removeEventListener("scroll", schedule);
      window.removeEventListener("scroll", schedule);
      document.removeEventListener("focusin", settle);
      document.removeEventListener("focusout", settle);
      box?.remove();
      delete root.dataset.ios;
      root.style.removeProperty("--vv-height");
      root.style.removeProperty("--vv-top");
      delete root.dataset.keyboard;
    };
  }, []);
}

const DEBUG_KEY = "folloup:vvdebug";

function readDebugFlag(): boolean {
  try {
    const q = new URLSearchParams(window.location.search).get("vvdebug");
    if (q === "1") sessionStorage.setItem(DEBUG_KEY, "1");
    if (q === "0") sessionStorage.removeItem(DEBUG_KEY);
    return sessionStorage.getItem(DEBUG_KEY) === "1";
  } catch {
    return false;
  }
}

function makeDebugBox(): HTMLElement {
  const el = document.createElement("div");
  el.setAttribute("aria-hidden", "true");
  el.style.cssText =
    "position:fixed;left:4px;top:4px;z-index:2147483647;padding:2px 6px;border-radius:6px;" +
    "background:rgba(0,0,0,.75);color:#fff;font:11px/1.3 ui-monospace,monospace;pointer-events:none";
  document.body.appendChild(el);
  return el;
}
