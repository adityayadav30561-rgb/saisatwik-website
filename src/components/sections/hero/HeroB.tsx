"use client";
import { useRef } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP, animateScreen } from "@/lib/gsap";
import Header from "@/components/Header";
import ScaledScreen from "@/components/ui/ScaledScreen";
import { Phone } from "@/components/ui/Frames";
import EppmGantt from "@/components/sap/EppmGantt";
import { HERO } from "@/content/site";
import { Ctas, Stats, countStats } from "./shared";
import { MapField, PhotoField, PixelField, VideoField } from "./HeroBg";

export type HeroBg = "plain" | "pixels" | "map" | "photo" | "video";

/** Variant B: "Cinematic reveal": centred headline; a large SAP EPPM screen tilts flat and scales up as you scroll, app phones slide in. */
export default function HeroB({ bg = "video" }: { bg?: HeroBg } = {}) {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const el = root.current!;
    const q = gsap.utils.selector(el);
    const split = SplitText.create(q("[data-hero-title]"), { type: "words,lines", mask: "lines" });
    const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
    intro.from(q("[data-header]"), { y: -30, opacity: 0, duration: 1 })
      .from(q("[data-eyebrow]"), { y: 16, opacity: 0, duration: 0.8 }, 0.1)
      .from(split.words, { yPercent: 110, duration: 1.1, stagger: 0.035 }, 0.2)
      .from(q("[data-hero-sub]"), { y: 20, opacity: 0, duration: 1 }, 0.7)
      .from(q("[data-hero-cta]"), { y: 20, opacity: 0, duration: 1 }, 0.8)
      .from(q("[data-screen-wrap]"), { y: 200, opacity: 0, duration: 1.6 }, 0.6);
    animateScreen(q("[data-screen]")[0], intro, 1.2);

    const scrub = gsap.timeline({ scrollTrigger: { trigger: q("[data-scroll-zone]")[0], start: "top top", end: "bottom bottom", scrub: 1, invalidateOnRefresh: true } });
    // Screen settles just under the stats row (which sits taller on phones, as a 2×2 grid), never above 60vh.
    const settleY = () => {
      const stats = q("[data-stats-top]")[0] as HTMLElement, wrap = q("[data-screen-wrap]")[0] as HTMLElement;
      return Math.max(-window.innerHeight * 0.6, stats.offsetTop + stats.offsetHeight + 28 - wrap.offsetTop);
    };
    scrub.fromTo(q("[data-screen]"), { rotateX: 32, scale: 0.84 }, { rotateX: 0, scale: 1, ease: "none" }, 0)
      .to(q("[data-screen-wrap]"), { y: settleY, ease: "none" }, 0)
      .to(q("[data-hero-copy]"), { opacity: 0, y: -120, scale: 0.96, ease: "none", duration: 0.45 }, 0)
      .fromTo(q("[data-phone-l]"), { x: -160, opacity: 0, rotate: -12 }, { x: 0, opacity: 1, rotate: -6, ease: "power2.out" }, 0.25)
      .fromTo(q("[data-phone-r]"), { x: 160, opacity: 0, rotate: 12 }, { x: 0, opacity: 1, rotate: 6, ease: "power2.out" }, 0.3)
    ;
    // Stats take the headline's place once it has faded and the screens fill the view; numbers count up once.
    scrub.fromTo(q("[data-stats-top]"), { opacity: 0, y: 40 }, { opacity: 1, y: 0, ease: "power2.out", duration: 0.25 }, 0.5);
    const statsTl = gsap.timeline({ paused: true });
    statsTl.from(q("[data-stat]"), { y: 20, opacity: 0, duration: 0.8, stagger: 0.08, ease: "expo.out" }, 0);
    countStats(el, statsTl, 0);
    ScrollTrigger.create({ trigger: q("[data-scroll-zone]")[0], start: "top top", end: "bottom bottom", onUpdate: (st) => { if (st.progress > 0.62 && !statsTl.isActive() && statsTl.progress() === 0) statsTl.play(); } });
    return () => split.revert();
  }, { scope: root });

  return (
    <section ref={root} className="relative isolate overflow-clip bg-ink text-white">
      <Header />
      <div data-scroll-zone className="relative h-[200vh]">
        <div className="sticky top-0 isolate flex h-[100svh] flex-col items-center overflow-hidden pt-28">
          {bg === "pixels" && <PixelField />}
          {bg === "map" && <MapField />}
          {bg === "photo" && <PhotoField />}
          {bg === "video" && <VideoField />}
          <div data-hero-copy className="mx-auto max-w-[980px] px-5 text-center sm:px-6">
            <div data-eyebrow className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-3 py-1.5 text-[12.5px] text-white/70 ring-1 ring-white/10">
              <span className="size-1.5 rounded-full bg-mint" />{HERO.eyebrow} · {HERO.regions.join(" · ")}
            </div>
            <h1 data-hero-title className="text-balance text-[42px] font-semibold leading-[1.02] tracking-[-0.04em] min-[400px]:text-[48px] sm:text-[64px] xl:text-[80px]">
              SAP that runs the business. <span className="accent tracking-[-0.01em] text-glow">Software</span> that grows it.
            </h1>
            <p data-hero-sub className="mx-auto mt-5 max-w-[640px] text-[16px] sm:text-[17px] leading-relaxed text-white/65">{HERO.sub}</p>
            <div className="mt-7 flex justify-center [&>div]:justify-center"><Ctas /></div>
          </div>

          <div data-stats-top className="pointer-events-none absolute inset-x-0 top-[17vh] z-30 mx-auto w-[min(1100px,88vw)] sm:top-[6vh] opacity-0"><Stats /></div>

          <div data-screen-wrap className="absolute inset-x-0 top-[88%] mx-auto sm:top-[80%] w-[min(1180px,92vw)] [perspective:1800px]">
            <div data-phone-l className="absolute max-sm:hidden -left-[10%] top-[16%] z-20 w-[15%]"><Phone src="/screens/app-ayurveda-1.webp" alt="Maharishi Ayurveda app home" /></div>
            <div data-phone-r className="absolute max-sm:hidden -right-[10%] top-[10%] z-20 w-[15%]"><Phone src="/screens/app-events-dark-2.webp" alt="Event Intelligence app explore" /></div>
            <div data-screen className="origin-top overflow-hidden rounded-2xl bg-white shadow-[0_40px_100px_-30px_rgba(0,0,0,0.75)] ring-1 ring-white/15">
              <ScaledScreen width={1440} height={900}><EppmGantt /></ScaledScreen>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
