"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import DotMap, { Arcs, Pins, MAP_W, MAP_H } from "@/components/sections/locations/DotMap";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * "Pixel field": the logo's dissolving chevron, built from live pixels on a canvas.
 * Pixels are dense near the arrow's tip and scatter to the left, twinkle slowly and brighten near the cursor.
 */
export function PixelField() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!;
    const ctx = cv.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const CELL = 18;
    type P = { x: number; y: number; a: number; s: number; ph: number; sp: number; c: string };
    let pts: P[] = [], w = 0, h = 0, raf = 0, visible = true;
    const mouse = { x: -9999, y: -9999 };
    // Seeded random so the pattern is stable between resizes.
    let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

    function build() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = cv.clientWidth; h = cv.clientHeight;
      cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed = 7; pts = [];
      // Chevron like the logo's: a solid ">" whose arms dissolve into scattered pixels behind them.
      const tx = w * 0.965, cy = h * 0.4, span = Math.min(h * 0.36, w * 0.24), arm = span * 0.55, k = 1.0;
      // Copy sits in the middle; pixels there are dimmed so the headline always reads.
      const safe = (x: number, y: number) => { const nx = (x - w / 2) / (w * 0.34), ny = (y - h * 0.36) / (h * 0.32); return nx * nx + ny * ny < 1; };
      for (let y = CELL / 2; y < h; y += CELL) for (let x = CELL / 2; x < w; x += CELL) {
        const dy = Math.abs(y - cy), back = tx - x;
        const lead = dy * k, trail = lead + arm;
        let d = 0.018, kind = 0; // 0 dust, 1 solid arm, 2 dissolving tail
        if (dy <= span && back >= lead && back <= trail) { d = 0.97; kind = 1; }
        else if (dy <= span * 1.08 && back > trail && back < trail + span * 1.1) { d = 0.75 * (1 - (back - trail) / (span * 1.1)); kind = 2; }
        if (rnd() < d) {
          const dim = safe(x, y) ? 0.3 : 1;
          const a = kind === 1 ? 0.5 + rnd() * 0.2 : kind === 2 ? 0.2 + rnd() * 0.4 : 0.1 + rnd() * 0.25;
          const sz = kind === 1 ? CELL - 4 : kind === 2 ? 4 + rnd() * 8 : 2 + rnd() * 4;
          pts.push({ x, y, a: a * dim, s: sz, ph: rnd() * 6.28, sp: kind === 1 ? 0.2 : 0.4 + rnd() * 1.2, c: rnd() < 0.85 ? "37,99,235" : "96,165,250" });
        }
      }
    }
    function draw(t: number) {
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        const tw = reduce ? 1 : 0.65 + 0.35 * Math.sin(t * 0.001 * p.sp + p.ph);
        const md = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        const boost = md < 180 ? 1 - md / 180 : 0;
        const a = Math.min(1, p.a * tw + boost * 0.55);
        const s = p.s + boost * 4;
        ctx.fillStyle = `rgba(${p.c},${a})`;
        ctx.fillRect(p.x - s / 2, p.y - s / 2, s, s);
      }
    }
    const loop = (t: number) => { if (visible) draw(t); raf = requestAnimationFrame(loop); };
    build(); draw(0);
    if (!reduce) raf = requestAnimationFrame(loop);
    const ro = new ResizeObserver(() => { build(); draw(performance.now()); }); ro.observe(cv);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }); io.observe(cv);
    const onMove = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
    window.addEventListener("pointermove", onMove);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); window.removeEventListener("pointermove", onMove); };
  }, []);
  return <canvas ref={ref} aria-hidden className="absolute inset-0 -z-10 h-full w-full" />;
}

/** "Network map": the GCC and India dot map, full-bleed and dimmed; arcs fly from HQ to the Gulf cities. */
export function MapField() {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(ref);
    gsap.fromTo(q("[data-arc]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2.2, stagger: 0.25, ease: "power2.inOut", delay: 0.8 });
    gsap.to(q("[data-pulse]"), { scale: 3.2, opacity: 0, duration: 2.2, repeat: -1, ease: "power1.out", stagger: { each: 0.5, repeat: -1 } });
  }, { scope: ref });
  return (
    <div ref={ref} aria-hidden className="absolute inset-0 -z-10 opacity-35">
      <DotMap viewBox={`0 0 ${MAP_W} ${MAP_H}`} preserve="xMidYMid slice" className="h-full w-full"><Arcs /><Pins labels={false} /></DotMap>
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,11,26,0.55)_0%,rgba(5,11,26,0.2)_45%,#050b1a_100%)]" />
    </div>
  );
}

/** "Project photo": a site photograph graded into the brand navy. */
export function PhotoField() {
  return (
    <div aria-hidden className="absolute inset-0 -z-10">
      <Image src="/brand/hero-site.webp" alt="" fill priority sizes="100vw" className="object-cover object-[30%_40%] grayscale contrast-125" />
      <div className="absolute inset-0 bg-[#0b1d45] mix-blend-multiply" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,11,26,0.7)_0%,rgba(5,11,26,0.45)_40%,#050b1a_100%)]" />
    </div>
  );
}

/**
 * "Video": the montage from the current saisatwik.com homepage (compressed, greyscale, muted),
 * graded into brand navy. A soft scrim sits behind the headline only, so the footage stays visible elsewhere.
 * Pauses off-screen; shows the poster still for reduced-motion visitors.
 */
export function VideoField() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { v.pause(); v.removeAttribute("autoplay"); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <div aria-hidden className="absolute inset-0 -z-10 bg-ink">
      <video ref={ref} autoPlay muted loop playsInline preload="metadata" poster="/video/hero-poster.webp" className="absolute inset-0 h-full w-full object-cover opacity-90 contrast-[1.08]">
        <source src="/video/hero.webm" type="video/webm" />
        <source src="/video/hero.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-[#1b3a7a] mix-blend-multiply" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_44%_40%_at_50%_34%,rgba(5,11,26,0.72),rgba(5,11,26,0.25)_70%,transparent)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,11,26,0.45)_0%,transparent_22%,transparent_55%,#050b1a_96%)]" />
    </div>
  );
}
