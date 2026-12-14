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
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(apply);
    };

    apply();
    vv.addEventListener("resize", schedule);
    vv.addEventListener("scroll", schedule);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      vv.removeEventListener("resize", schedule);
      vv.removeEventListener("scroll", schedule);
      root.style.removeProperty("--vv-height");
      root.style.removeProperty("--vv-top");
      delete root.dataset.keyboard;
    };
  }, []);
}
