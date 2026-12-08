"use client";
import { useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";
import { INDUSTRIES, industryHref } from "@/content/home";
import Glyph from "@/components/ui/Glyph";
import { IndustriesIntro, IndustryVisual } from "./shared";

/** Variant C: "Photo grid": 4-column cards with photos or tinted art; image parallax inside each card; staggered rise. */
export default function IndustriesC() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.from(q("[data-card]"), { y: 80, opacity: 0, duration: 1.1, stagger: { each: 0.06, grid: "auto", from: "start" }, ease: "expo.out", scrollTrigger: { trigger: q("[data-grid]")[0], start: "top 85%" } });
    (q("[data-card]") as HTMLElement[]).forEach((c) => gsap.fromTo(c.querySelector("[data-img]"), { yPercent: -8 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: c, start: "top bottom", end: "bottom top", scrub: true } }));
    gsap.from(q("[data-in-head] > *"), { y: 40, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 75%" } });
  }, { scope: root });
  return (
    <section ref={root} className="bg-paper py-28">
      <div className="mx-auto max-w-[1320px] px-6">
        <IndustriesIntro />
        <div data-grid className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.map((ind, i) => (
            <Link data-card key={ind.slug} href={industryHref(ind)} className={`group relative overflow-hidden rounded-3xl text-white ${i === 0 ? "lg:col-span-2 lg:row-span-2" : ""} ${i === 0 ? "min-h-[460px]" : "min-h-[220px]"}`}>
              <div data-img className="absolute -inset-y-[10%] inset-x-0 transition-transform duration-700 group-hover:scale-105"><IndustryVisual ind={ind} /></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                <div>
                  {ind.sap && <span className="mb-2 inline-block rounded-full bg-white/20 px-2 py-0.5 text-[11px] font-semibold backdrop-blur">SAP focus</span>}
                  <div className={`font-semibold tracking-tight ${i === 0 ? "text-[32px]" : "text-[19px]"}`}>{ind.name}</div>
                  <div className={`text-white/70 ${i === 0 ? "text-[15px]" : "text-[13px]"}`}>{ind.line}</div>
                </div>
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white/15 backdrop-blur transition group-hover:bg-white group-hover:text-ink"><Glyph n="arrow" className="size-4" /></span>
              </div>
            </Link>
          ))}
          <Link data-card href="/industries/" className="flex min-h-[220px] flex-col justify-between rounded-3xl bg-navy p-5 text-white transition hover:bg-brand">
            <Glyph n="globe" className="size-8 text-white/60" />
            <div><div className="text-[19px] font-semibold">All industries</div><div className="text-[13px] text-white/70">See how we work in each sector →</div></div>
          </Link>
        </div>
      </div>
    </section>
  );
}
