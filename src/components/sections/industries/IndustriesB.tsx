"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";
import { INDUSTRIES } from "@/content/home";
import Glyph from "@/components/ui/Glyph";
import { IndustriesIntro, IndustryVisual } from "./shared";

/** Variant B: "Expanding panels": the five SAP-heavy industries as tall panels that widen on hover; the rest as chips below. */
export default function IndustriesB() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(0);
  const top = INDUSTRIES.filter((i) => i.sap);
  const rest = INDUSTRIES.filter((i) => !i.sap);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.from(q("[data-panel]"), { y: 120, opacity: 0, duration: 1.2, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: q("[data-panels]")[0], start: "top 80%" } });
    gsap.from(q("[data-chip]"), { y: 20, opacity: 0, duration: 0.7, stagger: 0.05, ease: "expo.out", scrollTrigger: { trigger: q("[data-chips]")[0], start: "top 90%" } });
    gsap.from(q("[data-in-head] > *"), { y: 40, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 75%" } });
  }, { scope: root });
  return (
    <section ref={root} className="bg-ink py-28 text-white">
      <div className="mx-auto max-w-[1320px] px-6">
        <IndustriesIntro dark />
        <div data-panels className="mt-14 flex h-[520px] gap-3">
          {top.map((ind, i) => (
            <Link data-panel key={ind.slug} href={`/industries/${ind.slug}/`} onPointerEnter={() => setOpen(i)} className="relative overflow-hidden rounded-3xl transition-[flex-grow] duration-700 ease-[cubic-bezier(.16,1,.3,1)]" style={{ flexGrow: open === i ? 4 : 1, flexBasis: 0 }}>
              <IndustryVisual ind={ind} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <div className="flex items-center gap-3"><span className="grid size-10 shrink-0 place-items-center rounded-full bg-white/15 backdrop-blur"><Glyph n={ind.icon} /></span>
                  <span className={`whitespace-nowrap text-[22px] font-semibold tracking-tight transition-opacity duration-500 ${open === i ? "opacity-100" : "opacity-0 lg:opacity-0"}`}>{ind.name}</span></div>
                <p className={`mt-3 max-w-[380px] text-[15px] text-white/75 transition-all duration-500 ${open === i ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}>{ind.line} SAP EPPM, PS and S/4HANA set up for the way these projects run.</p>
              </div>
              <span className={`absolute left-6 top-6 origin-left -rotate-90 translate-y-[140px] whitespace-nowrap text-[15px] font-semibold transition-opacity ${open === i ? "opacity-0" : "opacity-100"}`}>{ind.name}</span>
            </Link>
          ))}
        </div>
        <div data-chips className="mt-8 flex flex-wrap gap-3">
          <span className="mr-2 self-center text-[14px] text-white/50">Also serving</span>
          {rest.map((ind) => (
            <Link data-chip key={ind.slug} href={`/industries/${ind.slug}/`} className="flex items-center gap-2 rounded-full bg-white/[0.06] px-4 py-2 text-[14px] ring-1 ring-white/10 transition hover:bg-white hover:text-ink"><Glyph n={ind.icon} className="size-4" />{ind.name}</Link>
          ))}
        </div>
      </div>
    </section>
  );
}
