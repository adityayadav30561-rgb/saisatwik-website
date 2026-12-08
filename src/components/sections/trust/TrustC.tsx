"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { CLIENTS, RATING, TESTIMONIALS } from "@/content/home";
import ClientMark from "@/components/ui/ClientMark";
import Stars from "@/components/ui/Stars";

const LINES = TESTIMONIALS.slice(0, 3).map((t) => ({ who: t.who, say: `“${t.short}”` }));

/** Variant C: "Dark proof strip": continues the dark hero; two counter-scrolling logo rows plus a rotating one-line quote. */
export default function TrustC() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.to(q("[data-row='1']"), { xPercent: -50, ease: "none", duration: 40, repeat: -1 });
    gsap.fromTo(q("[data-row='2']"), { xPercent: -50 }, { xPercent: 0, ease: "none", duration: 46, repeat: -1 });
    const lines = q("[data-line]") as HTMLElement[];
    gsap.set(lines.slice(1), { opacity: 0, y: 20 });
    const tl = gsap.timeline({ repeat: -1 });
    lines.forEach((l, i) => {
      const next = lines[(i + 1) % lines.length];
      tl.to(l, { opacity: 0, y: -20, duration: 0.6, ease: "power2.in" }, "+=4").fromTo(next, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: "expo.out" });
    });
  }, { scope: root });
  const a = [...CLIENTS, ...CLIENTS];
  const b = [...CLIENTS.slice().reverse(), ...CLIENTS.slice().reverse()];
  return (
    <section ref={root} className="relative overflow-hidden bg-ink py-16 text-white">
      <div className="mx-auto mb-10 flex max-w-[1320px] flex-wrap items-center justify-between gap-6 px-6">
        <div className="flex items-center gap-4">
          <Stars className="size-5" />
          <span className="text-[15px] text-white/70"><b className="text-white">{RATING.score}/5</b> from {RATING.reviews} reviews</span>
        </div>
        <div className="relative h-[52px] flex-1 overflow-hidden md:max-w-[680px]">
          {LINES.map((l) => (
            <p data-line key={l.who} className="absolute inset-0 text-[16px] leading-snug text-white/80">{l.say} <span className="text-glow">— {l.who}</span></p>
          ))}
        </div>
      </div>
      <div className="space-y-6 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <div data-row="1" className="flex w-max items-center gap-16">{a.map((c, i) => <ClientMark key={i} c={c} dark />)}</div>
        <div data-row="2" className="flex w-max items-center gap-16">{b.map((c, i) => <ClientMark key={i} c={c} dark />)}</div>
      </div>
    </section>
  );
}
