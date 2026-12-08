"use client";
import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { MAVRO } from "@/content/home";
import { MavroCopy } from "./shared";

/** Variant C: "Module constellation": a central dashboard with 16 module chips that fly into orbit on scroll and drift. */
export default function MavroC() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const chips = q("[data-chip]") as HTMLElement[];
    gsap.from(chips, { x: 0, y: 0, left: "50%", top: "50%", opacity: 0, scale: 0.4, duration: 1.4, stagger: 0.04, ease: "expo.out", scrollTrigger: { trigger: q("[data-orbit]")[0], start: "top 70%" } });
    chips.forEach((c, i) => gsap.to(c, { y: "+=10", duration: 2.4 + (i % 5) * 0.3, yoyo: true, repeat: -1, ease: "sine.inOut", delay: 1.5 + i * 0.05 }));
    gsap.from(q("[data-core]"), { scale: 0.8, opacity: 0, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: q("[data-orbit]")[0], start: "top 70%" } });
    gsap.from(q("[data-in-head] > *"), { y: 40, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 75%" } });
  }, { scope: root });
  const n = MAVRO.modules.length;
  return (
    <section ref={root} className="relative overflow-hidden bg-white py-28">
      <div className="mx-auto max-w-[1320px] px-6">
        <div className="mx-auto max-w-[760px] text-center [&_ul]:mx-auto [&_ul]:w-fit [&_ul]:text-left [&_.flex-wrap]:justify-center [&_p]:mx-auto"><MavroCopy /></div>
        <div data-orbit className="relative mx-auto mt-16 h-[640px] max-w-[1200px]">
          <div data-core className="absolute left-1/2 top-1/2 w-[56%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl shadow-[0_50px_120px_-30px_rgba(16,36,79,0.45)] ring-1 ring-navy/10">
            <Image src="/screens/mavro-leadership.webp" alt="MAVRO leadership dashboard" width={1800} height={1260} className="w-full" />
          </div>
          {MAVRO.modules.map((m, i) => {
            const a = (i / n) * Math.PI * 2 - Math.PI / 2;
            const left = 50 + Math.cos(a) * 46; const top = 50 + Math.sin(a) * 44;
            return (
              <span data-chip key={m} className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-white px-3.5 py-1.5 text-[13px] font-medium text-navy shadow-[0_8px_24px_-10px_rgba(16,36,79,0.4)] ring-1 ring-navy/10" style={{ left: `${left}%`, top: `${top}%` }}>{m}</span>
            );
          })}
        </div>
      </div>
    </section>
  );
}
