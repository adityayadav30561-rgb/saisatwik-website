"use client";
import { useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP, animateScreen } from "@/lib/gsap";
import ScaledScreen from "@/components/ui/ScaledScreen";
import { SAP_MODULES } from "@/content/sap";
import { SAP_SCREENS } from "@/components/sap/screens";
import { SectionIntro, DATA_NOTE } from "./shared";

/** Variant C: "Bento wall": all five screens at once in a bento grid; cards rise in and screens come alive as they enter. */
const LAYOUT: Record<string, string> = {
  eppm: "lg:col-span-4 lg:row-span-2",
  s4: "lg:col-span-2",
  drc: "lg:col-span-2",
  fico: "lg:col-span-3",
  sf: "lg:col-span-3",
};
const ORDER = ["eppm", "s4", "drc", "fico", "sf"] as const;
export default function SapC() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const el = root.current!;
    const q = gsap.utils.selector(el);
    gsap.from(q("[data-intro] > *"), { y: 40, opacity: 0, duration: 1, stagger: 0.1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 75%" } });
    (q("[data-bento]") as HTMLElement[]).forEach((c, i) => {
      const t = gsap.timeline({ scrollTrigger: { trigger: c, start: "top 88%" } });
      t.from(c, { y: 80, opacity: 0, scale: 0.97, duration: 1.1, ease: "expo.out", delay: (i % 3) * 0.08 });
      animateScreen(c.querySelector("[data-scr]")!, t, 0.3);
    });
    // hover: subtle 3D tilt that follows the pointer
    (q("[data-bento]") as HTMLElement[]).forEach((c) => {
      const rx = gsap.quickTo(c, "rotateX", { duration: 0.6, ease: "power3" });
      const ry = gsap.quickTo(c, "rotateY", { duration: 0.6, ease: "power3" });
      c.addEventListener("pointermove", (e) => { const r = c.getBoundingClientRect(); ry(((e.clientX - r.left) / r.width - 0.5) * 6); rx(-((e.clientY - r.top) / r.height - 0.5) * 6); });
      c.addEventListener("pointerleave", () => { rx(0); ry(0); });
    });
  }, { scope: root });

  return (
    <section ref={root} className="relative bg-white py-28">
      <div className="mx-auto max-w-[1320px] px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionIntro />
          <Link href="/services/sap/" className="rounded-full bg-navy px-5 py-3 text-[14px] font-medium text-white transition hover:bg-brand">All SAP services →</Link>
        </div>
        <div className="mt-14 grid grid-flow-dense gap-5 [perspective:2000px] lg:grid-cols-6">
          {ORDER.map((k) => SAP_MODULES.find((x) => x.key === k)!).map((m) => {
            const S = SAP_SCREENS[m.key];
            const big = m.key === "eppm";
            return (
              <Link data-bento href={m.href} key={m.key} className={`group relative flex flex-col overflow-hidden rounded-3xl bg-paper p-3 ring-1 ring-navy/[0.06] transition-shadow hover:shadow-[0_30px_80px_-30px_rgba(16,36,79,0.35)] ${LAYOUT[m.key]}`}>
                <div data-scr className="overflow-hidden rounded-2xl bg-white ring-1 ring-navy/[0.06]">
                  <ScaledScreen width={1440} height={900}><S /></ScaledScreen>
                </div>
                <div className={`flex flex-1 items-start justify-between gap-4 px-3 ${big ? "pb-3 pt-6" : "pb-2 pt-4"}`}>
                  <div>
                    <div className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-brand">{m.tag}</div>
                    <h3 className={`mt-1 font-semibold leading-snug tracking-tight text-navy ${big ? "text-[26px]" : "text-[17px]"}`}>{m.title}</h3>
                    {big && <p className="mt-2 max-w-[560px] text-[15px] leading-relaxed text-mute">{m.body}</p>}
                  </div>
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-navy ring-1 ring-navy/10 transition group-hover:bg-brand group-hover:text-white">→</span>
                </div>
              </Link>
            );
          })}
        </div>
        <p className="mt-4 text-[12px] text-mute">{DATA_NOTE}</p>
      </div>
    </section>
  );
}
