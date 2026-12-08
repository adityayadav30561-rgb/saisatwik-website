"use client";
import { useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP, animateScreen } from "@/lib/gsap";
import ScaledScreen from "@/components/ui/ScaledScreen";
import { SAP_MODULES } from "@/content/sap";
import { SAP_SCREENS } from "@/components/sap/screens";
import { SectionIntro, DATA_NOTE } from "./shared";

/** Variant B: "Horizontal reel": dark stage, pinned; large screen cards travel sideways as you scroll. */
export default function SapB() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const el = root.current!;
    const q = gsap.utils.selector(el);
    const track = q("[data-track]")[0] as HTMLElement;
    const dist = () => track.scrollWidth - window.innerWidth + 48;
    const move = gsap.to(track, {
      x: () => -dist(), ease: "none",
      scrollTrigger: { trigger: q("[data-pin]")[0], start: "top top", end: () => `+=${dist()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true },
    });
    gsap.to(q("[data-bar]"), { scaleX: 1, ease: "none", scrollTrigger: { trigger: q("[data-pin]")[0], start: "top top", end: () => `+=${dist()}`, scrub: true } });
    (q("[data-card]") as HTMLElement[]).forEach((c) => {
      const t = gsap.timeline({ scrollTrigger: { trigger: c, containerAnimation: move, start: "left 85%" } });
      t.from(c.querySelector("[data-cap]"), { y: 30, opacity: 0, duration: 0.8, ease: "expo.out" });
      animateScreen(c.querySelector("[data-scr]")!, t, 0);
      gsap.fromTo(c.querySelector("[data-scr]"), { rotateY: -18 }, { rotateY: 0, ease: "none", scrollTrigger: { trigger: c, containerAnimation: move, start: "left right", end: "center center", scrub: true } });
    });
    gsap.from(q("[data-intro] > *"), { y: 40, opacity: 0, duration: 1, stagger: 0.1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 75%" } });
  }, { scope: root });

  return (
    <section ref={root} className="relative overflow-hidden bg-ink pt-28 text-white">
      <div className="absolute left-1/2 top-0 h-[600px] w-[1200px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(37,99,235,0.35),transparent_65%)]" />
      <div className="relative mx-auto max-w-[1320px] px-6"><SectionIntro dark /></div>
      <div data-pin className="relative flex h-[100svh] flex-col justify-center">
        <div data-track className="flex w-max gap-10 pl-[max(24px,calc((100vw-1320px)/2+24px))] pr-24">
          {SAP_MODULES.map((m, i) => {
            const S = SAP_SCREENS[m.key];
            return (
              <article data-card key={m.key} className="w-[min(980px,78vw)] shrink-0 [perspective:1600px]">
                <div data-scr className="overflow-hidden rounded-2xl bg-white shadow-[0_40px_120px_-30px_rgba(59,130,246,0.6)] ring-1 ring-white/15">
                  <ScaledScreen width={1440} height={900}><S /></ScaledScreen>
                </div>
                <div data-cap className="mt-6 grid grid-cols-[auto_1fr_auto] items-start gap-6">
                  <span className="font-display text-[56px] italic leading-none text-white/25">0{i + 1}</span>
                  <div>
                    <div className="text-[13px] font-semibold uppercase tracking-[0.14em] text-glow">{m.tag}</div>
                    <h3 className="mt-1 text-[24px] font-semibold tracking-tight">{m.title}</h3>
                    <ul className="mt-3 flex flex-wrap gap-2">{m.points.map((p) => <li key={p} className="rounded-full bg-white/[0.06] px-3 py-1 text-[13px] text-white/70 ring-1 ring-white/10">{p}</li>)}</ul>
                  </div>
                  <Link href={m.href} className="mt-2 rounded-full px-4 py-2 text-[14px] ring-1 ring-white/20 transition hover:bg-white hover:text-ink">Explore →</Link>
                </div>
              </article>
            );
          })}
        </div>
        <div className="mx-auto mt-10 flex w-full max-w-[1320px] items-center gap-4 px-6 text-[12px] text-white/45">
          <div className="h-[2px] flex-1 bg-white/10"><div data-bar className="h-full origin-left scale-x-0 bg-brand" /></div>{DATA_NOTE}
        </div>
      </div>
    </section>
  );
}
