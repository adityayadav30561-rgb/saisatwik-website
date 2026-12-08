"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { GOVERNANCE, PHASES } from "@/content/reach";
import { ProcessIntro } from "./shared";

/** Variant A: "Drawn path": a centre line draws itself as you scroll; phases alternate sides and light up as the line reaches them. */
export default function ProcessA() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.from(q("[data-in]"), { y: 40, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 70%" } });
    gsap.fromTo(q("[data-fill]"), { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: q("[data-track]")[0], start: "top 60%", end: "bottom 60%", scrub: 0.5 } });
    q("[data-phase]").forEach((el) => {
      const side = el.getAttribute("data-phase") === "l" ? -60 : 60;
      gsap.from(el.querySelector("[data-card]"), { x: side, opacity: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 75%" } });
      gsap.to(el.querySelector("[data-node]"), { backgroundColor: "#2563eb", color: "#fff", scale: 1.15, duration: 0.4, scrollTrigger: { trigger: el, start: "top 60%", toggleActions: "play none none reverse" } });
    });
    gsap.from(q("[data-gov]"), { y: 20, opacity: 0, duration: 0.6, stagger: 0.05, ease: "expo.out", scrollTrigger: { trigger: q("[data-govs]")[0], start: "top 85%" } });
  }, { scope: root });

  return (
    <section ref={root} className="relative bg-white py-28">
      <div className="mx-auto max-w-[1180px] px-6">
        <div className="flex justify-center text-center [&_[data-in]]:mx-auto"><ProcessIntro /></div>
        <div data-track className="relative mt-20">
          <div className="absolute bottom-0 left-[27px] top-0 w-[2px] bg-navy/10 md:left-1/2 md:-translate-x-1/2"><div data-fill className="h-full w-full origin-top bg-gradient-to-b from-brand to-mint" /></div>
          <ol className="space-y-10">
            {PHASES.map((p, i) => {
              const left = i % 2 === 0;
              return (
                <li key={p.k} data-phase={left ? "l" : "r"} className="relative grid grid-cols-[56px_1fr] md:grid-cols-[1fr_80px_1fr]">
                  <div className="flex justify-center md:col-start-2 md:row-start-1"><span data-node className="relative z-10 grid size-14 place-items-center rounded-full bg-paper text-[15px] font-semibold text-navy ring-4 ring-white">{String(i + 1).padStart(2, "0")}</span></div>
                  <div data-card className={`rounded-3xl bg-paper p-7 ring-1 ring-navy/8 md:row-start-1 ${left ? "md:col-start-1 md:text-right" : "md:col-start-3"}`}>
                    <div className={`flex items-baseline gap-3 ${left ? "md:flex-row-reverse" : ""}`}><h3 className="text-[24px] font-semibold tracking-tight text-navy">{p.t}</h3><span className="font-mono text-[12.5px] text-brand">{p.w}</span></div>
                    <p className="mt-2 text-[15px] leading-relaxed text-mute">{p.d}</p>
                    <div className={`mt-4 flex flex-wrap gap-2 ${left ? "md:justify-end" : ""}`}>{p.out.map((o) => <span key={o} className="rounded-full bg-white px-3 py-1 text-[12.5px] font-medium text-navy ring-1 ring-navy/10">✓ {o}</span>)}</div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
        <div data-govs className="mt-20 rounded-3xl bg-navy p-8 text-white">
          <div className="text-[13px] font-medium uppercase tracking-[0.16em] text-glow">In every phase</div>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {GOVERNANCE.map((g, i) => <div data-gov key={g} className="rounded-2xl bg-white/[0.06] px-4 py-3.5 ring-1 ring-white/10"><span className="font-mono text-[11px] text-white/40">{String(i + 1).padStart(2, "0")}</span><div className="text-[15px] font-medium">{g}</div></div>)}
          </div>
        </div>
      </div>
    </section>
  );
}
