"use client";
import { useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";
import { ECC_END, MIGRATION_STEPS } from "@/content/home";
import { useCountdown } from "@/components/ui/useCountdown";

/** Variant A: "Live countdown": dark band with a ticking countdown to ECC end of mainstream support and a 4-step plan. */
export default function EccA() {
  const root = useRef<HTMLElement>(null);
  const t = useCountdown(ECC_END);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 75%" } });
    tl.from(q("[data-in]"), { y: 40, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out" })
      .from(q("[data-unit]"), { rotateX: -90, opacity: 0, duration: 0.9, stagger: 0.08, ease: "back.out(1.6)" }, 0.2)
      .from(q("[data-step]"), { y: 30, opacity: 0, duration: 0.8, stagger: 0.08, ease: "expo.out" }, 0.5)
      .from(q("[data-line]"), { scaleX: 0, transformOrigin: "left", duration: 1.4, ease: "expo.inOut" }, 0.5);
  }, { scope: root });
  const units: [string, number | undefined][] = [["Days", t?.d], ["Hours", t?.h], ["Minutes", t?.m], ["Seconds", t?.s]];
  return (
    <section ref={root} className="relative overflow-hidden bg-navy py-24 text-white">
      <div className="grid-bg absolute inset-0 opacity-50" />
      <div className="absolute -left-20 top-1/2 size-[500px] -translate-y-1/2 rounded-full bg-brand/30 blur-[140px]" />
      <div className="relative mx-auto grid max-w-[1320px] items-center gap-14 px-6 lg:grid-cols-2">
        <div>
          <div data-in className="inline-flex items-center gap-2 rounded-full bg-[#f59e0b]/15 px-3 py-1 text-[12.5px] font-medium text-[#fbbf24] ring-1 ring-[#f59e0b]/30">● Deadline · 31 Dec 2027</div>
          <h2 data-in className="mt-5 text-balance text-[40px] font-semibold leading-[1.05] tracking-[-0.03em] sm:text-[52px]">SAP ECC support ends in 2027. <span className="font-display font-normal italic text-glow">Start the move now.</span></h2>
          <p data-in className="mt-5 max-w-[540px] text-[17px] leading-relaxed text-white/65">Mainstream maintenance for SAP ECC 6.0 stops at the end of 2027. Extended support to 2030 costs extra. Most migrations take 9–18 months, so a 2027 go-live needs a plan this year.</p>
          <div data-in className="mt-8 flex flex-wrap gap-3">
            <Link href="/services/sap/s4hana-migration/" className="rounded-full bg-white px-6 py-3.5 text-[15px] font-medium text-navy transition hover:bg-glow hover:text-white">Plan your S/4HANA migration →</Link>
            <Link href="/contact/" className="rounded-full px-6 py-3.5 text-[15px] font-medium ring-1 ring-white/25 transition hover:bg-white/10">Free readiness check</Link>
          </div>
        </div>
        <div>
          <div className="grid grid-cols-4 gap-3 [perspective:800px]">
            {units.map(([l, v]) => (
              <div data-unit key={l} className="rounded-2xl bg-white/[0.06] p-4 text-center ring-1 ring-white/10 backdrop-blur">
                <div className="tabular text-[44px] font-semibold leading-none tracking-tight sm:text-[54px]">{v === undefined ? "--" : String(v).padStart(l === "Days" ? 3 : 2, "0")}</div>
                <div className="mt-2 text-[12px] uppercase tracking-[0.14em] text-white/50">{l}</div>
              </div>
            ))}
          </div>
          <div className="relative mt-10">
            <div data-line className="absolute left-0 right-0 top-[11px] h-[2px] bg-gradient-to-r from-glow to-mint" />
            <ol className="relative grid grid-cols-4 gap-3">
              {MIGRATION_STEPS.map((s) => (
                <li data-step key={s.n}>
                  <span className="block size-6 rounded-full border-[5px] border-navy bg-glow" />
                  <div className="mt-3 text-[14px] font-semibold">{s.t}</div>
                  <div className="mt-1 text-[12.5px] leading-snug text-white/55">{s.d}</div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
