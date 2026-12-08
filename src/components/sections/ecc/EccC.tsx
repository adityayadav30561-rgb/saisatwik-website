"use client";
import { useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";
import { ECC_END, MIGRATION_PATHS } from "@/content/home";
import { useCountdown } from "@/components/ui/useCountdown";

/** Variant C: "Giant number + path diagram": a huge day count, and an SVG diagram that draws ECC → three paths → S/4HANA. */
export default function EccC() {
  const root = useRef<HTMLElement>(null);
  const t = useCountdown(ECC_END);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 70%" } });
    tl.from(q("[data-big]"), { yPercent: 40, opacity: 0, duration: 1.4, ease: "expo.out" })
      .from(q("[data-in]"), { y: 30, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out" }, 0.2)
      .from(q("[data-node='ecc']"), { scale: 0.6, opacity: 0, duration: 0.7, ease: "back.out(2)" }, 0.4)
      .fromTo(q("[data-wire]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.2, stagger: 0.12, ease: "power2.inOut" }, 0.7)
      .from(q("[data-node='path']"), { x: -20, opacity: 0, duration: 0.7, stagger: 0.12, ease: "expo.out" }, 1.1)
      .from(q("[data-node='s4']"), { scale: 0.6, opacity: 0, duration: 0.8, ease: "back.out(2)" }, 1.9);
    gsap.to(q("[data-pulse]"), { strokeDashoffset: -1, duration: 2.2, ease: "none", repeat: -1, delay: 2.4 });
  }, { scope: root });
  const ys = [70, 190, 310];
  return (
    <section ref={root} className="relative overflow-hidden bg-white py-28">
      <div className="mx-auto grid max-w-[1320px] items-center gap-12 px-6 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <div data-in className="text-[13px] font-medium uppercase tracking-[0.18em] text-[#d97706]">Until SAP ECC mainstream support ends</div>
          <div data-big className="mt-2 flex items-end gap-4">
            <span className="tabular bg-gradient-to-b from-navy to-brand bg-clip-text text-[150px] font-semibold leading-[0.85] tracking-[-0.06em] text-transparent sm:text-[200px]">{t ? t.d : "---"}</span>
            <span className="mb-4 text-[28px] font-medium text-navy/50">days</span>
          </div>
          <p data-in className="mt-6 max-w-[520px] text-[17px] leading-relaxed text-mute">On 31 December 2027 SAP ends mainstream maintenance for ECC 6.0. We help you choose the right path to S/4HANA, then run the migration with your teams.</p>
          <Link data-in href="/services/sap/s4hana-migration/" className="mt-8 inline-flex rounded-full bg-brand px-6 py-3.5 text-[15px] font-medium text-white shadow-[0_12px_40px_-10px_rgba(37,99,235,0.9)] transition hover:bg-navy">Get a migration roadmap →</Link>
        </div>
        <div className="relative h-[380px]">
          <svg viewBox="0 0 620 380" className="absolute inset-0 h-full w-full">
            {ys.map((y, i) => (
              <g key={i}>
                <path data-wire pathLength={1} strokeDasharray="1" d={`M120 190 C 200 190, 180 ${y}, 260 ${y}`} fill="none" stroke="#c7d7fe" strokeWidth="2" />
                <path data-wire pathLength={1} strokeDasharray="1" d={`M420 ${y} C 480 ${y}, 460 190, 520 190`} fill="none" stroke="#c7d7fe" strokeWidth="2" />
                <path data-pulse pathLength={1} strokeDasharray="0.08 0.92" d={`M120 190 C 200 190, 180 ${y}, 260 ${y}`} fill="none" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" />
              </g>
            ))}
          </svg>
          <div data-node="ecc" className="absolute left-0 top-1/2 grid size-[120px] -translate-y-1/2 place-items-center rounded-3xl bg-[#fff4e5] text-center ring-1 ring-[#f59e0b]/40">
            <div><div className="text-[22px] font-semibold text-[#9a5b00]">ECC 6.0</div><div className="text-[12px] text-[#9a5b00]/70">ends 2027</div></div>
          </div>
          {MIGRATION_PATHS.map((p, i) => (
            <div data-node="path" key={p.name} className="absolute w-[160px] -translate-y-1/2 rounded-2xl bg-white px-4 py-3 shadow-[0_10px_30px_-12px_rgba(16,36,79,0.35)] ring-1 ring-navy/10" style={{ left: `${(260 / 620) * 100}%`, top: `${(ys[i] / 380) * 100}%` }}>
              <div className="text-[15px] font-semibold text-navy">{p.name}</div>
              <div className="text-[12px] text-mute">{p.sub}</div>
            </div>
          ))}
          <div data-node="s4" className="absolute right-0 top-1/2 grid size-[120px] -translate-y-1/2 place-items-center rounded-3xl bg-gradient-to-br from-brand to-navy text-center text-white shadow-[0_20px_60px_-15px_rgba(37,99,235,0.8)]">
            <div><div className="text-[22px] font-semibold">S/4HANA</div><div className="text-[12px] text-white/70">cloud or on-prem</div></div>
          </div>
        </div>
      </div>
    </section>
  );
}
