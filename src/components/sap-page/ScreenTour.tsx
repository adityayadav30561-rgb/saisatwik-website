"use client";
import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, animateScreen } from "@/lib/gsap";
import ScaledScreen from "@/components/ui/ScaledScreen";
import { BrowserFrame } from "@/components/ui/Frames";
import { CATALOG } from "@/components/sap/catalog";
import type { SapPage } from "@/content/sap-pages";
import Intro from "./Intro";

/** The homepage's pinned stepper, generalised: the list of screens on the left drives a stack of SAP screens on the right. */
export default function ScreenTour({ page, note = "Screens show illustrative sample data for a fictional customer." }: { page: Pick<SapPage, "screens">; note?: string }) {
  const root = useRef<HTMLElement>(null);
  const items = page.screens.items;
  useGSAP(() => {
    const el = root.current!;
    const q = gsap.utils.selector(el);
    const screens = q("[data-step-screen]") as HTMLElement[];
    const steps = q("[data-step-item]") as HTMLElement[];
    const n = screens.length;
    gsap.set(screens.slice(1), { clipPath: "inset(100% 0% 0% 0%)" });
    const played = new Set<number>();
    const setActive = (i: number) => {
      steps.forEach((it, k) => it.toggleAttribute("data-active", k === i));
      if (!played.has(i)) { played.add(i); animateScreen(screens[i], gsap.timeline(), 0.15); }
    };
    setActive(0);
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: q("[data-pin]")[0], start: "top top", end: `+=${Math.max(1, n - 1) * 90}%`, pin: true, scrub: 0.6,
        snap: n > 1 ? { snapTo: 1 / (n - 1), duration: 0.5, ease: "power2.inOut" } : undefined,
        onUpdate: (st) => setActive(Math.min(n - 1, Math.round(st.progress * (n - 1)))),
      },
    });
    for (let i = 1; i < n; i++) {
      tl.to(screens[i], { clipPath: "inset(0% 0% 0% 0%)", ease: "power2.inOut", duration: 1 }, i - 1)
        .fromTo(screens[i - 1], { scale: 1, filter: "brightness(1)" }, { scale: 0.94, filter: "brightness(0.9)", ease: "power2.inOut", duration: 1, immediateRender: false }, i - 1);
    }
    const wide = window.matchMedia("(min-width: 1024px)").matches;
    tl.to(q("[data-progress]"), wide ? { scaleY: 1, ease: "none", duration: Math.max(1, n - 1) } : { scaleX: 1, ease: "none", duration: Math.max(1, n - 1) }, 0);
    gsap.from(q("[data-intro] > *"), { y: 40, opacity: 0, duration: 1, stagger: 0.1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 75%" } });
    ScrollTrigger.refresh();
  }, { scope: root });

  const total = String(items.length).padStart(2, "0");
  return (
    <section ref={root} id="screens" className="relative scroll-mt-0 bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-6"><Intro eyebrow="Shown working" h2={page.screens.h2} intro={page.screens.intro} /></div>
      <div data-pin className="relative mt-2 h-[100svh]">
        <div className="mx-auto flex h-full max-w-[1320px] flex-col justify-center gap-6 px-5 sm:px-6 lg:grid lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="relative lg:col-span-4">
            <div className="absolute left-0 top-0 h-[2px] w-full bg-navy/10 lg:h-full lg:w-[2px]"><div data-progress className="h-full w-full origin-left scale-x-0 bg-brand lg:origin-top lg:scale-x-100 lg:scale-y-0" /></div>
            <ol className="space-y-2 pt-4 lg:pl-8 lg:pt-0">
              {items.map((m, i) => (
                <li data-step-item key={m.key + i} className="group rounded-2xl p-4 transition-all duration-500 max-lg:hidden max-lg:data-[active]:block data-[active]:bg-white data-[active]:shadow-[0_20px_50px_-25px_rgba(16,36,79,0.35)]">
                  <div className="flex items-center gap-3 text-[13px] font-semibold text-navy/40 transition-colors group-data-[active]:text-brand">
                    <span className="tabular">{String(i + 1).padStart(2, "0")}<span className="lg:hidden"> / {total}</span></span>{m.tag}
                  </div>
                  <div className="mt-1 text-[19px] font-semibold leading-snug tracking-tight text-navy/45 transition-colors group-data-[active]:text-navy">{m.title}</div>
                  <div className="grid grid-rows-[0fr] transition-all duration-500 group-data-[active]:grid-rows-[1fr]">
                    <div className="overflow-hidden">
                      <p className="mt-2 text-[14.5px] leading-relaxed text-mute">{m.body}</p>
                      <ul className="mt-3 space-y-1 text-[13.5px] text-navy/80 max-sm:hidden">
                        {m.points.map((p) => <li key={p} className="flex gap-2"><span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-brand" />{p}</li>)}
                      </ul>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="relative max-lg:order-first lg:col-span-8">
            <div className="relative aspect-[1440/932]">
              {items.map((m, i) => {
                const S = CATALOG[m.key];
                return (
                  <div data-step-screen key={m.key + i} className="absolute inset-0 origin-top">
                    <BrowserFrame url={m.url}><ScaledScreen width={1440} height={900}><S /></ScaledScreen></BrowserFrame>
                  </div>
                );
              })}
            </div>
            <p className="mt-3 text-right text-[12px] text-mute max-lg:hidden">{note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
