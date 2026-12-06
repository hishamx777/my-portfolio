"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { DUST_EVENT } from "./DustLink";

type Particle = { x: number; y: number; vx: number; vy: number; delay: number; color: string };

const SWEEP_MS = 900; // page fades left to right over this long
const NAVIGATE_AT = 950; // then the next chapter is shown
const LIFE_MS = 900; // how long one grain drifts before it is gone

/** Reads the visible part of an <img> (honouring object-fit: cover) into grains. */
function grainsFrom(img: HTMLImageElement, step: number, vw: number): Particle[] {
  const r = img.getBoundingClientRect();
  if (!img.complete || !img.naturalWidth || r.bottom < 0 || r.top > window.innerHeight || r.width < 8) return [];
  const w = Math.round(r.width);
  const h = Math.round(r.height);
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d", { willReadFrequently: true });
  if (!ctx) return [];
  const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
  const [px, py] = getComputedStyle(img).objectPosition.split(" ").map((v) => parseFloat(v) / 100 || 0.5);
  const sw = w / scale;
  const sh = h / scale;
  const sx = (img.naturalWidth - sw) * px;
  const sy = (img.naturalHeight - sh) * py;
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
  const busy = useRef(false);

  // A new page has arrived: put everything back the way it was.
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("dusting");
    root.style.removeProperty("--sweep");
    root.style.removeProperty("--blur");
    hidden.current.forEach((el) => (el.style.visibility = ""));
    hidden.current = [];
    busy.current = false;
  }, [pathname]);

  useEffect(() => {
    const onGo = (e: Event) => {
      const href = (e as CustomEvent<{ href: string }>).detail.href;
      const canvas = canvasRef.current;
      if (busy.current || !canvas) {
        router.push(href);
        return;
      }
      busy.current = true;
      router.prefetch(href);

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = vw * dpr;
      canvas.height = vh * dpr;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        router.push(href);
        return;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const step = vw < 700 ? 5 : 6;
      const imgs = Array.from(document.querySelectorAll<HTMLImageElement>("main img"));
      const grains = imgs.flatMap((img) => grainsFrom(img, step, vw));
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
        const p = Math.min(1, t / SWEEP_MS);
        root.style.setProperty("--sweep", `${-20 + p * 130}%`);
        root.style.setProperty("--blur", `${p * 3}px`);

        ctx.clearRect(0, 0, vw, vh);
        let alive = false;
        for (const g of grains) {
          const age = t - g.delay;
          if (age < 0) {
            ctx.globalAlpha = 1;
            ctx.fillStyle = g.color;
            ctx.fillRect(g.x, g.y, step, step);
            alive = true;
            continue;
          }
          if (age > LIFE_MS) continue;
          alive = true;
          const s = age / 1000;
          ctx.globalAlpha = 1 - age / LIFE_MS;
          ctx.fillStyle = g.color;
          const size = step * (1 - (age / LIFE_MS) * 0.6);
          ctx.fillRect(g.x + g.vx * s, g.y + g.vy * s - 40 * s * s, size, size);
        }

        if (!navigated && t >= NAVIGATE_AT) {
          navigated = true;
          router.push(href);
        }
        if (alive || t < NAVIGATE_AT) {
          requestAnimationFrame(frame);
        } else {
          ctx.clearRect(0, 0, vw, vh);
        }
      };
      requestAnimationFrame(frame);
    };

    window.addEventListener(DUST_EVENT, onGo);
    return () => window.removeEventListener(DUST_EVENT, onGo);
  }, [router]);

  return <canvas ref={canvasRef} className="dust-canvas" aria-hidden="true" />;
}
