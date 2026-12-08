"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { CLIENTS, RATING } from "@/content/home";
import ClientMark from "@/components/ui/ClientMark";
import Stars from "@/components/ui/Stars";

/** Variant A: "Marquee": rating on the left, endless logo marquee that slows on hover. */
export default function TrustA() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const loop = gsap.to(q("[data-track]"), { xPercent: -50, ease: "none", duration: 38, repeat: -1 });
    const el = root.current!;
    const slow = () => gsap.to(loop, { timeScale: 0.2, duration: 0.6 });
    const fast = () => gsap.to(loop, { timeScale: 1, duration: 0.6 });
    el.addEventListener("pointerenter", slow); el.addEventListener("pointerleave", fast);
    gsap.from(q("[data-in]"), { y: 24, opacity: 0, duration: 1, stagger: 0.1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 85%" } });
    return () => { el.removeEventListener("pointerenter", slow); el.removeEventListener("pointerleave", fast); };
  }, { scope: root });
  const row = [...CLIENTS, ...CLIENTS];
  return (
    <section ref={root} className="border-y border-line bg-white py-10">
      <div className="mx-auto flex max-w-[1320px] items-center gap-10 px-6">
        <div data-in className="hidden shrink-0 border-r border-line pr-10 md:block">
          <div className="text-[12.5px] font-medium uppercase tracking-[0.16em] text-mute">Trusted by startups &amp; enterprises</div>
          <div className="mt-2 flex items-center gap-3"><span className="text-[28px] font-semibold tracking-tight text-navy">{RATING.score}/5</span><Stars /></div>
          <div className="text-[13px] text-mute">from {RATING.reviews} client reviews</div>
        </div>
        <div data-in className="relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
          <div data-track className="flex w-max items-center gap-16 pr-16">
            {row.map((c, i) => <ClientMark key={i} c={c} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
