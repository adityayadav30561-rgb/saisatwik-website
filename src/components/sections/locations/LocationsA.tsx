"use client";
import { useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";
import { GCC, GCC_NEXT, HQ, INDIA_CITIES } from "@/content/reach";
import DotMap, { Arcs, Pins } from "./DotMap";
import { LocIntro } from "./shared";

/** Variant A: "Live map": dark dot-matrix map; dots ripple in, arcs fly from HQ to Riyadh, Dubai and Doha. */
export default function LocationsA() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 70%" } });
    tl.from(q("[data-in]"), { y: 40, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out" })
      .from(q("[data-dot]"), { opacity: 0, scale: 0, transformOrigin: "center", duration: 0.6, ease: "power2.out", stagger: { amount: 1.2, from: "end", grid: "auto" } }, 0)
      .from(q("[data-pin]"), { scale: 0, transformOrigin: "center", duration: 0.7, stagger: 0.1, ease: "back.out(2)" }, 1.0)
      .fromTo(q("[data-arc]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.4, stagger: 0.15, ease: "power2.inOut" }, 1.2)
      .from(q("[data-row]"), { x: -20, opacity: 0, duration: 0.7, stagger: 0.06, ease: "expo.out" }, 0.4)
      .from(q("[data-city]"), { y: 10, opacity: 0, duration: 0.5, stagger: 0.02, ease: "power2.out" }, 1.2);
    gsap.to(q("[data-pulse]"), { scale: 3.2, opacity: 0, duration: 2, repeat: -1, ease: "power1.out", stagger: { each: 0.4, repeat: -1 } });
  }, { scope: root });

  return (
    <section ref={root} className="relative overflow-hidden bg-ink py-28 text-white">
      <div className="absolute right-0 top-0 size-[600px] rounded-full bg-brand/20 blur-[160px]" />
      <div className="relative mx-auto max-w-[1320px] px-6">
        <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <LocIntro />
            <ul className="mt-10 divide-y divide-white/10 border-y border-white/10">
              {GCC.map((c) => (
                <li data-row key={c.k}>
                  <Link href={c.href} className="group flex items-center gap-4 py-4">
                    <span className="size-2.5 rounded-full bg-glow shadow-[0_0_12px_#60a5fa]" />
                    <span className="w-[130px] text-[18px] font-semibold">{c.country}</span>
                    <span className="flex-1 text-[14px] text-white/55">{c.line}</span>
                    <span className="text-white/40 transition group-hover:translate-x-1 group-hover:text-white">→</span>
                  </Link>
                </li>
              ))}
              <li data-row className="flex items-center gap-4 py-4 text-white/45">
                <span className="size-2.5 rounded-full border border-dashed border-[#6b8ad1]" />
                <span className="w-[130px] text-[15px] font-medium">Coming next</span>
                <span className="text-[14px]">{GCC_NEXT.map((c) => c.country).join(" · ")}</span>
              </li>
            </ul>
          </div>
          <div data-in className="relative">
            <DotMap className="h-auto w-full"><Arcs /><Pins /></DotMap>
            <div className="absolute bottom-[6%] right-[2%] rounded-2xl bg-white/[0.06] p-4 text-[13px] leading-relaxed text-white/70 ring-1 ring-white/10 backdrop-blur">
              <div className="flex items-center gap-2 font-semibold text-white"><span className="size-2 rounded-full bg-mint" /> Head office</div>
              {HQ.address.map((l) => <div key={l}>{l}</div>)}
            </div>
          </div>
        </div>
        <div className="mt-14 flex flex-wrap items-center gap-2">
          <span className="mr-2 text-[13px] font-medium uppercase tracking-[0.14em] text-white/45">India</span>
          {INDIA_CITIES.map((c) => (
            <span data-city key={c.s}><Link href={`/locations/india/${c.s}/`} className="block rounded-full px-3.5 py-1.5 text-[13.5px] text-white/70 ring-1 ring-white/12 transition hover:bg-white hover:text-navy">{c.n}</Link></span>
          ))}
          <span data-city><Link href="/locations/" className="block rounded-full bg-white px-4 py-1.5 text-[13.5px] font-medium text-navy">All locations →</Link></span>
        </div>
      </div>
    </section>
  );
}
