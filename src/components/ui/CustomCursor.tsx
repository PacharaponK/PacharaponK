"use client";

import { useEffect, useRef } from "react";

// Elements that turn the arrow royal blue.
const INTERACTIVE = '.hover-trigger, a[href], button, [role="button"], .cursor-pointer';
const DISABLED = ':disabled, [aria-disabled="true"]';
// Elements that keep the native cursor (text entry, zoom targets, preloader).
const NATIVE =
  '#preloader, input, select, textarea, [contenteditable]:not([contenteditable="false"]), .cursor-zoom-in, .cursor-zoom-out';

// State lives in classes on <html> and <body> instead of `:has(:hover)` selectors,
// which made the browser recheck styles across the whole page on every hover change.
export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const root = document.documentElement;
    let active = false;
    let native = false;
    let lastTarget: EventTarget | null = null;

    const setActive = (value: boolean) => {
      if (value === active) return;
      active = value;
      root.classList.toggle("custom-cursor", value);
    };

    const setNative = (value: boolean) => {
      if (value === native) return;
      native = value;
      root.classList.toggle("native-cursor", value);
    };

    const hideCursor = () => {
      setActive(false);
      lastTarget = null;
    };

    const moveCursor = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") {
        hideCursor();
        return;
      }

      cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      setActive(true);

      if (event.target !== lastTarget) {
        lastTarget = event.target;
        const el = event.target instanceof Element ? event.target : null;
        const interactive = el?.closest(INTERACTIVE);
        cursor.toggleAttribute("data-hover", !!interactive && !interactive.matches(DISABLED));
        setNative(!!el?.closest(NATIVE));
      }
    };

    window.addEventListener("pointermove", moveCursor, { passive: true });
    root.addEventListener("pointerleave", hideCursor);
    window.addEventListener("pointercancel", hideCursor);
    window.addEventListener("blur", hideCursor);

    return () => {
      window.removeEventListener("pointermove", moveCursor);
      root.removeEventListener("pointerleave", hideCursor);
      window.removeEventListener("pointercancel", hideCursor);
      window.removeEventListener("blur", hideCursor);
      root.classList.remove("custom-cursor", "native-cursor");
    };
  }, []);

  return <div ref={cursorRef} className="portfolio-cursor" aria-hidden="true" />;
}
