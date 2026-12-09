"use client";
import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import type { SapPage } from "@/content/sap-pages";
import Intro from "../Intro";

/** B · "Index": white page, sticky heading; each group is a big serif name with its items as quiet chips. */
export function ScopeB({ page }: { page: Pick<SapPage, "scope"> }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.from(q("[data-intro] > *"), { y: 36, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 75%" } });
    q("[data-group]").forEach((g: Element) => gsap.timeline({ scrollTrigger: { trigger: g, start: "top 85%" } })
      .from(g.querySelector("h3"), { y: 30, opacity: 0, duration: 1, ease: "expo.out" })
      .from(g.querySelectorAll("li"), { y: 12, opacity: 0, duration: 0.6, stagger: 0.04, ease: "expo.out" }, 0.15));
  }, { scope: root });
  return (
    <section ref={root} className="bg-white py-20 sm:py-28">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-5 sm:px-6 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start"><Intro eyebrow="Scope" h2={page.scope.h2} intro={page.scope.intro} /></div>
        <div className="border-t border-navy/15">
          {page.scope.groups.map((g, i) => (
            <div data-group key={g.t} className="grid gap-4 border-b border-navy/15 py-8 sm:grid-cols-[48px_1fr]">
              <span className="font-mono text-[12px] text-navy/40 sm:pt-3">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="font-display text-[30px] leading-tight text-navy">{g.t}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">{g.items.map((it) => <li key={it} className="rounded-full bg-paper px-3.5 py-1.5 text-[14px] text-navy/80 ring-1 ring-navy/10">{it}</li>)}</ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** C · "Navigator": navy band; group names as a vertical list on the left, the chosen group's items large on the right. */
export function ScopeC({ page }: { page: Pick<SapPage, "scope"> }) {
  const root = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 70%" } })
      .from(q("[data-intro] > *"), { y: 36, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out" })
      .from(q("[data-tab]"), { x: -20, opacity: 0, duration: 0.8, stagger: 0.05, ease: "expo.out" }, 0.2);
  }, { scope: root });
  useGSAP(() => {
    gsap.from(root.current!.querySelectorAll("[data-it]"), { y: 20, opacity: 0, duration: 0.6, stagger: 0.05, ease: "expo.out" });
  }, { scope: root, dependencies: [i] });
  const g = page.scope.groups[i];
  return (
    <section ref={root} className="bg-navy py-20 text-white sm:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-6">
        <Intro eyebrow="Scope" h2={page.scope.h2} intro={page.scope.intro} dark />
        <div className="mt-14 grid gap-8 lg:grid-cols-[340px_1fr] lg:gap-16">
          <div role="tablist" aria-orientation="vertical" className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
            {page.scope.groups.map((x, k) => (
              <div data-tab key={x.t} className="shrink-0 lg:w-full"><button role="tab" aria-selected={k === i} onClick={() => setI(k)} onMouseEnter={() => setI(k)}
                className={`flex shrink-0 items-center gap-4 rounded-[12px] px-4 py-3.5 text-left transition lg:w-full ${k === i ? "bg-white text-navy" : "text-white/60 hover:bg-white/5 hover:text-white"}`}>
                <span className={`font-mono text-[12px] ${k === i ? "text-brand" : "text-white/35"}`}>{String(k + 1).padStart(2, "0")}</span>
                <span className="whitespace-nowrap text-[17px] font-semibold tracking-tight">{x.t}</span>
                <span aria-hidden className={`ml-auto hidden lg:block ${k === i ? "text-brand" : "opacity-0"}`}>→</span>
              </button></div>
            ))}
          </div>
          <div role="tabpanel" className="rounded-[18px] bg-white/[0.04] p-7 ring-1 ring-white/10 sm:p-10">
            <div className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-glow">{g.t}</div>
            <ul key={i} className="mt-6 grid gap-x-10 gap-y-5 sm:grid-cols-2">
              {g.items.map((it) => <li data-it key={it} className="border-t border-white/15 pt-4 font-display text-[24px] leading-snug sm:text-[28px]">{it}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
