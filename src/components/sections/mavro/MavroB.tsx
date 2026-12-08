"use client";
import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { MAVRO } from "@/content/home";
import { MavroCopy } from "./shared";

/** Variant B: "Works with your ERP": animated integration diagram (SAP/Oracle/Tally → MAVRO Database → MAVRO App) over a dark stage. */
export default function MavroB() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const tl = gsap.timeline({ scrollTrigger: { trigger: q("[data-diagram]")[0], start: "top 75%" } });
    tl.from(q("[data-erp]"), { x: -40, opacity: 0, duration: 0.8, stagger: 0.1, ease: "expo.out" })
      .fromTo(q("[data-wire]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1, stagger: 0.08, ease: "power2.inOut" }, 0.3)
      .from(q("[data-hub]"), { scale: 0.7, opacity: 0, duration: 0.9, ease: "back.out(2)" }, 0.8)
      .from(q("[data-app]"), { x: 40, opacity: 0, duration: 0.9, ease: "expo.out" }, 1.1)
      .from(q("[data-shotb]"), { y: 80, opacity: 0, duration: 1.2, ease: "expo.out" }, 1.2);
    gsap.to(q("[data-pulse]"), { strokeDashoffset: -1, duration: 1.8, ease: "none", repeat: -1, stagger: 0.3 });
    gsap.from(q("[data-in-head] > *"), { y: 40, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 75%" } });
  }, { scope: root });
  const ys = [60, 130, 200, 270];
  return (
    <section ref={root} className="relative overflow-hidden border-t border-white/10 bg-[linear-gradient(180deg,#0a1530,#050b1a)] py-20 text-white sm:py-28">
      <div className="relative mx-auto grid max-w-[1320px] items-center gap-12 px-5 sm:px-6 lg:grid-cols-[0.9fr_1.3fr]">
        <MavroCopy dark />
        <div data-diagram>
          {/* Phones: the same flow, stacked top to bottom. */}
          <div className="md:max-lg:hidden xl:hidden">
            <div className="grid grid-cols-2 gap-2">
              {MAVRO.erps.map((e) => <div data-erp key={e} className="rounded-xl bg-white/[0.06] px-3 py-2.5 text-center text-[12.5px] ring-1 ring-white/10">{e}</div>)}
            </div>
            <div className="mx-auto h-8 w-[2px] bg-gradient-to-b from-[#60a5fa]/20 to-[#60a5fa]" />
            <div data-hub className="mx-auto w-[220px] rounded-2xl bg-gradient-to-br from-brand to-[#1e3a8a] p-4 text-center shadow-[0_20px_60px_-10px_rgba(37,99,235,0.8)]">
              <div className="text-[15px] font-semibold">MAVRO Database</div><div className="mt-1 text-[11.5px] text-white/70">Sole integration broker · two-way sync</div>
            </div>
            <div className="mx-auto h-8 w-[2px] bg-gradient-to-b from-[#34d399]/30 to-[#34d399]" />
            <div data-app className="mx-auto w-[220px] rounded-2xl bg-white p-4 text-ink">
              <div className="text-[15px] font-semibold">MAVRO App</div><div className="text-[12px] text-mute">Web + mobile</div>
              <div className="mt-3 flex gap-1.5">{["Office", "Plant", "Field"].map((x) => <span key={x} className="rounded-full bg-paper px-2 py-0.5 text-[11.5px]">{x}</span>)}</div>
            </div>
          </div>
          <div className="relative h-[330px] max-md:hidden lg:max-xl:hidden">
            <svg viewBox="0 0 760 330" className="absolute inset-0 h-full w-full">
              {ys.map((y, k) => (
                <g key={k}>
                  <path data-wire pathLength={1} strokeDasharray="1" d={`M200 ${y} C 280 ${y}, 260 165, 330 165`} fill="none" stroke="rgba(96,165,250,0.35)" strokeWidth="2" />
                  <path data-pulse pathLength={1} strokeDasharray="0.1 0.9" d={`M200 ${y} C 280 ${y}, 260 165, 330 165`} fill="none" stroke="#60a5fa" strokeWidth="3" strokeLinecap="round" />
                </g>
              ))}
              <path data-wire pathLength={1} strokeDasharray="1" d="M480 165 L 560 165" fill="none" stroke="rgba(52,211,153,0.5)" strokeWidth="2" />
              <path data-pulse pathLength={1} strokeDasharray="0.2 0.8" d="M480 165 L 560 165" fill="none" stroke="#34d399" strokeWidth="3" />
            </svg>
            {MAVRO.erps.map((e, k) => (
              <div data-erp key={e} className="absolute left-0 w-[200px] -translate-y-1/2 rounded-xl bg-white/[0.06] px-4 py-2.5 text-[13px] ring-1 ring-white/10" style={{ top: `${(ys[k] / 330) * 100}%` }}>{e}</div>
            ))}
            <div data-hub className="absolute top-1/2 w-[150px] -translate-y-1/2 rounded-2xl bg-gradient-to-br from-brand to-[#1e3a8a] p-4 text-center shadow-[0_20px_60px_-10px_rgba(37,99,235,0.8)]" style={{ left: `${(330 / 760) * 100}%` }}>
              <div className="text-[15px] font-semibold">MAVRO Database</div><div className="mt-1 text-[11.5px] text-white/70">Sole integration broker · two-way sync</div>
            </div>
            <div data-app className="absolute right-0 top-1/2 w-[200px] -translate-y-1/2 rounded-2xl bg-white p-4 text-ink">
              <div className="text-[15px] font-semibold">MAVRO App</div><div className="text-[12px] text-mute">Web + mobile</div>
              <div className="mt-3 flex gap-1.5">{["Office", "Plant", "Field"].map((x) => <span key={x} className="rounded-full bg-paper px-2 py-0.5 text-[11.5px]">{x}</span>)}</div>
            </div>
          </div>
          <p className="mt-5 text-[13px] text-white/45 md:max-lg:mt-2 xl:mt-2">The MAVRO App never calls SAP, Oracle or Tally directly: every external call goes through the MAVRO Database.</p>
          <div data-shotb className="mt-8 overflow-hidden rounded-2xl ring-1 ring-white/10"><Image src="/screens/mavro-production.webp" alt="MAVRO production dashboard" width={1800} height={1260} className="h-[200px] w-full object-cover object-left-top sm:h-[260px] sm:object-top" /></div>
        </div>
      </div>
    </section>
  );
}
