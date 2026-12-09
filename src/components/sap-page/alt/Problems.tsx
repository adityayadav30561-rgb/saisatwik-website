"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import type { SapPage } from "@/content/sap-pages";
import Intro from "../Intro";

const intro = (root: React.RefObject<HTMLElement | null>) => {
  const q = gsap.utils.selector(root);
  gsap.from(q("[data-intro] > *"), { y: 36, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 75%" } });
};

/** B · "Before / after cards": each problem is a card whose lower half (the outcome) slides up over a paper "today" half. */
export function ProblemsB({ page, outcome }: { page: Pick<SapPage, "name" | "problems">; outcome?: string }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    intro(root);
    const q = gsap.utils.selector(root);
    q("[data-card]").forEach((c: Element) => {
      gsap.timeline({ scrollTrigger: { trigger: c, start: "top 85%" } })
        .from(c, { y: 50, opacity: 0, duration: 1, ease: "expo.out" })
        .from(c.querySelector("[data-after]"), { yPercent: 40, opacity: 0, duration: 1, ease: "expo.out" }, 0.25);
    });
  }, { scope: root });
  return (
    <section ref={root} className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-6">
        <Intro eyebrow="Why it matters" h2={page.problems.h2} intro={page.problems.intro} />
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {page.problems.items.map((it, i) => (
            <article data-card key={i} className="flex flex-col overflow-hidden rounded-[18px] ring-1 ring-navy/10">
              <div className="bg-paper px-7 pb-8 pt-6">
                <div className="flex items-center justify-between font-mono text-[11.5px] uppercase tracking-[0.14em] text-mute"><span>Today</span><span>{String(i + 1).padStart(2, "0")}</span></div>
                <p className="mt-3 text-[16.5px] leading-relaxed text-mute">{it.p}</p>
              </div>
              <div data-after className="relative flex-1 bg-white px-7 pb-7 pt-6">
                <span className="absolute -top-4 left-7 grid size-8 place-items-center rounded-full bg-brand text-[14px] text-white">↓</span>
                <div className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-brand">{outcome ?? `With ${page.name}`}</div>
                <p className="mt-3 font-display text-[22px] leading-snug text-navy">{it.o}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** C · "Struck through": sticky heading left; on the right each problem is crossed out by a line drawn on scroll, and the outcome rises under it. */
export function ProblemsC({ page }: { page: Pick<SapPage, "problems"> }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.from(q("[data-intro] > *"), { y: 36, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 75%" } });
    q("[data-item]").forEach((row: Element) => {
      gsap.timeline({ scrollTrigger: { trigger: row, start: "top 70%", end: "top 35%", scrub: 0.8 } })
        .fromTo(row.querySelector("[data-p]"), { backgroundSize: "0% 2px" }, { backgroundSize: "100% 2px", color: "rgba(91,100,120,0.5)", ease: "none" })
        .fromTo(row.querySelector("[data-o]"), { y: 30, opacity: 0 }, { y: 0, opacity: 1, ease: "none" }, 0.3);
    });
  }, { scope: root });
  return (
    <section ref={root} className="bg-white py-20 sm:py-28">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-5 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start"><Intro eyebrow="Why it matters" h2={page.problems.h2} intro={page.problems.intro} /></div>
        <ol className="space-y-16">
          {page.problems.items.map((it, i) => (
            <li data-item key={i}>
              <div className="font-mono text-[12px] text-navy/40">{String(i + 1).padStart(2, "0")}</div>
              <p className="mt-3 text-[19px] leading-relaxed"><span data-p className="text-mute" style={{ backgroundImage: "linear-gradient(rgba(220,38,38,.6),rgba(220,38,38,.6))", backgroundRepeat: "no-repeat", backgroundPosition: "0 58%", backgroundSize: "0% 2px" }}>{it.p}</span></p>
              <p data-o className="mt-5 border-l-2 border-brand pl-5 font-display text-[26px] leading-snug text-navy sm:text-[30px]">{it.o}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
