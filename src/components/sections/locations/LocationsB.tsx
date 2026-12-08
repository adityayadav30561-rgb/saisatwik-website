"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";
import { GCC, GCC_NEXT, HQ, INDIA_CITIES, INDIA_STATES } from "@/content/reach";
import DotMap, { Pins, proj } from "./DotMap";
import { LocIntro } from "./shared";

/** Variant B: "Two regions": light split cards, each with a cropped dot map; hovering a place lights its pin. */
export default function LocationsB() {
  const root = useRef<HTMLElement>(null);
  const [hot, setHot] = useState<string | null>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 70%" } })
      .from(q("[data-in]"), { y: 40, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out" })
      .from(q("[data-card]"), { y: 80, opacity: 0, duration: 1.2, stagger: 0.12, ease: "expo.out" }, 0.15)
      .from(q("[data-dot]"), { opacity: 0, duration: 0.4, stagger: { amount: 1, from: "random" } }, 0.4)
      .from(q("[data-pin]"), { scale: 0, transformOrigin: "center", duration: 0.6, stagger: 0.08, ease: "back.out(2)" }, 1);
    gsap.to(q("[data-pulse]"), { scale: 3, opacity: 0, duration: 2, repeat: -1, ease: "power1.out" });
  }, { scope: root });

  const city = INDIA_CITIES.find((c) => c.s === hot);
  const cp = city && proj(city.lon, city.lat);
  return (
    <section ref={root} className="bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-6"><LocIntro dark={false} /><Link data-in href="/locations/" className="text-[15px] font-medium text-brand">All locations →</Link></div>
        <div className="mt-10 grid gap-5 sm:mt-14 lg:grid-cols-2">
          <article data-card className="overflow-hidden rounded-[28px] bg-white ring-1 ring-navy/10">
            <div className="flex flex-wrap items-center justify-between gap-2 px-6 pt-6 sm:px-8 sm:pt-8"><h3 className="text-[26px] font-semibold tracking-tight text-navy">GCC</h3><span className="rounded-full bg-brand/10 px-3 py-1 text-[12.5px] font-medium text-brand">SAP EPPM · S/4HANA · ZATCA</span></div>
            <DotMap dark={false} viewBox="40 70 395 210" className="h-auto w-full sm:h-[300px]"><Pins dark={false} /></DotMap>
            <ul className="grid border-t border-navy/10 sm:grid-cols-3">
              {GCC.map((c) => (
                <li key={c.k} className="border-navy/10 max-sm:border-b sm:border-r sm:last:border-r-0">
                  <Link href={c.href} className="block px-6 py-5 transition hover:bg-paper sm:p-6"><div className="text-[17px] font-semibold text-navy">{c.country}</div><div className="mt-1 text-[13px] leading-snug text-mute">{c.line}</div><div className="mt-3 text-[13px] font-medium text-brand">EPPM in {c.country} →</div></Link>
                </li>
              ))}
            </ul>
            <div className="border-t border-navy/10 px-6 py-4 text-[13px] text-mute max-sm:border-t-0 sm:px-8">Coming next: {GCC_NEXT.map((c) => c.country).join(" · ")}</div>
          </article>
          <article data-card className="overflow-hidden rounded-[28px] bg-navy text-white">
            <div className="grid sm:grid-cols-[1fr_1.1fr]">
              <div className="p-6 sm:p-8">
                <h3 className="text-[26px] font-semibold tracking-tight">India</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-white/60">Head office: {HQ.address.join(", ")}.</p>
                <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-1.5 min-[480px]:grid-cols-3 sm:grid-cols-2">
                  {INDIA_CITIES.map((c) => (
                    <Link key={c.s} href={`/locations/india/${c.s}/`} onMouseEnter={() => setHot(c.s)} onMouseLeave={() => setHot(null)} className={`text-[14px] transition ${hot === c.s ? "text-glow" : "text-white/75 hover:text-white"}`}>{c.n}</Link>
                  ))}
                </div>
                <div className="mt-6 text-[12px] uppercase tracking-[0.14em] text-white/40">States</div>
                <div className="mt-2 text-[13px] leading-relaxed text-white/60">{INDIA_STATES.map((s, i) => <span key={s.s}>{i > 0 && " · "}<Link href={`/locations/india/${s.s}/`} className="hover:text-white">{s.n}</Link></span>)}</div>
              </div>
              <DotMap viewBox="470 0 420 470" className="h-[340px] w-full max-sm:order-first max-sm:-mb-4 max-sm:pt-4 sm:h-full">
                {INDIA_CITIES.map((c) => { const p = proj(c.lon, c.lat); return <circle key={c.s} cx={p.x} cy={p.y} r={hot === c.s ? 7 : 3.5} fill={hot === c.s ? "#60a5fa" : "#ffffff"} opacity={hot && hot !== c.s ? 0.4 : 0.9} style={{ transition: "all .3s" }} />; })}
                {cp && <text x={cp.x + 12} y={cp.y + 5} fontSize="18" fontWeight="600" fill="#fff" stroke="#10244f" strokeWidth="4" style={{ paintOrder: "stroke" }}>{city.n}</text>}
                {(() => { const p = proj(HQ.lon, HQ.lat); return <g data-pin><circle data-pulse cx={p.x} cy={p.y} r="7" fill="#34d399" opacity=".4" style={{ transformOrigin: `${p.x}px ${p.y}px`, transformBox: "view-box" }} /><circle cx={p.x} cy={p.y} r="7" fill="#34d399" stroke="#10244f" strokeWidth="3" /></g>; })()}
              </DotMap>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
