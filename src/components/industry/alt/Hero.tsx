"use client";
import { useRef } from "react";
import Image from "next/image";
import { gsap, SplitText, useGSAP, animateScreen } from "@/lib/gsap";
import Header from "@/components/Header";
import ScaledScreen from "@/components/ui/ScaledScreen";
import { CATALOG } from "@/components/sap/catalog";
import type { IndustryPage } from "@/content/industries";
import { Actions, Chips, Crumbs, Eyebrow } from "../Hero";

function Shot({ page }: { page: IndustryPage }) {
  const S = CATALOG[page.hero.screen];
  return (
    <div className="overflow-hidden rounded-[10px] bg-white shadow-[0_40px_80px_-30px_rgba(5,11,26,0.6)] ring-1 ring-black/10">
      <ScaledScreen width={1440} height={900}><div data-screen className="h-full w-full"><S /></div></ScaledScreen>
    </div>
  );
}

const intro = (q: (s: string) => Element[]) => {
  const split = SplitText.create(q("[data-title]"), { type: "words,lines", mask: "lines" });
  const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
  tl.from(q("[data-in]"), { y: 24, opacity: 0, duration: 1, stagger: 0.06 }, 0)
    .from(split.words, { yPercent: 110, duration: 1.1, stagger: 0.03 }, 0.1);
  return { split, tl };
};

/**
 * B: "Full bleed". The photo fills the first screen behind the headline; the SAP screen and
 * status chips float over its bottom edge into the white page, where the facts sit beside it.
 */
export function IndustryHeroB({ page }: { page: IndustryPage }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const { split, tl } = intro(q);
    tl.fromTo(q("[data-bg]"), { scale: 1.15 }, { scale: 1, duration: 2.2, ease: "power3.out" }, 0)
      .from(q("[data-shot]"), { y: 100, opacity: 0, duration: 1.4 }, 0.5)
      .from(q("[data-chip]"), { x: 30, opacity: 0, duration: 0.8, stagger: 0.12 }, 0.9)
      .from(q("[data-fact]"), { y: 20, opacity: 0, duration: 0.9, stagger: 0.08 }, 0.8);
    animateScreen(q("[data-screen]")[0], tl, 1);
    gsap.to(q("[data-bgwrap]"), { yPercent: 18, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
    return () => split.revert();
  }, { scope: root });

  return (
    <section ref={root} className="relative overflow-clip bg-white">
      <div className="relative overflow-hidden bg-ink text-white">
        <div data-bgwrap className="absolute inset-0">
          <div data-bg className="absolute inset-0">
            <Image src={page.hero.img} alt={page.hero.alt} fill priority sizes="100vw" className="object-cover" />
          </div>
        </div>
        <div aria-hidden className="absolute inset-0 bg-navy/45 mix-blend-multiply" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/55 to-ink/10" />
        <div aria-hidden className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink/70 to-transparent" />
        <Header />
        <div className="relative mx-auto grid min-h-[640px] max-w-[1320px] gap-10 px-5 pb-48 pt-28 sm:min-h-[760px] sm:px-6 sm:pb-56 sm:pt-32 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <Crumbs page={page} />
            <div className="mt-12"><Eyebrow page={page} /></div>
            <h1 data-title className="mt-6 max-w-[760px] text-balance text-[44px] leading-[1.02] sm:text-[72px]">{page.hero.h1[0]} <span className="accent text-glow">{page.hero.h1[1]}</span></h1>
            <p data-in className="mt-6 max-w-[560px] text-[17px] leading-relaxed text-white/75">{page.hero.sub}</p>
            <div className="mt-9"><Actions page={page} /></div>
          </div>
          <Chips page={page} className="hidden items-end self-end lg:flex" />
        </div>
      </div>

      <div className="relative mx-auto -mt-36 grid max-w-[1320px] gap-10 px-5 pb-16 sm:-mt-44 sm:px-6 sm:pb-24 lg:grid-cols-[0.62fr_1.38fr] lg:items-end">
        <dl className="order-2 grid gap-px overflow-hidden rounded-[14px] bg-navy/10 ring-1 ring-navy/10 min-[560px]:grid-cols-3 lg:order-1 lg:grid-cols-1">
          {page.facts.map((f) => (
            <div data-fact key={f.l} className="bg-white px-5 py-5">
              <dt className="text-[20px] font-semibold tracking-tight text-navy sm:text-[22px]">{f.v}</dt>
              <dd className="mt-1 text-[13.5px] leading-snug text-mute">{f.l}</dd>
            </div>
          ))}
        </dl>
        <div data-shot className="order-1 lg:order-2"><Shot page={page} /></div>
      </div>
    </section>
  );
}

/**
 * C: "Collage". Light page; copy and facts on the left; on the right two photographs and the
 * SAP screen overlap like a pinned board, each layer drifting at its own speed as you scroll.
 */
export function IndustryHeroC({ page }: { page: IndustryPage }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const { split, tl } = intro(q);
    tl.fromTo(q("[data-p1]"), { clipPath: "inset(0% 0% 100% 0% round 18px)" }, { clipPath: "inset(0% 0% 0% 0% round 18px)", duration: 1.5, ease: "expo.inOut" }, 0.1)
      .fromTo(q("[data-p2]"), { clipPath: "inset(100% 0% 0% 0% round 18px)" }, { clipPath: "inset(0% 0% 0% 0% round 18px)", duration: 1.4, ease: "expo.inOut" }, 0.35)
      .from(q("[data-shot]"), { y: 80, opacity: 0, duration: 1.3 }, 0.8)
      .from(q("[data-chip]"), { y: 16, opacity: 0, duration: 0.8, stagger: 0.12 }, 1.1)
      .from(q("[data-fact]"), { y: 20, opacity: 0, duration: 0.9, stagger: 0.08 }, 0.6);
    animateScreen(q("[data-screen]")[0], tl, 1.2);
    const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
    gsap.to(q("[data-l1]"), { yPercent: -6, ease: "none", scrollTrigger: st });
    gsap.to(q("[data-l2]"), { yPercent: -16, ease: "none", scrollTrigger: st });
    gsap.to(q("[data-l3]"), { yPercent: -30, ease: "none", scrollTrigger: st });
    return () => split.revert();
  }, { scope: root });

  return (
    <section ref={root} className="relative overflow-clip bg-paper">
      <Header tone="light" />
      <div className="mx-auto grid max-w-[1320px] items-center gap-14 px-5 pb-20 pt-28 sm:px-6 sm:pb-28 sm:pt-36 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <Crumbs page={page} dark={false} />
          <div className="mt-10"><Eyebrow page={page} dark={false} /></div>
          <h1 data-title className="mt-6 text-balance text-[42px] leading-[1.03] text-navy sm:text-[62px]">{page.hero.h1[0]} <span className="accent">{page.hero.h1[1]}</span></h1>
          <p data-in className="mt-6 max-w-[540px] text-[17px] leading-relaxed text-mute">{page.hero.sub}</p>
          <div className="mt-9"><Actions page={page} dark={false} /></div>
          <dl className="mt-12 grid grid-cols-1 gap-x-8 gap-y-5 border-t border-navy/15 pt-6 min-[480px]:grid-cols-3">
            {page.facts.map((f) => (
              <div data-fact key={f.l}>
                <dt className="text-[18px] font-semibold tracking-tight text-navy">{f.v}</dt>
                <dd className="mt-1 text-[13px] leading-snug text-mute">{f.l}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative h-[460px] sm:h-[600px] lg:h-[640px]">
          <div data-l1 className="absolute right-0 top-0 h-[78%] w-[78%]">
            <div data-p1 className="relative h-full w-full overflow-hidden rounded-[18px]">
              <Image src={page.hero.img} alt={page.hero.alt} fill priority sizes="(min-width: 1024px) 520px, 80vw" className="object-cover" />
              <div aria-hidden className="absolute inset-0 bg-navy/20 mix-blend-multiply" />
            </div>
            <Chips page={page} className="absolute -left-3 top-6 items-start sm:-left-8 sm:top-10" />
          </div>
          <div data-l2 className="absolute bottom-[4%] left-0 h-[42%] w-[46%]">
            <div data-p2 className="relative h-full w-full overflow-hidden rounded-[18px] ring-[6px] ring-paper">
              <Image src={page.band.img} alt={page.band.alt} fill sizes="(min-width: 1024px) 300px, 46vw" className="object-cover" />
              <div aria-hidden className="absolute inset-0 bg-navy/20 mix-blend-multiply" />
            </div>
          </div>
          <div data-l3 className="absolute -bottom-2 right-[-2%] w-[62%] sm:right-[-4%]">
            <div data-shot><Shot page={page} /></div>
          </div>
        </div>
      </div>
    </section>
  );
}
