"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import type { SapPage } from "@/content/sap-pages";
import Intro from "./Intro";

/** What's in scope: navy band, groups in a ruled grid. */
export default function Scope({ page }: { page: Pick<SapPage, "name" | "scope"> }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 70%" } })
      .from(q("[data-intro] > *"), { y: 36, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out" })
      .from(q("[data-group]"), { y: 40, opacity: 0, duration: 1, stagger: 0.07, ease: "expo.out" }, 0.2);
  }, { scope: root });
  const { scope } = page;
  return (
    <section ref={root} id="scope" className="scroll-mt-20 bg-navy py-20 text-white sm:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-6">
        <Intro eyebrow="Scope" h2={scope.h2} intro={scope.intro} dark />
        <div className={`mt-14 grid gap-px overflow-hidden rounded-[16px] bg-white/10 sm:grid-cols-2 ${scope.groups.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
          {scope.groups.map((g, i) => (
            <div data-group key={g.t} className="bg-navy p-6 sm:p-8">
              <div className="flex items-baseline gap-3"><span className="font-mono text-[12px] text-white/35">{String(i + 1).padStart(2, "0")}</span><h3 className="text-[19px] font-semibold tracking-tight">{g.t}</h3></div>
              <ul className="mt-5 space-y-2.5 text-[15px] text-white/70">
                {g.items.map((it) => <li key={it} className="flex gap-3"><span aria-hidden className="mt-[9px] h-px w-3 shrink-0 bg-glow" />{it}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
