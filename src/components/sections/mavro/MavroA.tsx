"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { MAVRO } from "@/content/home";
import { BrowserFrame } from "@/components/ui/Frames";
import { MavroCopy } from "./shared";

/** Variant A: "Auto-playing dashboard tour": tabs with progress bars cycle MAVRO's five role dashboards inside a browser. */
export default function MavroA() {
  const root = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.from(q("[data-in-head] > *"), { y: 40, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 75%" } });
    gsap.from(q("[data-browser]"), { y: 100, rotateX: 18, opacity: 0, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 70%" } });
  }, { scope: root });
  // Each time the active tab changes: restart its progress bar, then advance when it fills.
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.set(q("[data-bar]"), { scaleX: 0 });
    gsap.fromTo(q(`[data-shot="${i}"]`), { scale: 1.04 }, { scale: 1, duration: 1.2, ease: "expo.out" });
    gsap.to(q(`[data-bar="${i}"]`), { scaleX: 1, duration: 5, ease: "none", onComplete: () => setI((i + 1) % MAVRO.tabs.length) });
  }, { scope: root, dependencies: [i], revertOnUpdate: true });
  return (
    <section ref={root} className="relative overflow-hidden bg-paper py-28">
      <div className="mx-auto grid max-w-[1320px] items-center gap-12 px-6 lg:grid-cols-[0.8fr_1.4fr]">
        <MavroCopy />
        <div className="[perspective:1800px]">
          <div className="mb-4 grid grid-cols-5 gap-2">
            {MAVRO.tabs.map((t, k) => (
              <button key={t.key} onClick={() => setI(k)} className={`text-left text-[13.5px] font-medium transition ${k === i ? "text-navy" : "text-navy/40 hover:text-navy/70"}`}>
                <div className="mb-2 h-[3px] overflow-hidden rounded-full bg-navy/10"><div data-bar={k} className="h-full origin-left scale-x-0 bg-brand" /></div>{t.label}
              </button>
            ))}
          </div>
          <div data-browser>
            <BrowserFrame url={`mavro.ai/${MAVRO.tabs[i].key}`}>
              <div className="relative aspect-[1800/1260]">
                {MAVRO.tabs.map((t, k) => (
                  <Image key={t.key} data-shot={k} src={t.src} alt={`MAVRO ${t.label} dashboard`} fill sizes="900px" className={`object-cover object-top transition-opacity duration-700 ${k === i ? "opacity-100" : "opacity-0"}`} />
                ))}
              </div>
            </BrowserFrame>
          </div>
          <p className="mt-3 text-[14px] text-mute">{MAVRO.tabs[i].caption} <span className="text-navy/40">Interface shown with sample data.</span></p>
        </div>
      </div>
    </section>
  );
}
