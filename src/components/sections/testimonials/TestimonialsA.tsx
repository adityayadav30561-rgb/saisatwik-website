"use client";
import { useRef, useState } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { TESTIMONIALS } from "@/content/home";
import { TestiIntro, initials } from "./shared";

/** Variant A: "Spotlight quote": one large quote at a time, words rising in; a client list with progress bars drives autoplay. */
export default function TestimonialsA() {
  const root = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.from(q("[data-in]"), { y: 40, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 70%" } });
  }, { scope: root });
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const split = SplitText.create(q("[data-quote]")[0], { type: "words", mask: "words" });
    gsap.from(split.words, { yPercent: 110, duration: 0.9, stagger: 0.018, ease: "expo.out" });
    gsap.from(q("[data-who]"), { y: 12, opacity: 0, duration: 0.6, delay: 0.3, ease: "expo.out" });
    gsap.fromTo(q(`[data-bar="${i}"]`), { scaleX: 0 }, { scaleX: 1, duration: 7, ease: "none", onComplete: () => setI((i + 1) % TESTIMONIALS.length) });
  }, { scope: root, dependencies: [i], revertOnUpdate: true });

  const t = TESTIMONIALS[i];
  return (
    <section ref={root} className="relative overflow-hidden bg-white py-20 sm:py-28">
      <div className="pointer-events-none absolute -right-10 -top-24 select-none font-display text-[260px] sm:text-[420px] leading-none text-navy/[0.04]">&ldquo;</div>
      <div className="relative mx-auto grid max-w-[1320px] gap-10 px-5 sm:gap-14 sm:px-6 lg:grid-cols-[0.75fr_1.25fr]">
        <div>
          <TestiIntro />
          <ul data-in className="mt-10 space-y-1">
            {TESTIMONIALS.map((c, k) => (
              <li key={c.who}>
                <button onClick={() => setI(k)} className="group w-full py-2 text-left">
                  <div className="flex items-baseline justify-between">
                    <span className={`text-[16px] font-semibold transition sm:text-[17px] ${k === i ? "text-navy" : "text-navy/35 group-hover:text-navy/70"}`}>{c.who}</span>
                    <span className={`text-[13px] transition ${k === i ? "text-brand" : "text-navy/30"}`}>{c.topic}</span>
                  </div>
                  <div className="mt-2 h-[2px] overflow-hidden rounded-full bg-navy/10"><div data-bar={k} className="h-full origin-left scale-x-0 bg-brand" /></div>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <figure data-in className="flex flex-col justify-center">
          <blockquote key={t.who} data-quote className="text-pretty text-[21px] font-medium leading-[1.35] min-[400px]:text-[23px] tracking-[-0.015em] text-navy sm:text-[34px]">&ldquo;{t.quote}&rdquo;</blockquote>
          <figcaption data-who key={`w-${t.who}`} className="mt-7 flex items-center gap-4 sm:mt-10">
            <span className="grid size-14 place-items-center rounded-full bg-navy text-[17px] font-semibold text-white">{initials(t.who)}</span>
            <span><span className="block text-[18px] font-semibold text-navy">{t.who}</span><span className="text-[14px] text-mute">{t.topic}</span></span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
