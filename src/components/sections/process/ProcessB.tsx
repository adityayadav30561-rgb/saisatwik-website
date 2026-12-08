"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { GOVERNANCE, PHASES } from "@/content/reach";
import { ProcessIntro } from "./shared";

/** Variant B: "Horizontal track": the section pins and the six phases slide past as one wide strip with a progress rail. */
export default function ProcessB() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const strip = q("[data-strip]")[0] as HTMLElement;
    const dist = () => strip.scrollWidth - window.innerWidth + 48;
    const tl = gsap.timeline({ scrollTrigger: { trigger: q("[data-pin]")[0], start: "top top", end: () => `+=${dist()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true } });
    tl.to(strip, { x: () => -dist(), ease: "none" }, 0).fromTo(q("[data-rail]"), { scaleX: 0 }, { scaleX: 1, ease: "none" }, 0);
    gsap.from(q("[data-in]"), { y: 40, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 70%" } });
  }, { scope: root });

  return (
    <section ref={root} className="relative bg-ink text-white">
      <div data-pin className="flex h-screen flex-col justify-center overflow-hidden">
        <div className="mx-auto w-full max-w-[1320px] px-6"><ProcessIntro dark /></div>
        <div data-strip className="mt-12 flex w-max gap-5 pl-[max(24px,calc((100vw-1320px)/2+24px))] pr-6">
          {PHASES.map((p, i) => (
            <article key={p.k} className="relative flex h-[340px] w-[400px] shrink-0 flex-col rounded-[28px] bg-white/[0.05] p-8 ring-1 ring-white/10">
              <div className="flex items-center justify-between"><span className="font-display text-[64px] italic leading-none text-glow/80">{i + 1}</span><span className="rounded-full bg-white/10 px-3 py-1 font-mono text-[12px] text-white/70">{p.w}</span></div>
              <h3 className="mt-5 text-[28px] font-semibold tracking-tight">{p.t}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/60">{p.d}</p>
              <div className="mt-auto flex flex-wrap gap-2">{p.out.map((o) => <span key={o} className="rounded-full bg-glow/15 px-3 py-1 text-[12.5px] text-glow">{o}</span>)}</div>
            </article>
          ))}
          <article className="flex h-[340px] w-[400px] shrink-0 flex-col rounded-[28px] bg-brand p-8">
            <div className="text-[13px] font-medium uppercase tracking-[0.16em] text-white/70">Throughout</div>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-[15px]">{GOVERNANCE.map((g) => <li key={g}>✓ {g}</li>)}</ul>
          </article>
        </div>
        <div className="mx-auto mt-10 w-full max-w-[1320px] px-6"><div className="h-[3px] rounded-full bg-white/10"><div data-rail className="h-full origin-left rounded-full bg-gradient-to-r from-glow to-mint" /></div></div>
      </div>
    </section>
  );
}
