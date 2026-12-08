"use client";
import { useRef } from "react";
import Image from "next/image";
import { gsap, SplitText, useGSAP, animateScreen } from "@/lib/gsap";
import Header from "@/components/Header";
import ScaledScreen from "@/components/ui/ScaledScreen";
import { BrowserFrame, Phone } from "@/components/ui/Frames";
import Launchpad from "@/components/sap/Launchpad";
import DrcCockpit from "@/components/sap/DrcCockpit";
import { HERO } from "@/content/site";
import { Ctas, Stats, countStats } from "./shared";

const WORDS = ["SAP S/4HANA", "ZATCA e-invoicing", "mobile apps", "ERP software", "cloud platforms"];

/** Variant C: "Editorial light": paper background, rotating capability word, a deck of real screens that shuffles every few seconds. */
export default function HeroC() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const el = root.current!;
    const q = gsap.utils.selector(el);
    const split = SplitText.create(q("[data-hero-title]"), { type: "lines", mask: "lines" });
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.from(q("[data-header]"), { y: -30, opacity: 0, duration: 1 })
      .from(split.lines, { yPercent: 110, duration: 1.2, stagger: 0.1 }, 0.15)
      .from(q("[data-hero-sub],[data-hero-cta],[data-eyebrow]"), { y: 20, opacity: 0, duration: 1, stagger: 0.1 }, 0.5)
      .from(q("[data-stat]"), { y: 20, opacity: 0, duration: 0.9, stagger: 0.07 }, 0.9)
      .from(q("[data-card]"), { y: 120, rotate: (i) => [-6, 4, -2, 8][i] ?? 0, opacity: 0, duration: 1.4, stagger: 0.12 }, 0.4);
    countStats(el, tl, 0.9);
    q("[data-card] [data-sapscreen]").forEach((s) => animateScreen(s, tl, 1.1));

    // rotating word
    const words = q("[data-word]") as HTMLElement[];
    gsap.set(words, { yPercent: 100, opacity: 0 }); gsap.set(words[0], { yPercent: 0, opacity: 1 });
    const wt = gsap.timeline({ repeat: -1, delay: 2 });
    words.forEach((w, i) => {
      const next = words[(i + 1) % words.length];
      wt.to(w, { yPercent: -100, opacity: 0, duration: 0.6, ease: "power3.in" }, "+=1.8")
        .fromTo(next, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.7, ease: "expo.out" }, "<0.35");
    });

    // deck shuffle: send front card to back
    const cards = q("[data-card]") as HTMLElement[];
    const pos = [
      { x: 0, y: 0, rotate: -2, scale: 1, zIndex: 4 },
      { x: 60, y: -50, rotate: 3, scale: 0.94, zIndex: 3 },
      { x: 110, y: -95, rotate: 6, scale: 0.88, zIndex: 2 },
    ];
    let order = cards.map((_, i) => i);
    const place = (dur = 0.9) => order.forEach((ci, slot) => gsap.to(cards[ci], { ...pos[Math.min(slot, 2)], opacity: slot > 2 ? 0 : 1, duration: dur, ease: "expo.inOut" }));
    gsap.delayedCall(0.01, () => place(0));
    const shuffle = () => {
      const front = cards[order[0]];
      gsap.timeline()
        .to(front, { x: -260, y: 60, rotate: -14, duration: 0.55, ease: "power3.in" })
        .add(() => { order = [...order.slice(1), order[0]]; place(); });
    };
    const id = window.setInterval(shuffle, 3600);
    return () => { window.clearInterval(id); split.revert(); };
  }, { scope: root });

  return (
    <section ref={root} className="relative isolate min-h-[100svh] overflow-hidden bg-paper text-ink">
      <div className="grid-bg-light mask-radial absolute inset-0 -z-10" />
      <div className="absolute -right-20 top-20 -z-10 size-[600px] rounded-full bg-brand/15 blur-[120px]" />
      <Header tone="light" />
      <div className="mx-auto grid max-w-[1320px] items-center gap-12 px-6 pb-16 pt-36 lg:grid-cols-2">
        <div>
          <div data-eyebrow className="mb-6 text-[13px] font-medium uppercase tracking-[0.18em] text-brand">{HERO.eyebrow}</div>
          <h1 data-hero-title className="text-balance text-[52px] font-semibold leading-[1.02] tracking-[-0.04em] text-navy sm:text-[68px]">
            One partner for SAP and the software around it.
          </h1>
          <div className="mt-5 flex items-center gap-3 text-[26px] font-medium tracking-tight text-navy/70">
            We deliver
            <span className="relative inline-block h-[44px] min-w-[320px] overflow-hidden align-bottom">
              {WORDS.map((w) => <span data-word key={w} className="absolute left-0 top-0 whitespace-nowrap font-display text-[34px] leading-[44px] italic text-brand">{w}</span>)}
            </span>
          </div>
          <p data-hero-sub className="mt-6 max-w-[540px] text-[17px] leading-relaxed text-mute">{HERO.sub}</p>
          <div className="mt-8"><Ctas dark={false} /></div>
          <Stats dark={false} className="mt-12" />
        </div>

        <div className="relative h-[560px]">
          <div data-card className="absolute left-0 top-[90px] w-[88%]">
            <BrowserFrame url="s4.alrimal.sa/ui#Shell-home"><div data-sapscreen><ScaledScreen width={1440} height={900}><Launchpad /></ScaledScreen></div></BrowserFrame>
          </div>
          <div data-card className="absolute left-0 top-[90px] w-[88%]">
            <BrowserFrame url="mavro.ai/finance"><Image src="/screens/mavro-finance.webp" alt="MAVRO ERP receivables dashboard" width={1800} height={1260} className="aspect-[1440/900] w-full object-cover object-top" /></BrowserFrame>
          </div>
          <div data-card className="absolute left-0 top-[90px] w-[88%]">
            <BrowserFrame url="s4.alrimal.sa/ui#eDocument-cockpit"><div data-sapscreen><ScaledScreen width={1440} height={900}><DrcCockpit /></ScaledScreen></div></BrowserFrame>
          </div>
          <div data-card className="absolute left-0 top-[90px] w-[88%]">
            <div className="flex aspect-[1440/932] items-center justify-center gap-6 rounded-xl bg-gradient-to-br from-[#3b2a1a] to-[#1c130b] p-8 shadow-2xl">
              <Phone src="/screens/app-ayurveda-1.webp" alt="Ayurveda app home" className="w-[26%]" />
              <Phone src="/screens/app-ayurveda-2.webp" alt="Ayurveda app product" className="w-[26%] -translate-y-4" />
              <Phone src="/screens/app-ayurveda-4.webp" alt="Ayurveda app wellness" className="w-[26%]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
