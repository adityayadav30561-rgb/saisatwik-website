"use client";
import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { CLIENTS, TESTIMONIALS } from "@/content/home";
import ClientMark from "@/components/ui/ClientMark";
import { TestiIntro, initials } from "./shared";

const N = TESTIMONIALS.length;
const TINTS = ["#2563eb", "#10244f", "#0f766e", "#7c3aed", "#b45309", "#be123c"];

/** Variant C: "Card deck": a fanned stack of quote cards; the top card tucks behind on next, autoplaying. */
export default function TestimonialsC() {
  const root = useRef<HTMLElement>(null);
  const [top, setTop] = useState(0);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 70%" } })
      .from(q("[data-in]"), { y: 40, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out" })
      .from(q("[data-deck]"), { y: 120, rotate: 8, opacity: 0, duration: 1.4, ease: "expo.out" }, 0.1);
  }, { scope: root });
  useGSAP(() => {
    gsap.delayedCall(6, () => setTop((top + 1) % N));
  }, { scope: root, dependencies: [top], revertOnUpdate: true });

  const logos = CLIENTS.filter((c) => TESTIMONIALS.some((t) => t.who === c.name));
  return (
    <section ref={root} className="overflow-hidden bg-white py-28">
      <div className="mx-auto grid max-w-[1320px] items-center gap-16 px-6 lg:grid-cols-2">
        <div>
          <TestiIntro />
          <div data-in className="mt-10 flex gap-3">
            <button onClick={() => setTop((top + N - 1) % N)} aria-label="Previous" className="grid size-12 place-items-center rounded-full ring-1 ring-navy/15 transition hover:bg-navy hover:text-white">←</button>
            <button onClick={() => setTop((top + 1) % N)} aria-label="Next" className="grid size-12 place-items-center rounded-full bg-navy text-white transition hover:bg-brand">→</button>
            <span className="tabular ml-3 self-center text-[14px] text-mute">{String(top + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}</span>
          </div>
          <div data-in className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">{logos.map((c) => <ClientMark key={c.name} c={c} className="!text-[17px]" />)}</div>
        </div>
        <div data-deck className="relative h-[460px]">
          {TESTIMONIALS.map((t, k) => {
            const d = (k - top + N) % N;
            const show = d < 4;
            return (
              <figure key={t.who} onClick={() => d === 0 && setTop((top + 1) % N)}
                className="absolute inset-x-6 top-6 flex h-[400px] cursor-pointer flex-col rounded-[28px] p-9 text-white shadow-[0_30px_80px_-30px_rgba(16,36,79,.55)] transition-all duration-700 ease-[cubic-bezier(.2,.8,.2,1)]"
                style={{ background: `linear-gradient(150deg, ${TINTS[k % TINTS.length]}, #050b1a 140%)`, zIndex: N - d, opacity: show ? 1 - d * 0.18 : 0, transform: `translate(${d * 22}px, ${d * -18}px) rotate(${d * 3}deg) scale(${1 - d * 0.04})` }}>
                <span className="font-display text-[90px] leading-[0.6] text-white/30">&ldquo;</span>
                <blockquote className="mt-4 text-[21px] font-medium leading-[1.4]">{t.short}</blockquote>
                <p className="mt-4 line-clamp-3 text-[14px] leading-relaxed text-white/60">{t.quote}</p>
                <figcaption className="mt-auto flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-full bg-white/15 text-[14px] font-semibold">{initials(t.who)}</span>
                  <span><span className="block text-[16px] font-semibold">{t.who}</span><span className="text-[13px] text-white/55">{t.topic}</span></span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
