"use client";
import { useRef } from "react";
import Image from "next/image";
import { gsap, SplitText, useGSAP, animateScreen } from "@/lib/gsap";
import Header from "@/components/Header";
import ScaledScreen from "@/components/ui/ScaledScreen";
import { Phone } from "@/components/ui/Frames";
import Launchpad from "@/components/sap/Launchpad";
import { HERO } from "@/content/site";
import { Ctas, Stats, countStats } from "./shared";

/** Variant A: "Command centre": dark stage, headline left, layered SAP + MAVRO + app composition right with mouse parallax. */
export default function HeroA() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const el = root.current!;
    const q = gsap.utils.selector(el);
    const split = SplitText.create(q("[data-hero-title]"), { type: "lines", mask: "lines" });
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.from(q("[data-header]"), { y: -30, opacity: 0, duration: 1 })
      .from(q("[data-eyebrow]"), { y: 16, opacity: 0, duration: 0.8 }, 0.1)
      .from(split.lines, { yPercent: 110, duration: 1.2, stagger: 0.09 }, 0.2)
      .from(q("[data-hero-sub]"), { y: 20, opacity: 0, duration: 1 }, 0.6)
      .from(q("[data-hero-cta]"), { y: 20, opacity: 0, duration: 1 }, 0.75)
      .from(q("[data-stat]"), { y: 20, opacity: 0, duration: 0.9, stagger: 0.07 }, 0.9)
      .from(q("[data-layer='back']"), { x: 120, y: -40, opacity: 0, duration: 1.6 }, 0.35)
      .from(q("[data-layer='main']"), { y: 80, rotateX: 22, opacity: 0, duration: 1.6 }, 0.45)
      .from(q("[data-layer='phone']"), { y: 160, rotate: -8, opacity: 0, duration: 1.5 }, 0.8)
      .from(q("[data-chip]"), { scale: 0.6, opacity: 0, duration: 0.8, stagger: 0.15, ease: "back.out(2)" }, 1.4);
    animateScreen(q("[data-layer='main']")[0], tl, 1.0);
    countStats(el, tl, 0.9);

    // ambient float on chips
    gsap.to(q("[data-chip]"), { y: "-=8", duration: 2.6, ease: "sine.inOut", yoyo: true, repeat: -1, stagger: 0.4, delay: 2.5 });

    // mouse parallax
    const stage = q("[data-stage]")[0] as HTMLElement;
    const layers = q("[data-depth]") as HTMLElement[];
    const movers = layers.map((l) => ({ x: gsap.quickTo(l, "x", { duration: 1, ease: "power3" }), y: gsap.quickTo(l, "y", { duration: 1, ease: "power3" }), d: parseFloat(l.dataset.depth!) }));
    const onMove = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5; const ny = (e.clientY - r.top) / r.height - 0.5;
      movers.forEach((m) => { m.x(nx * m.d * 40); m.y(ny * m.d * 30); });
    };
    el.addEventListener("pointermove", onMove);

    // glow drift + scroll exit
    gsap.to(q("[data-glow]"), { xPercent: 12, yPercent: -10, duration: 9, ease: "sine.inOut", yoyo: true, repeat: -1 });
    gsap.to(q("[data-stage]"), { yPercent: -12, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true } });
    return () => { el.removeEventListener("pointermove", onMove); split.revert(); };
  }, { scope: root });

  return (
    <section ref={root} className="relative isolate min-h-[100svh] overflow-hidden bg-ink text-white">
      <div className="grid-bg mask-radial absolute inset-0 -z-10" />
      <div data-glow className="absolute -right-40 top-10 -z-10 size-[720px] rounded-full bg-brand/30 blur-[140px]" />
      <div className="absolute -left-40 bottom-0 -z-10 size-[520px] rounded-full bg-[#1e3a8a]/40 blur-[120px]" />
      <Header />
      <div className="mx-auto grid max-w-[1320px] items-center gap-10 px-6 pb-16 pt-32 lg:grid-cols-12 lg:pt-36">
        <div className="lg:col-span-5">
          <div data-eyebrow className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-3 py-1.5 text-[12.5px] text-white/70 ring-1 ring-white/10">
            <span className="size-1.5 animate-pulse rounded-full bg-mint" />{HERO.eyebrow}<span className="text-white/35">·</span>{HERO.regions.join(" · ")}
          </div>
          <h1 data-hero-title className="text-balance text-[52px] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-[64px] xl:text-[72px]">
            SAP that runs the business. <span className="font-display font-normal italic tracking-[-0.01em] text-glow">Software</span> that grows it.
          </h1>
          <p data-hero-sub className="mt-6 max-w-[520px] text-[17px] leading-relaxed text-white/65">{HERO.sub}</p>
          <div className="mt-8"><Ctas /></div>
          <Stats compact className="mt-12" />
        </div>

        <div data-stage className="relative h-[560px] [perspective:1600px] lg:col-span-7 lg:h-[640px]">
          <div data-depth="0.4" className="absolute right-[-12%] top-0 w-[78%]">
            <div data-layer="back" className="overflow-hidden rounded-xl opacity-60 ring-1 ring-white/10 [transform:rotateY(-14deg)_rotateX(4deg)]">
              <Image src="/screens/mavro-leadership.webp" alt="MAVRO ERP leadership dashboard" width={1800} height={1260} className="w-full" priority />
            </div>
          </div>
          <div data-depth="0.8" className="absolute left-[2%] top-[14%] w-[92%]">
            <div data-layer="main" className="overflow-hidden rounded-xl bg-white shadow-[0_60px_140px_-30px_rgba(37,99,235,0.55)] ring-1 ring-white/15 [transform:rotateY(-10deg)_rotateX(5deg)]">
              <ScaledScreen width={1440} height={900}><Launchpad /></ScaledScreen>
            </div>
          </div>
          <div data-depth="1.4" className="absolute bottom-[-6%] right-[3%] w-[21%]">
            <div data-layer="phone"><Phone src="/screens/app-events-dark-1.webp" alt="Event Intelligence mobile app" priority /></div>
          </div>
          <div data-depth="1.8" className="absolute right-[2%] top-[8%]">
            <div data-chip className="flex items-center gap-2.5 rounded-2xl bg-white/95 px-4 py-3 text-[13px] text-ink shadow-2xl">
              <span className="grid size-8 place-items-center rounded-full bg-[#e8f8ee] text-[#188918]">✓</span>
              <span><b className="block">ZATCA clearance</b><span className="text-mute">INV-90044 · 200 OK · 1.8s</span></span>
            </div>
          </div>
          <div data-depth="2.2" className="absolute bottom-[4%] left-[0%]">
            <div data-chip className="rounded-2xl bg-ink-2/90 px-4 py-3 text-[13px] ring-1 ring-white/15 backdrop-blur">
              <div className="text-white/55">S/4HANA go-live</div>
              <div className="mt-1 flex items-center gap-2"><b className="text-[18px]">Week 12</b><span className="text-white/50">of 12</span></div>
              <div className="mt-2 h-1.5 w-40 overflow-hidden rounded-full bg-white/10"><div className="h-full w-full rounded-full bg-gradient-to-r from-brand to-mint" /></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
