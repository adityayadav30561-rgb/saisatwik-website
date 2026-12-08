"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import type { SapPage } from "@/content/sap-pages";
import Intro from "./Intro";

/** What goes wrong today, and what changes: a ruled two-column list. */
export default function Problems({ page, outcome }: { page: Pick<SapPage, "name" | "problems">; outcome?: string }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.from(q("[data-intro] > *"), { y: 36, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 75%" } });
    q("[data-pair]").forEach((row: Element) => {
      gsap.timeline({ scrollTrigger: { trigger: row, start: "top 85%" } })
        .from(row.querySelector("[data-p]"), { y: 24, opacity: 0, duration: 0.9, ease: "expo.out" })
        .from(row.querySelector("[data-arrow]"), { scaleX: 0, transformOrigin: "left", duration: 0.7, ease: "expo.inOut" }, 0.15)
        .from(row.querySelector("[data-o]"), { y: 24, opacity: 0, duration: 0.9, ease: "expo.out" }, 0.3);
    });
  }, { scope: root });
  const { problems } = page;
  return (
    <section ref={root} className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-6">
        <Intro eyebrow="Why it matters" h2={problems.h2} intro={problems.intro} />
        <div className="mt-14 hidden grid-cols-[56px_1fr_72px_1fr] border-b border-navy/15 pb-3 font-mono text-[11.5px] uppercase tracking-[0.14em] text-mute md:grid">
          <span /><span>Today</span><span /><span className="text-brand">{outcome ?? `With ${page.name}, set up properly`}</span>
        </div>
        <ol className="max-md:mt-12 max-md:border-t max-md:border-navy/15">
          {problems.items.map((it, i) => (
            <li data-pair key={i} className="grid gap-3 border-b border-navy/15 py-7 md:grid-cols-[56px_1fr_72px_1fr] md:items-start md:gap-0 md:py-8">
              <span className="font-mono text-[12px] text-navy/40 md:pt-1.5">{String(i + 1).padStart(2, "0")}</span>
              <p data-p className="text-[17px] leading-relaxed text-mute md:pr-6">{it.p}</p>
              <span data-arrow aria-hidden className="hidden h-px w-10 self-center bg-brand md:mt-0 md:block md:self-start md:translate-y-[14px]" />
              <p data-o className="font-display text-[22px] leading-snug text-navy max-md:border-l-2 max-md:border-brand max-md:pl-4 sm:text-[24px]">{it.o}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
