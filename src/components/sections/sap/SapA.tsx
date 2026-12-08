"use client";
import { useRef } from "react";
import Link from "next/link";
import { gsap, ScrollTrigger, useGSAP, animateScreen } from "@/lib/gsap";
import ScaledScreen from "@/components/ui/ScaledScreen";
import { BrowserFrame } from "@/components/ui/Frames";
import { SAP_MODULES } from "@/content/sap";
import { SAP_SCREENS } from "@/components/sap/screens";
import { SectionIntro, DATA_NOTE } from "./shared";

/** Variant A: "Pinned stepper": section pins; the module list on the left drives a stack of screens on the right. */
export default function SapA() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const el = root.current!;
    const q = gsap.utils.selector(el);
    const screens = q("[data-step-screen]") as HTMLElement[];
    const items = q("[data-step-item]") as HTMLElement[];
    const n = screens.length;
    gsap.set(screens.slice(1), { clipPath: "inset(100% 0% 0% 0%)" });
    const played = new Set<number>();
    const playScreen = (i: number) => { if (played.has(i)) return; played.add(i); animateScreen(screens[i], gsap.timeline(), 0.15); };
    const setActive = (i: number) => {
      items.forEach((it, k) => it.toggleAttribute("data-active", k === i));
      playScreen(i);
    };
    setActive(0);

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: q("[data-pin]")[0], start: "top top", end: `+=${(n - 1) * 90}%`, pin: true, scrub: 0.6,
        snap: { snapTo: 1 / (n - 1), duration: 0.5, ease: "power2.inOut" },
        onUpdate: (st) => setActive(Math.min(n - 1, Math.round(st.progress * (n - 1)))),
      },
    });
    for (let i = 1; i < n; i++) {
      tl.to(screens[i], { clipPath: "inset(0% 0% 0% 0%)", ease: "power2.inOut", duration: 1 }, i - 1)
        .fromTo(screens[i - 1], { scale: 1, filter: "brightness(1)" }, { scale: 0.94, filter: "brightness(0.9)", ease: "power2.inOut", duration: 1, immediateRender: false }, i - 1);
    }
    tl.to(q("[data-progress]"), { scaleY: 1, ease: "none", duration: n - 1 }, 0);

    gsap.from(q("[data-intro] > *"), { y: 40, opacity: 0, duration: 1, stagger: 0.1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 75%" } });
    ScrollTrigger.refresh();
  }, { scope: root });

  return (
    <section ref={root} id="sap" className="relative bg-paper py-28">
      <div className="mx-auto max-w-[1320px] px-6"><SectionIntro /></div>
      <div data-pin className="relative mt-2 h-[100svh]">
        <div className="mx-auto grid h-full max-w-[1320px] items-center gap-12 px-6 lg:grid-cols-12">
          <div className="relative lg:col-span-4">
            <div className="absolute left-0 top-0 h-full w-[2px] bg-navy/10"><div data-progress className="h-full w-full origin-top scale-y-0 bg-brand" /></div>
            <ol className="space-y-2 pl-8">
              {SAP_MODULES.map((m, i) => (
                <li data-step-item key={m.key} className="group rounded-2xl p-4 transition-all duration-500 data-[active]:bg-white data-[active]:shadow-[0_20px_50px_-25px_rgba(16,36,79,0.35)]">
                  <div className="flex items-center gap-3 text-[13px] font-semibold text-navy/40 transition-colors group-data-[active]:text-brand">
                    <span className="tabular">0{i + 1}</span>{m.tag}
                  </div>
                  <div className="mt-1 text-[19px] font-semibold leading-snug tracking-tight text-navy/45 transition-colors group-data-[active]:text-navy">{m.title}</div>
                  <div className="grid grid-rows-[0fr] transition-all duration-500 group-data-[active]:grid-rows-[1fr]">
                    <div className="overflow-hidden">
                      <p className="mt-2 text-[14.5px] leading-relaxed text-mute">{m.body}</p>
                      <Link href={m.href} className="mt-3 inline-flex text-[14px] font-medium text-brand">Explore {m.tag} →</Link>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="relative lg:col-span-8">
            <div className="relative aspect-[1440/932]">
              {SAP_MODULES.map((m) => {
                const S = SAP_SCREENS[m.key];
                return (
                  <div data-step-screen key={m.key} className="absolute inset-0 origin-top">
                    <BrowserFrame url={m.url}><ScaledScreen width={1440} height={900}><S /></ScaledScreen></BrowserFrame>
                  </div>
                );
              })}
            </div>
            <p className="mt-3 text-right text-[12px] text-mute">{DATA_NOTE}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
