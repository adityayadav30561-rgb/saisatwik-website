"use client";
import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { APP_CASES } from "@/content/home";
import { WorkIntro, Credit } from "./shared";

const STEPS = APP_CASES.flatMap((c) => c.screens.map((s) => ({ ...s, app: c.name, kind: c.kind, bg: c.bg })));

/** Variant C: "One phone, many screens": a single large phone pins in the centre; scrolling swaps its screen and captions, Apple-style. */
export default function WorkC() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const shots = q("[data-shot]") as HTMLElement[];
    const caps = q("[data-cap]") as HTMLElement[];
    gsap.set(shots.slice(1), { yPercent: 100 }); gsap.set(caps.slice(1), { opacity: 0, y: 30 });
    const tl = gsap.timeline({ scrollTrigger: { trigger: q("[data-pin]")[0], start: "top top", end: `+=${(shots.length - 1) * 70}%`, pin: true, scrub: 0.6, snap: 1 / (shots.length - 1) } });
    for (let i = 1; i < shots.length; i++) {
      tl.to(shots[i], { yPercent: 0, ease: "power2.inOut", duration: 1 }, i - 1)
        .to(shots[i - 1], { scale: 0.9, opacity: 0.4, ease: "power2.inOut", duration: 1 }, i - 1)
        .to(caps[i - 1], { opacity: 0, y: -30, duration: 0.4 }, i - 1)
        .to(caps[i], { opacity: 1, y: 0, duration: 0.4 }, i - 0.5)
        .to(q("[data-bg]"), { backgroundColor: STEPS[i].bg, duration: 1 }, i - 1);
    }
    gsap.from(q("[data-in-head] > *"), { y: 40, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 75%" } });
  }, { scope: root });
  return (
    <section ref={root} className="bg-white pt-28">
      <div className="mx-auto max-w-[1320px] px-6 pb-10"><WorkIntro center /></div>
      <div data-pin data-bg className="relative h-[100svh] overflow-hidden text-white" style={{ backgroundColor: STEPS[0].bg }}>
        <div className="mx-auto grid h-full max-w-[1320px] items-center gap-10 px-6 lg:grid-cols-[1fr_auto_1fr]">
          <div className="relative h-[200px]">
            {STEPS.map((s, i) => (
              <div data-cap key={i} className="absolute inset-0">
                <div className="text-[13px] font-semibold uppercase tracking-[0.14em] text-white/50">{s.kind}</div>
                <div className="mt-2 text-[40px] font-semibold leading-tight tracking-tight">{s.app}</div>
                <div className="mt-2 font-display text-[30px] italic text-glow">{s.label}</div>
              </div>
            ))}
          </div>
          <div className="relative aspect-[360/782] h-[78svh] rounded-[3rem] bg-[#0b0f19] p-3 shadow-[0_60px_120px_-30px_rgba(0,0,0,0.7)] ring-1 ring-white/15">
            <div className="relative h-full w-full overflow-hidden rounded-[2.4rem] bg-black">
              {STEPS.map((s, i) => (
                <div data-shot key={i} className="absolute inset-0"><Image src={s.src} alt={`${s.app}: ${s.label}`} fill sizes="400px" className="object-cover object-top" /></div>
              ))}
            </div>
            <div className="absolute left-1/2 top-5 h-6 w-[30%] -translate-x-1/2 rounded-full bg-black" />
          </div>
          <div className="hidden text-right lg:block">
            <div className="tabular text-[64px] font-semibold tracking-tight text-white/90">{STEPS.length}</div>
            <div className="text-[14px] text-white/50">real screens · 2 live apps</div>
            <div className="mt-6"><Credit dark /></div>
          </div>
        </div>
      </div>
    </section>
  );
}
