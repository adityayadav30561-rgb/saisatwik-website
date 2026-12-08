"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { CLIENTS, RATING } from "@/content/home";
import ClientMark from "@/components/ui/ClientMark";
import Stars from "@/components/ui/Stars";

/** Variant B: "Proof grid": big rating card beside a 3×3 logo grid; cells light up in sequence as it enters. */
export default function TrustB() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 80%" } });
    tl.from(q("[data-card]"), { y: 40, opacity: 0, duration: 1, ease: "expo.out" })
      .from(q("[data-star]"), { scale: 0, rotate: -90, duration: 0.5, stagger: 0.08, ease: "back.out(3)" }, 0.3)
      .from(q("[data-cell]"), { opacity: 0, y: 20, duration: 0.7, stagger: { each: 0.06, grid: [3, 3], from: "start" }, ease: "expo.out" }, 0.2);
    const o = { v: 0 }; const n = q("[data-score]")[0] as HTMLElement;
    tl.to(o, { v: RATING.score, duration: 1.4, ease: "power3.out", onUpdate: () => { n.textContent = o.v.toFixed(1); } }, 0.2);
  }, { scope: root });
  return (
    <section ref={root} className="bg-white py-20">
      <div className="mx-auto grid max-w-[1320px] gap-6 px-6 lg:grid-cols-[380px_1fr]">
        <div data-card className="relative overflow-hidden rounded-3xl bg-navy p-8 text-white">
          <div className="absolute -right-16 -top-16 size-56 rounded-full bg-brand/40 blur-3xl" />
          <div className="relative text-[13px] font-medium uppercase tracking-[0.16em] text-white/60">Client rating</div>
          <div className="relative mt-4 flex items-end gap-2"><span data-score className="tabular text-[84px] font-semibold leading-none tracking-tight">{RATING.score}</span><span className="mb-3 text-[22px] text-white/50">/5</span></div>
          <div className="relative mt-3"><Stars className="size-6" /></div>
          <p className="relative mt-6 text-[15px] leading-relaxed text-white/70">From {RATING.reviews} reviews by the teams we work with, from funded startups to listed enterprises.</p>
        </div>
        <div className="grid grid-cols-2 overflow-hidden rounded-3xl border border-line sm:grid-cols-3">
          {CLIENTS.map((c) => (
            <div data-cell key={c.name} className="group flex h-[120px] items-center justify-center border-b border-r border-line transition-colors hover:bg-paper">
              <ClientMark c={c} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
