"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import type { SapPage } from "@/content/sap-pages";
import Intro from "./Intro";

/** How the work runs: numbered steps on a line that draws itself across (down, on phones). */
export default function Approach({ page }: { page: Pick<SapPage, "name" | "approach"> }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const wide = window.matchMedia("(min-width: 1024px)").matches;
    gsap.timeline({ scrollTrigger: { trigger: q("[data-steps]")[0], start: "top 75%" } })
      .from(q("[data-line]"), wide ? { scaleX: 0, transformOrigin: "left", duration: 1.6, ease: "expo.inOut" } : { scaleY: 0, transformOrigin: "top", duration: 1.6, ease: "expo.inOut" })
      .from(q("[data-step]"), { y: 30, opacity: 0, duration: 0.9, stagger: 0.12, ease: "expo.out" }, 0.2);
    gsap.from(q("[data-intro] > *"), { y: 36, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 75%" } });
  }, { scope: root });
  const { approach } = page;
  const n = approach.steps.length;
  return (
    <section ref={root} className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-6">
        <Intro eyebrow="How we work" h2={approach.h2} intro={approach.intro} />
        <div data-steps className="relative mt-16">
          <div data-line aria-hidden className="absolute bottom-0 left-[15px] top-0 w-px bg-navy/15 lg:bottom-auto lg:left-0 lg:right-0 lg:top-[15px] lg:h-px lg:w-auto" />
          <ol className={`grid gap-10 lg:gap-8 ${n === 4 ? "lg:grid-cols-4" : "lg:grid-cols-5"}`}>
            {approach.steps.map((s, i) => (
              <li data-step key={s.t} className="relative grid grid-cols-[32px_1fr] gap-4 lg:block">
                <span className="relative z-10 grid size-8 place-items-center rounded-full bg-white font-mono text-[12px] text-brand ring-1 ring-brand/30">{i + 1}</span>
                <div className="lg:mt-6 lg:pr-4">
                  {s.w && <div className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-mute">{s.w}</div>}
                  <h3 className="mt-1.5 text-[19px] font-semibold leading-snug tracking-tight text-navy">{s.t}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-mute">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
