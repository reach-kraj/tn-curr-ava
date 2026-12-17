"use client";

import { useEffect } from "react";

/**
 * Phones: slide the top bar and bottom nav away while scrolling down, and bring them
 * back on any scroll up, near the top or bottom of the page, or while something in
 * them has focus. Sets `data-bars="hidden"` on <html>; CSS does the animation.
 */
export function useHideOnScroll(barSelector: string, mediaQuery: string) {
  useEffect(() => {
    const root = document.documentElement;
    const phone = matchMedia(mediaQuery);
    const SHOW_NEAR_TOP = 72;   // px: always show the bars this close to the top
    const DELTA = 10;           // px of travel in one direction before switching
    let lastY = scrollY;
    let travel = 0;
    let frame = 0;

    const setHidden = (hidden: boolean) => {
      if (hidden) root.dataset.bars = "hidden";
      else delete root.dataset.bars;
    };
    const barHasFocus = () => !!document.activeElement?.closest(barSelector);

    const update = () => {
      frame = 0;
      const y = Math.max(0, scrollY);
      const dy = y - lastY;
      lastY = y;
      if (!phone.matches || y < SHOW_NEAR_TOP || barHasFocus()) { travel = 0; setHidden(false); return; }
      if (innerHeight + y >= document.documentElement.scrollHeight - 4) { travel = 0; setHidden(false); return; }
      travel = Math.sign(dy) === Math.sign(travel) ? travel + dy : dy;
      if (travel > DELTA) setHidden(true);
      else if (travel < -DELTA) setHidden(false);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    const onFocus = () => { if (barHasFocus()) setHidden(false); };

    addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("focusin", onFocus);
    phone.addEventListener("change", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      document.removeEventListener("focusin", onFocus);
      phone.removeEventListener("change", onScroll);
      cancelAnimationFrame(frame);
      setHidden(false);
    };
  }, [barSelector, mediaQuery]);
}
