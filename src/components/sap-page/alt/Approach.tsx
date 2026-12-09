"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import type { SapPage } from "@/content/sap-pages";
import Intro from "../Intro";

/** B · "Plan as a Gantt": each step is a bar on a staircase timeline that grows into place, like a project plan. */
export function ApproachB({ page }: { page: Pick<SapPage, "approach"> }) {
  const root = useRef<HTMLElement>(null);
  const steps = page.approach.steps;
  const n = steps.length;
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.from(q("[data-intro] > *"), { y: 36, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 75%" } });
    gsap.timeline({ scrollTrigger: { trigger: q("[data-plan]")[0], start: "top 75%" } })
      .from(q("[data-bar]"), { scaleX: 0, transformOrigin: "left", duration: 1, stagger: 0.18, ease: "expo.inOut" })
      .from(q("[data-label]"), { y: 14, opacity: 0, duration: 0.8, stagger: 0.18, ease: "expo.out" }, 0.3);
  }, { scope: root });
  return (
    <section ref={root} className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-6">
        <Intro eyebrow="How we work" h2={page.approach.h2} intro={page.approach.intro} />
        <div data-plan className="mt-14 overflow-hidden rounded-[18px] ring-1 ring-navy/10">
          <div className="grid grid-cols-[1fr] border-b border-navy/10 bg-paper font-mono text-[11.5px] uppercase tracking-[0.14em] text-mute lg:grid-cols-[360px_1fr]">
            <div className="px-6 py-3">Phase</div>
            <div className="hidden px-6 py-3 lg:block">Timeline</div>
          </div>
          {steps.map((s, i) => (
            <div key={s.t} className="grid border-b border-navy/10 last:border-0 lg:grid-cols-[360px_1fr]">
              <div data-label className="px-6 py-5">
                <div className="flex items-baseline gap-3"><span className="font-mono text-[12px] text-brand">{String(i + 1).padStart(2, "0")}</span><h3 className="text-[18px] font-semibold tracking-tight text-navy">{s.t}</h3></div>
                <p className="mt-1.5 pl-8 text-[14.5px] leading-relaxed text-mute">{s.d}</p>
              </div>
              <div className="relative px-6 pb-5 lg:py-5" style={{ backgroundImage: "repeating-linear-gradient(90deg, transparent 0 calc(20% - 1px), rgba(16,36,79,.06) calc(20% - 1px) 20%)" }}>
                <div className="relative h-9 lg:mt-1">
                  <div data-bar className={`absolute inset-y-0 flex items-center rounded-[8px] px-3 font-mono text-[12px] ${i === n - 1 ? "bg-navy text-white" : "bg-brand/90 text-white"}`}
                    style={{ left: `${(i / n) * 100 * 0.92}%`, width: `${(1 / n) * 100 * 1.25}%`, minWidth: 120 }}>{s.w ?? ""}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** C · "Stacked cards": each step is a large card that sticks and stacks over the previous one as you scroll. */
export function ApproachC({ page }: { page: Pick<SapPage, "approach"> }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.from(q("[data-intro] > *"), { y: 36, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 75%" } });
    const cards = q("[data-card]") as HTMLElement[];
    cards.forEach((c, i) => {
      if (i === cards.length - 1) return;
      gsap.fromTo(c, { scale: 1, filter: "brightness(1)" }, { scale: 0.94, filter: "brightness(0.96)", ease: "none", scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top 20%", scrub: true } });
    });
  }, { scope: root });
  return (
    <section ref={root} className="bg-paper py-20 sm:py-28">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-5 sm:px-6 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start"><Intro eyebrow="How we work" h2={page.approach.h2} intro={page.approach.intro} /></div>
        <ol className="space-y-6">
          {page.approach.steps.map((s, i) => (
            <li data-card key={s.t} className="sticky origin-top rounded-[22px] bg-white p-8 shadow-[0_30px_60px_-35px_rgba(16,36,79,0.45)] ring-1 ring-navy/10 sm:p-10" style={{ top: `${96 + i * 18}px` }}>
              <div className="flex items-start justify-between gap-6">
                <span className="font-display text-[64px] leading-none text-navy/15 sm:text-[84px]">{String(i + 1).padStart(2, "0")}</span>
                {s.w && <span className="rounded-full bg-paper px-3 py-1.5 font-mono text-[12px] text-mute ring-1 ring-navy/10">{s.w}</span>}
              </div>
              <h3 className="mt-6 font-display text-[30px] leading-tight text-navy sm:text-[36px]">{s.t}</h3>
              <p className="mt-3 max-w-[560px] text-[16.5px] leading-relaxed text-mute">{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
