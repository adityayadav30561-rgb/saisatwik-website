"use client";
import { useRef } from "react";
import Link from "next/link";
import { gsap, SplitText, useGSAP, animateScreen } from "@/lib/gsap";
import Header from "@/components/Header";
import ScaledScreen from "@/components/ui/ScaledScreen";
import { BrowserFrame } from "@/components/ui/Frames";
import { CATALOG } from "@/components/sap/catalog";
import type { SapPage } from "@/content/sap-pages";

export type HeroVariant = "a" | "b" | "c";

function Crumbs({ page, dark }: { page: SapPage; dark: boolean }) {
  const c = dark ? "text-white/45 hover:text-white" : "text-mute hover:text-navy";
  return (
    <nav aria-label="Breadcrumb" data-in className={`flex flex-wrap items-center gap-2 text-[13px] ${dark ? "text-white/45" : "text-mute"}`}>
      <Link href="/" className={c}>Home</Link><span aria-hidden>/</span>
      <Link href="/services/sap/" className={c}>SAP</Link><span aria-hidden>/</span>
      <span aria-current="page" className={dark ? "text-white/80" : "text-navy"}>{page.name}</span>
    </nav>
  );
}

function Actions({ page, dark }: { page: SapPage; dark: boolean }) {
  return (
    <div data-in className="flex flex-wrap gap-3">
      <Link href={`/contact/?topic=${page.topic}`} className={`rounded-full px-6 py-3.5 text-[15.5px] font-medium transition ${dark ? "bg-white text-ink hover:bg-glow hover:text-white" : "bg-brand text-white hover:bg-navy"}`}>{page.hero.cta} →</Link>
      <a href="#screens" className={`rounded-full px-6 py-3.5 text-[15.5px] ring-1 transition ${dark ? "text-white ring-white/25 hover:bg-white/10" : "text-navy ring-navy/20 hover:bg-navy/5"}`}>See the screens ↓</a>
    </div>
  );
}

function Facts({ page, dark, className = "" }: { page: SapPage; dark: boolean; className?: string }) {
  return (
    <dl className={`grid grid-cols-1 gap-px overflow-hidden rounded-[14px] min-[480px]:grid-cols-3 ${dark ? "bg-white/10" : "bg-navy/10"} ${className}`}>
      {page.hero.facts.map((f) => (
        <div data-fact key={f.l} className={`px-5 py-4 ${dark ? "bg-ink" : "bg-white"}`}>
          <dt className={`text-[20px] font-semibold tracking-tight sm:text-[22px] ${dark ? "text-white" : "text-navy"}`}>{f.v}</dt>
          <dd className={`mt-0.5 text-[13px] leading-snug ${dark ? "text-white/50" : "text-mute"}`}>{f.l}</dd>
        </div>
      ))}
    </dl>
  );
}

function Screen({ page, dark }: { page: SapPage; dark?: boolean }) {
  const S = CATALOG[page.hero.screen];
  return <BrowserFrame url={page.hero.url} dark={dark}><ScaledScreen width={1440} height={900}><div data-screen className="h-full w-full"><S /></div></ScaledScreen></BrowserFrame>;
}

/**
 * Page hero. A: dark stage like the homepage, screen tilts flat as you scroll.
 * B: light split, copy left and the screen in perspective on the right. C: white editorial, screen full width below.
 */
export default function Hero({ page, variant = "a" }: { page: SapPage; variant?: HeroVariant }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const split = SplitText.create(q("[data-title]"), { type: "words,lines", mask: "lines" });
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.from(q("[data-in]"), { y: 24, opacity: 0, duration: 1, stagger: 0.06 }, 0)
      .from(split.words, { yPercent: 110, duration: 1.1, stagger: 0.03 }, 0.1)
      .from(q("[data-fact]"), { y: 20, opacity: 0, duration: 0.9, stagger: 0.06 }, 0.5)
      .from(q("[data-shot]"), { y: 120, opacity: 0, duration: 1.5 }, 0.35);
    animateScreen(q("[data-screen]")[0], tl, 0.9);
    if (variant === "a") {
      gsap.fromTo(q("[data-tilt]"), { rotateX: 24, scale: 0.9 }, { rotateX: 0, scale: 1, ease: "none", scrollTrigger: { trigger: q("[data-shot]")[0], start: "top bottom", end: "top 25%", scrub: 1 } });
    }
    return () => split.revert();
  }, { scope: root });

  if (variant === "b") {
    return (
      <section ref={root} className="relative overflow-clip bg-paper pb-20 pt-28 sm:pt-36">
        <Header tone="light" />
        <div className="mx-auto grid max-w-[1320px] items-center gap-12 px-5 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div>
            <Crumbs page={page} dark={false} />
            <div data-in className="mt-8 text-[13px] font-medium uppercase tracking-[0.18em] text-brand">{page.hero.eyebrow}</div>
            <h1 data-title className="mt-4 text-balance text-[42px] leading-[1.04] text-navy sm:text-[56px]">{page.hero.h1[0]} <span className="accent">{page.hero.h1[1]}</span></h1>
            <p data-in className="mt-5 max-w-[540px] text-[17px] leading-relaxed text-mute">{page.hero.sub}</p>
            <div className="mt-8"><Actions page={page} dark={false} /></div>
          </div>
          <div data-shot className="[perspective:1800px]">
            <div className="origin-left lg:[transform:rotateY(-8deg)_rotateX(3deg)]"><Screen page={page} /></div>
          </div>
        </div>
        <div className="mx-auto mt-14 max-w-[1320px] px-5 sm:px-6"><Facts page={page} dark={false} /></div>
      </section>
    );
  }

  if (variant === "c") {
    return (
      <section ref={root} className="relative overflow-clip bg-white pb-16 pt-28 sm:pt-36">
        <Header tone="light" />
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6">
          <Crumbs page={page} dark={false} />
          <div className="mt-10 grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
            <div>
              <div data-in className="text-[13px] font-medium uppercase tracking-[0.18em] text-brand">{page.hero.eyebrow}</div>
              <h1 data-title className="mt-4 text-balance text-[44px] leading-[1.02] text-navy sm:text-[72px]">{page.hero.h1[0]} <span className="accent">{page.hero.h1[1]}</span></h1>
            </div>
            <div>
              <p data-in className="text-[17px] leading-relaxed text-mute">{page.hero.sub}</p>
              <div className="mt-7"><Actions page={page} dark={false} /></div>
            </div>
          </div>
          <Facts page={page} dark={false} className="mt-12" />
          <div data-shot className="mt-12 rounded-[18px] bg-paper p-3 ring-1 ring-navy/10 sm:p-6"><Screen page={page} /></div>
        </div>
      </section>
    );
  }

  return (
    <section ref={root} className="relative overflow-clip bg-ink text-white">
      <Header />
      <div className="mx-auto max-w-[1320px] px-5 pt-28 sm:px-6 sm:pt-32">
        <Crumbs page={page} dark />
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <div data-in className="text-[13px] font-medium uppercase tracking-[0.18em] text-glow">{page.hero.eyebrow}</div>
            <h1 data-title className="mt-4 text-balance text-[42px] leading-[1.03] min-[400px]:text-[46px] sm:text-[68px]">{page.hero.h1[0]} <span className="accent">{page.hero.h1[1]}</span></h1>
          </div>
          <div>
            <p data-in className="text-[17px] leading-relaxed text-white/65">{page.hero.sub}</p>
            <div className="mt-7"><Actions page={page} dark /></div>
          </div>
        </div>
        <Facts page={page} dark className="mt-10" />
      </div>
      <div className="relative mt-12">
        {/* Lower half of the screen sits on white, so the hero hands over to the next section without a hard edge. */}
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-white" />
        <div data-shot className="relative mx-auto max-w-[1180px] px-5 [perspective:2000px] sm:px-6">
          <div data-tilt className="origin-bottom"><Screen page={page} /></div>
        </div>
      </div>
    </section>
  );
}
