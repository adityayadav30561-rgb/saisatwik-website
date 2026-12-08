"use client";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";
import { APP_CASES, MAVRO } from "@/content/home";
import { Phone, BrowserFrame } from "@/components/ui/Frames";
import { WorkIntro, Credit } from "./shared";

/** Variant B: "Case rows with parallax": each project is a full-bleed coloured row; its phones drift at different speeds as you scroll. */
export default function WorkB() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.from(q("[data-in-head] > *"), { y: 40, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 75%" } });
    (q("[data-case]") as HTMLElement[]).forEach((row) => {
      gsap.from(row.querySelectorAll("[data-copy] > *"), { y: 40, opacity: 0, duration: 1, stagger: 0.07, ease: "expo.out", scrollTrigger: { trigger: row, start: "top 70%" } });
      row.querySelectorAll<HTMLElement>("[data-speed]").forEach((p) => {
        const sp = parseFloat(p.dataset.speed!);
        gsap.fromTo(p, { y: 120 * sp }, { y: -120 * sp, ease: "none", scrollTrigger: { trigger: row, start: "top bottom", end: "bottom top", scrub: true } });
      });
    });
  }, { scope: root });
  return (
    <section ref={root} className="bg-white pt-28">
      <div className="mx-auto max-w-[1320px] px-6 pb-14"><WorkIntro /></div>
      {APP_CASES.map((c, idx) => (
        <div data-case key={c.key} className="relative overflow-hidden text-white" style={{ background: c.bg }}>
          <div className={`mx-auto grid min-h-[640px] max-w-[1320px] items-center gap-10 px-6 py-20 lg:grid-cols-2 ${idx % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
            <div data-copy>
              <div className="text-[13px] font-semibold uppercase tracking-[0.14em] text-white/50">{c.kind} · {c.place}</div>
              <h3 className="mt-3 text-[44px] font-semibold leading-[1.02] tracking-[-0.03em]">{c.name}</h3>
              <p className="mt-4 max-w-[480px] text-[17px] leading-relaxed text-white/70">{c.summary}</p>
              <div className="mt-6 flex flex-wrap gap-2">{c.features.map((f) => <span key={f} className="rounded-full bg-white/10 px-3 py-1.5 text-[13px]">{f}</span>)}</div>
              <div className="mt-6 text-[13px] text-white/45">{c.stack}</div>
            </div>
            <div className="relative h-[520px]">
              {c.screens.slice(0, 3).map((s, i) => (
                <div key={s.src} data-speed={[0.4, 1, 0.7][i]} className="absolute w-[34%]" style={{ left: `${[0, 33, 66][i]}%`, top: `${[12, 0, 18][i]}%` }}>
                  <Phone src={s.src} alt={`${c.name}: ${s.label}`} />
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
      <div data-case className="relative overflow-hidden bg-paper">
        <div className="mx-auto grid max-w-[1320px] items-center gap-10 px-6 py-20 lg:grid-cols-[1fr_1.4fr]">
          <div data-copy>
            <div className="text-[13px] font-semibold uppercase tracking-[0.14em] text-brand">Our own product</div>
            <h3 className="mt-3 text-[44px] font-semibold leading-[1.02] tracking-[-0.03em] text-navy">MAVRO ERP</h3>
            <p className="mt-4 max-w-[480px] text-[17px] leading-relaxed text-mute">{MAVRO.body}</p>
            <Link href={MAVRO.url} className="mt-6 inline-flex rounded-full bg-navy px-5 py-2.5 text-[14px] font-medium text-white">Visit mavro.tech ↗</Link>
          </div>
          <div data-speed="0.5"><BrowserFrame url="mavro.ai/sales"><Image src="/screens/mavro-sales.webp" alt="MAVRO sales order screen" width={1800} height={1260} className="w-full" /></BrowserFrame></div>
        </div>
      </div>
      <div className="mx-auto max-w-[1320px] px-6 py-6"><Credit /></div>
    </section>
  );
}
