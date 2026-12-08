"use client";
import { useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";
import { INDUSTRIES, industryHref } from "@/content/home";
import { IndustriesIntro, IndustryVisual } from "./shared";

/** Variant A: "Hover-reveal list": large industry names; a preview card follows the cursor and swaps to the hovered industry. */
export default function IndustriesA() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const card = q("[data-float]")[0] as HTMLElement;
    const xTo = gsap.quickTo(card, "x", { duration: 0.6, ease: "power3" });
    const yTo = gsap.quickTo(card, "y", { duration: 0.6, ease: "power3" });
    const list = q("[data-list]")[0] as HTMLElement;
    const visuals = q("[data-vis]") as HTMLElement[];
    const move = (e: PointerEvent) => { const r = list.getBoundingClientRect(); xTo(e.clientX - r.left + 30); yTo(e.clientY - r.top - 120); };
    const enter = () => gsap.to(card, { opacity: 1, scale: 1, duration: 0.4, ease: "power3.out" });
    const leave = () => gsap.to(card, { opacity: 0, scale: 0.85, duration: 0.3 });
    list.addEventListener("pointermove", move); list.addEventListener("pointerenter", enter); list.addEventListener("pointerleave", leave);
    (q("[data-item]") as HTMLElement[]).forEach((it, i) => it.addEventListener("pointerenter", () => visuals.forEach((v, k) => gsap.to(v, { opacity: k === i ? 1 : 0, duration: 0.35 }))));
    gsap.from(q("[data-item]"), { yPercent: 100, opacity: 0, duration: 1, stagger: 0.05, ease: "expo.out", scrollTrigger: { trigger: list, start: "top 80%" } });
    gsap.from(q("[data-in-head] > *"), { y: 40, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 75%" } });
    return () => { list.removeEventListener("pointermove", move); list.removeEventListener("pointerenter", enter); list.removeEventListener("pointerleave", leave); };
  }, { scope: root });
  return (
    <section ref={root} className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-6"><IndustriesIntro /><Link href="/industries/" className="text-[15px] font-medium text-brand">All industries →</Link></div>
        <div data-list className="relative mt-10 grid gap-x-10 sm:mt-14 md:grid-cols-2">
          <div data-float className="pointer-events-none absolute left-0 top-0 z-20 h-[240px] w-[340px] scale-75 overflow-hidden rounded-2xl opacity-0 shadow-2xl">
            {INDUSTRIES.map((ind) => <div data-vis key={ind.slug} className="absolute inset-0 opacity-0"><IndustryVisual ind={ind} /></div>)}
          </div>
          {INDUSTRIES.map((ind, i) => (
            <Link data-item key={ind.slug} href={industryHref(ind)} className="group flex items-baseline justify-between gap-4 border-b border-navy/10 py-5">
              <span className="flex items-baseline gap-4">
                <span className="font-mono text-[12px] text-navy/35">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[23px] font-semibold tracking-[-0.025em] text-navy transition-all sm:text-[28px] xl:text-[30px] duration-500 group-hover:translate-x-2 group-hover:text-brand">{ind.name}</span>
                {ind.sap && <span className="rounded-full bg-brand/10 px-2 py-0.5 text-[11px] font-semibold text-brand">SAP</span>}
              </span>
              <span className="hidden text-right text-[14px] text-mute xl:block">{ind.line}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
