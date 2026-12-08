"use client";
import { useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";
import { MIGRATION_PATHS } from "@/content/home";

const YEARS = [2024, 2025, 2026, 2027, 2028, 2029, 2030];
const pos = (y: number) => ((y - 2024) / 7) * 100; // % along the bar (2024 → end of 2030)

/** Variant B: "Scroll timeline": light section; a 2024–2030 support timeline fills as you scroll, then the three migration paths. */
export default function EccB() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const today = pos(2026 + 342 / 365);
    gsap.fromTo(q("[data-fill]"), { width: "0%" }, { width: `${today}%`, ease: "none", scrollTrigger: { trigger: q("[data-timeline]")[0], start: "top 80%", end: "top 35%", scrub: 0.6 } });
    gsap.fromTo(q("[data-today]"), { left: "0%" }, { left: `${today}%`, ease: "none", scrollTrigger: { trigger: q("[data-timeline]")[0], start: "top 80%", end: "top 35%", scrub: 0.6 } });
    gsap.from(q("[data-in]"), { y: 40, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 75%" } });
    gsap.from(q("[data-path]"), { y: 60, opacity: 0, duration: 1, stagger: 0.12, ease: "expo.out", scrollTrigger: { trigger: q("[data-paths]")[0], start: "top 85%" } });
  }, { scope: root });
  return (
    <section ref={root} className="bg-paper py-28">
      <div className="mx-auto max-w-[1320px] px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[720px]">
            <div data-in className="text-[13px] font-medium uppercase tracking-[0.18em] text-brand">ECC → S/4HANA</div>
            <h2 data-in className="mt-4 text-balance text-[40px] font-semibold leading-[1.05] tracking-[-0.035em] text-navy sm:text-[52px]">The clock on SAP ECC is already running.</h2>
          </div>
          <Link data-in href="/services/sap/s4hana-migration/" className="rounded-full bg-navy px-6 py-3.5 text-[15px] font-medium text-white transition hover:bg-brand">Plan your migration →</Link>
        </div>

        <div data-timeline className="relative mt-16 pt-10">
          <div className="relative h-14 overflow-hidden rounded-2xl bg-white ring-1 ring-navy/10">
            <div className="absolute inset-y-0 left-0 bg-[#dbe7ff]" style={{ width: `${pos(2028)}%` }} />
            <div className="absolute inset-y-0 bg-[repeating-linear-gradient(135deg,#fde7c7_0_10px,#fff4e5_10px_20px)]" style={{ left: `${pos(2028)}%`, right: 0 }} />
            <div data-fill className="absolute inset-y-0 left-0 bg-brand/80" />
            <div className="absolute inset-y-0 left-4 flex items-center text-[13px] font-semibold text-navy">ECC mainstream maintenance</div>
            <div className="absolute inset-y-0 flex items-center pl-4 text-[13px] font-semibold text-[#9a5b00]" style={{ left: `${pos(2028)}%` }}>Extended maintenance · extra fee</div>
          </div>
          <div data-today className="absolute top-0 -translate-x-1/2 text-center">
            <div className="whitespace-nowrap rounded-full bg-navy px-3 py-1 text-[12px] font-semibold text-white">Today</div>
            <div className="mx-auto h-[66px] w-[2px] bg-navy" />
          </div>
          <div className="absolute top-0 -translate-x-1/2 text-center" style={{ left: `${pos(2028)}%` }}>
            <div className="whitespace-nowrap rounded-full bg-[#d97706] px-3 py-1 text-[12px] font-semibold text-white">31 Dec 2027</div>
            <div className="mx-auto h-[66px] w-[2px] bg-[#d97706]" />
          </div>
          <div className="relative mt-3 h-5 text-[12.5px] text-mute">
            {YEARS.map((y) => <span key={y} className="absolute -translate-x-1/2" style={{ left: `${pos(y)}%` }}>{y}</span>)}
          </div>
        </div>

        <div data-paths className="mt-16 grid gap-5 md:grid-cols-3">
          {MIGRATION_PATHS.map((p, i) => (
            <div data-path key={p.name} className="rounded-3xl bg-white p-7 ring-1 ring-navy/[0.07]">
              <div className="flex items-center justify-between"><span className="text-[13px] font-semibold uppercase tracking-[0.14em] text-brand">{p.sub}</span><span className="font-display text-[34px] italic text-navy/20">0{i + 1}</span></div>
              <h3 className="mt-2 text-[24px] font-semibold tracking-tight text-navy">{p.name}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-mute">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
