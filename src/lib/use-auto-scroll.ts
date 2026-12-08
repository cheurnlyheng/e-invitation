"use client";

import { useEffect } from "react";

const NAV_KEYS = new Set(["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "]);
const FIELD = "input, textarea, select, [contenteditable='true']";
const RESUME_DELAY_MS = 6500;
// Things a visitor operates rather than reads. Tapping one of these never resumes the scroll.
// Mark any other interactive block (like the photo gallery) with data-no-autoscroll.
const DYNAMIC = "a, button, input, textarea, select, label, summary, iframe, video, audio, [role='button'], [role='radio'], [role='dialog'], [contenteditable='true'], [data-no-autoscroll]";
const isInteractive = (target: EventTarget | null) => target instanceof Element && target.closest(DYNAMIC) !== null;

/**
 * Gently scrolls the page down on its own once the invitation is opened, like
 * the reference template.
 *  - Scrolling by hand pauses it until scrolling settles.
 *  - Tapping or clicking a plain part of the page resumes it immediately.
 *    Tapping something interactive does not: text boxes, buttons, links, the photo gallery
 *    (so a guest can type a wish or browse photos without the page sliding away).
 *  - It holds still while a pop-up (gift box, photo viewer) is open.
 *  - It is skipped entirely for visitors who prefer reduced motion.
 */
export function useAutoScroll(active: boolean, pxPerSecond = 51, startDelayMs = 1200) {
  useEffect(() => {
    if (!active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mountedAt = performance.now();
    let running = false;
    let raf = 0;
    let pos = 0;
    let last = 0;
    let timer = 0;
    let waitingForIdle = false;
    let touching = false;

    const popupOpen = () => document.querySelector('[role="dialog"]') !== null;
    const fieldFocused = () => document.activeElement?.matches(FIELD);

    const pause = () => {
      running = false;
      waitingForIdle = false;
      clearTimeout(timer);
      cancelAnimationFrame(raf);
    };

    const tick = (now: number) => {
      if (!running) return;
      const actual = window.scrollY;
      // A viewport or layout change can move the page without a user gesture.
      if (popupOpen() || Math.abs(actual - pos) > 4) {
        pos = actual;
        last = now;
        raf = requestAnimationFrame(tick);
        return;
      }
      const root = document.scrollingElement ?? document.documentElement;
      const max = Math.max(0, root.scrollHeight - root.clientHeight);
      pos = Math.min(max, pos + (Math.min(now - last, 50) / 1000) * pxPerSecond);
      last = now;
      const next = Math.round(pos);
      if (next !== Math.round(actual)) window.scrollTo(0, next);
      if (pos >= max) return pause();
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running || touching || fieldFocused()) return;
      clearTimeout(timer);
      waitingForIdle = false;
      running = true;
      pos = window.scrollY;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };

    const resumeWhenIdle = () => {
      waitingForIdle = true;
      clearTimeout(timer);
      timer = window.setTimeout(start, RESUME_DELAY_MS);
    };

    const onManualScroll = (e: Event) => {
      if (popupOpen()) return;
      pause();
      if (!isInteractive(e.target) && !fieldFocused()) resumeWhenIdle();
    };
    const onScroll = () => {
      // Momentum scrolling can keep moving the page after the finger has lifted.
      if (waitingForIdle) resumeWhenIdle();
    };
    const onTouchStart = () => { touching = true; };
    const onTouchEnd = (e: TouchEvent) => {
      touching = e.touches.length > 0;
      if (!touching && waitingForIdle) resumeWhenIdle();
    };
    const onKey = (e: KeyboardEvent) => {
      if (NAV_KEYS.has(e.key) && !fieldFocused()) onManualScroll(e);
    };
    const onFocus = (e: FocusEvent) => {
      if (e.target instanceof Element && e.target.matches(FIELD)) pause();
    };
    const onClick = (e: MouseEvent) => {
      // the tap on "Open" that revealed the page is still being delivered; it must not count
      if (e.timeStamp < mountedAt) return;
      if (isInteractive(e.target)) return;
      // wait a tick so a click that opens a pop-up is judged after the pop-up exists
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (!popupOpen()) start();
      }, 0);
    };

    timer = window.setTimeout(start, startDelayMs);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onManualScroll, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onManualScroll, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener("focusin", onFocus);
    window.addEventListener("click", onClick);

    return () => {
      pause();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onManualScroll);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onManualScroll);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("focusin", onFocus);
      window.removeEventListener("click", onClick);
    };
  }, [active, pxPerSecond, startDelayMs]);
}
