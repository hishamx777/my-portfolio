"use client";

import { useCallback, useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { DUST_EVENT } from "./DustLink";

type Particle = { x: number; y: number; vx: number; vy: number; delay: number; color: string };

const SWEEP_MS = 900; // page fades left to right over this long
const NAVIGATE_AT = 950; // then the next chapter is shown
const LIFE_MS = 900; // how long one grain drifts before it is gone
const SAFETY_MS = 3000; // if navigation never lands, put the page back anyway

const pct = (v: string) => {
  const n = parseFloat(v);
  return Number.isNaN(n) ? 0.5 : n / 100;
};

/** Reads the visible part of an <img> (object-fit: cover) into grains. */
function grainsFrom(img: HTMLImageElement, step: number, vw: number, vh: number): Particle[] {
  const r = img.getBoundingClientRect();
  if (!img.complete || !img.naturalWidth || r.bottom < 0 || r.top > vh || r.width < 8) return [];
  const w = Math.round(r.width);
  const h = Math.round(r.height);
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d", { willReadFrequently: true });
  if (!ctx) return [];
  const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
  const [px, py = "50%"] = getComputedStyle(img).objectPosition.split(" ");
  const sw = w / scale;
  const sh = h / scale;
  const sx = (img.naturalWidth - sw) * pct(px);
  const sy = (img.naturalHeight - sh) * pct(py);
  let data: Uint8ClampedArray;
  try {
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
    data = ctx.getImageData(0, 0, w, h).data;
  } catch {
    return [];
  }
  const out: Particle[] = [];
  for (let y = 0; y < h; y += step) {
    for (let x = 0; x < w; x += step) {
      const i = (y * w + x) * 4;
      const gx = r.left + x;
      out.push({
        x: gx,
        y: r.top + y,
        vx: 60 + Math.random() * 200,
        vy: -30 - Math.random() * 170,
        delay: (Math.max(0, gx) / vw) * 520 + Math.random() * 260,
        color: `rgb(${data[i]},${data[i + 1]},${data[i + 2]})`,
      });
    }
  }
  return out;
}

export function DustOverlay() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const hidden = useRef<HTMLElement[]>([]);
  const raf = useRef(0);
  const safety = useRef<ReturnType<typeof setTimeout>>(undefined);
  const busy = useRef(false);

  /** Puts the page back exactly as it was. With stopGrains it also ends the animation. */
  const restore = useCallback((stopGrains = true) => {
    if (stopGrains) {
      cancelAnimationFrame(raf.current);
      const c = canvasRef.current;
      c?.getContext("2d")?.clearRect(0, 0, c.width, c.height);
    }
    clearTimeout(safety.current);
    const root = document.documentElement;
    root.classList.remove("dusting");
    root.style.removeProperty("--sweep");
    root.style.removeProperty("--blur");
    hidden.current.forEach((el) => (el.style.visibility = ""));
    hidden.current = [];
    busy.current = false;
  }, []);

  // The new page arrived: show it, and let the last grains finish drifting over it.
  useEffect(() => restore(false), [pathname, restore]);
  // Back/Forward pressed mid-effect: stop everything, including the pending navigation.
  useEffect(() => {
    const abort = () => restore(true);
    window.addEventListener("popstate", abort);
    return () => {
      window.removeEventListener("popstate", abort);
      abort();
    };
  }, [restore]);

  useEffect(() => {
    const onGo = (e: Event) => {
      const href = (e as CustomEvent<{ href: string }>).detail.href;
      cancelAnimationFrame(raf.current); // grains still drifting from the last change
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (busy.current || !canvas || !ctx) {
        router.push(href);
        return;
      }
      busy.current = true;
      router.prefetch(href);

      // Size the drawing buffer to the canvas as it is laid out, and keep it in step on resize.
      let vw = canvas.clientWidth;
      let vh = canvas.clientHeight;
      const fit = () => {
        vw = canvas.clientWidth;
        vh = canvas.clientHeight;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = vw * dpr;
        canvas.height = vh * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      fit();
      window.addEventListener("resize", fit);

      const step = vw < 700 ? 5 : 6;
      const imgs = Array.from(document.querySelectorAll<HTMLImageElement>("main img"));
      const grains = imgs.flatMap((img) => grainsFrom(img, step, vw, vh));
      imgs.forEach((img) => {
        img.style.visibility = "hidden";
        hidden.current.push(img);
      });

      const root = document.documentElement;
      root.classList.add("dusting");
      const start = performance.now();
      let navigated = false;

      const frame = (now: number) => {
        const t = now - start;
        if (!navigated) {
          const p = Math.min(1, t / SWEEP_MS);
          root.style.setProperty("--sweep", `${-20 + p * 130}%`);
          root.style.setProperty("--blur", `${p * 3}px`);
        }

        ctx.clearRect(0, 0, vw, vh);
        let alive = false;
        for (const g of grains) {
          const age = t - g.delay;
          if (age > LIFE_MS) continue;
          alive = true;
          ctx.fillStyle = g.color;
          if (age < 0) {
            ctx.globalAlpha = 1;
            ctx.fillRect(g.x, g.y, step, step);
            continue;
          }
          const s = age / 1000;
          ctx.globalAlpha = 1 - age / LIFE_MS;
          const size = step * (1 - (age / LIFE_MS) * 0.6);
          ctx.fillRect(g.x + g.vx * s, g.y + g.vy * s - 40 * s * s, size, size);
        }
        ctx.globalAlpha = 1;

        if (!navigated && t >= NAVIGATE_AT) {
          navigated = true;
          router.push(href);
          safety.current = setTimeout(() => restore(false), SAFETY_MS);
        }
        if (alive || !navigated) {
          raf.current = requestAnimationFrame(frame);
        } else {
          ctx.clearRect(0, 0, vw, vh);
          window.removeEventListener("resize", fit);
        }
      };
      raf.current = requestAnimationFrame(frame);
    };

    window.addEventListener(DUST_EVENT, onGo);
    return () => window.removeEventListener(DUST_EVENT, onGo);
  }, [router, restore]);

  return <canvas ref={canvasRef} className="dust-canvas" aria-hidden="true" />;
}
