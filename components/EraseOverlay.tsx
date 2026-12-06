"use client";

import { useCallback, useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ERASE_EVENT } from "./EraseLink";

const ERASE_MS = 750; // the eraser crosses the page in this long, then the next page loads
const WRITE_MS = 800; // the new page "writes itself" in, left to right (CSS keyframes in globals.css)
const SAFETY_MS = 3000; // if navigation never lands, put the page back anyway

/**
 * Page change as a board being wiped and rewritten:
 * 1. an eraser crosses the screen and the page under it disappears (a CSS mask that follows it),
 * 2. the next page is opened,
 * 3. it appears left to right as if being written.
 * Everything is CSS on <html> (classes + custom properties), driven by one animation frame loop.
 */
export function EraseOverlay() {
  const eraserRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const raf = useRef(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const navigating = useRef(false);
  const busy = useRef(false);

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  /** Ends any transition and leaves the page exactly as it was. */
  const reset = useCallback(() => {
    cancelAnimationFrame(raf.current);
    clearTimers();
    const root = document.documentElement;
    root.classList.remove("erasing", "writing");
    root.style.removeProperty("--sweep");
    if (eraserRef.current) eraserRef.current.style.opacity = "0";
    navigating.current = false;
    busy.current = false;
  }, []);

  // The next page arrived: write it in, then clean up.
  useEffect(() => {
    if (!navigating.current) return;
    navigating.current = false;
    clearTimers();
    const root = document.documentElement;
    root.classList.remove("erasing");
    root.style.removeProperty("--sweep");
    root.classList.add("writing");
    timers.current.push(setTimeout(reset, WRITE_MS + 50));
  }, [pathname, reset]);

  // Back/Forward in the middle of a wipe: stop, and do not open the page that was clicked.
  useEffect(() => {
    window.addEventListener("popstate", reset);
    return () => {
      window.removeEventListener("popstate", reset);
      reset();
    };
  }, [reset]);

  useEffect(() => {
    const onGo = (e: Event) => {
      const href = (e as CustomEvent<{ href: string }>).detail.href;
      const eraser = eraserRef.current;
      if (busy.current || !eraser) {
        router.push(href);
        return;
      }
      reset();
      busy.current = true;
      router.prefetch(href);

      const root = document.documentElement;
      root.classList.add("erasing");
      eraser.style.opacity = "1";
      const w = eraser.offsetWidth;
      const start = performance.now();

      const frame = (now: number) => {
        const p = Math.min(1, (now - start) / ERASE_MS);
        const eased = p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2;
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const x = -w + eased * (vw + w * 2);
        // Scrub up and down a little while crossing, like a hand wiping a board.
        const y = vh * 0.42 + Math.sin(eased * Math.PI * 5) * vh * 0.14;
        eraser.style.transform = `translate(${x}px, ${y}px) rotate(${-8 + Math.sin(eased * Math.PI * 5) * 6}deg)`;
        root.style.setProperty("--sweep", `${((x + w / 2) / vw) * 100}%`);

        if (p < 1) {
          raf.current = requestAnimationFrame(frame);
          return;
        }
        eraser.style.opacity = "0";
        navigating.current = true;
        router.push(href);
        timers.current.push(setTimeout(reset, SAFETY_MS));
      };
      raf.current = requestAnimationFrame(frame);
    };

    window.addEventListener(ERASE_EVENT, onGo);
    return () => window.removeEventListener(ERASE_EVENT, onGo);
  }, [router, reset]);

  return (
    <div ref={eraserRef} className="eraser" aria-hidden="true">
      <span className="eraser-wood" />
      <span className="eraser-felt" />
    </div>
  );
}
