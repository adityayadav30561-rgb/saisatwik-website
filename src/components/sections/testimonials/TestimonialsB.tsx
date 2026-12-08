"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { TESTIMONIALS } from "@/content/home";
import Stars from "@/components/ui/Stars";
import { TestiIntro, initials } from "./shared";

function Card({ t }: { t: (typeof TESTIMONIALS)[number] }) {
  return (
    <figure className="flex w-[440px] shrink-0 flex-col rounded-3xl bg-white/[0.05] p-7 ring-1 ring-white/10 transition hover:bg-white/[0.08]">
      <Stars className="size-4" />
      <blockquote className="mt-4 text-[16px] leading-relaxed text-white/80">&ldquo;{t.quote}&rdquo;</blockquote>
      <figcaption className="mt-auto flex items-center gap-3 pt-6">
        <span className="grid size-10 place-items-center rounded-full bg-brand text-[13px] font-semibold">{initials(t.who)}</span>
        <span><span className="block text-[15px] font-semibold">{t.who}</span><span className="text-[13px] text-white/50">{t.topic}</span></span>
      </figcaption>
    </figure>
  );
}

/** Variant B: "Quote wall": two rows of full quotes drift in opposite directions; hovering a row slows it to a stop. */
export default function TestimonialsB() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.from(q("[data-in]"), { y: 40, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 70%" } });
    const offs = q("[data-row]").map((row, r) => {
      const half = (row as HTMLElement).scrollWidth / 2;
      const tw = gsap.fromTo(row, { x: r ? -half : 0 }, { x: r ? 0 : -half, duration: 60, ease: "none", repeat: -1 });
      const stop = () => gsap.to(tw, { timeScale: 0, duration: 0.6 });
      const go = () => gsap.to(tw, { timeScale: 1, duration: 0.6 });
      row.addEventListener("mouseenter", stop);
      row.addEventListener("mouseleave", go);
      return () => { row.removeEventListener("mouseenter", stop); row.removeEventListener("mouseleave", go); };
    });
    return () => offs.forEach((f) => f());
  }, { scope: root });
  const rows = [TESTIMONIALS.slice(0, 3), TESTIMONIALS.slice(3)];
  return (
    <section ref={root} className="relative overflow-hidden bg-ink py-28 text-white">
      <div className="absolute left-1/2 top-0 h-[400px] w-[900px] -translate-x-1/2 rounded-full bg-brand/20 blur-[140px]" />
      <div className="relative px-6"><TestiIntro dark center /></div>
      <div className="relative mt-16 space-y-5 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        {rows.map((r, k) => (
          <div key={k} data-row className="flex w-max gap-5">
            {[...r, ...r, ...r, ...r].map((t, j) => <Card key={`${t.who}-${j}`} t={t} />)}
          </div>
        ))}
      </div>
    </section>
  );
}
