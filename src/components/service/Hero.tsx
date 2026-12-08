"use client";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap, SplitText, useGSAP, animateScreen } from "@/lib/gsap";
import Header from "@/components/Header";
import Glyph from "@/components/ui/Glyph";
import ScaledScreen from "@/components/ui/ScaledScreen";
import { BrowserFrame, Phone } from "@/components/ui/Frames";
import { SVC_SCREENS } from "@/components/svc-screens";
import { APP_CASES } from "@/content/home";
import { FAMILIES, serviceHref, type ServicePage } from "@/content/services";

export type ServiceHeroVariant = "a" | "b" | "c";

/** The page's product visual: a browser-framed mock-up, or three real app screens for mobile. */
export function Visual({ page, frame = true }: { page: ServicePage; frame?: boolean }) {
  if (page.hero.screen === "phones") {
    const all = APP_CASES.flatMap((a) => a.screens);
    const shots = [all[1], APP_CASES[1]?.screens[0] ?? all[0], all[2]];
    return (
      <div data-screen className="mx-auto flex max-w-[560px] items-end justify-center gap-4 sm:gap-6">
        {shots.map((s, i) => <div data-row key={s.src} className={i === 1 ? "w-[36%]" : "w-[30%]"}><Phone src={s.src} alt={`${s.label} screen from one of our app case studies`} priority={i === 1} /></div>)}
      </div>
    );
  }
  const S = SVC_SCREENS[page.hero.screen];
  const inner = <ScaledScreen width={1440} height={900}><div data-screen className="h-full w-full"><S.C /></div></ScaledScreen>;
  return frame ? <BrowserFrame url={S.url}>{inner}</BrowserFrame> : <div className="overflow-hidden rounded-[10px] bg-white shadow-[0_40px_80px_-30px_rgba(5,11,26,0.6)] ring-1 ring-black/10">{inner}</div>;
}

function Crumbs({ page, dark }: { page: ServicePage; dark: boolean }) {
  const fam = FAMILIES[page.family];
  const c = dark ? "hover:text-white" : "hover:text-navy";
  return (
    <nav aria-label="Breadcrumb" data-in className={`flex flex-wrap items-center gap-2 text-[13px] ${dark ? "text-white/45" : "text-mute"}`}>
      <Link href="/" className={c}>Home</Link><span aria-hidden>/</span>
      <Link href="/services/" className={c}>Services</Link><span aria-hidden>/</span>
      {fam.hub !== page.slug && <><Link href={serviceHref(fam.hub)} className={c}>{fam.name}</Link><span aria-hidden>/</span></>}
      <span aria-current="page" className={dark ? "text-white/80" : "text-navy"}>{page.name}</span>
    </nav>
  );
}

function Eyebrow({ page, dark }: { page: ServicePage; dark: boolean }) {
  return (
    <div data-in className={`flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.18em] ${dark ? "text-white/60" : "text-mute"}`}>
      <span className={`grid size-9 place-items-center rounded-[10px] ring-1 ${dark ? "bg-white/10 text-glow ring-white/15" : "bg-brand/10 text-brand ring-brand/15"}`}><Glyph n={page.icon} className="size-[18px]" /></span>
      {page.hero.eyebrow}
    </div>
  );
}

function Actions({ page, dark }: { page: ServicePage; dark: boolean }) {
  return (
    <div data-in className="flex flex-wrap gap-3">
      <Link href={`/contact/?topic=${FAMILIES[page.family].topic}`} className={`rounded-full px-6 py-3.5 text-[15.5px] font-medium transition ${dark ? "bg-white text-ink hover:bg-glow hover:text-white" : "bg-brand text-white hover:bg-navy"}`}>{page.hero.cta} →</Link>
      <a href="#scope" className={`rounded-full px-6 py-3.5 text-[15.5px] ring-1 transition ${dark ? "text-white ring-white/25 hover:bg-white/10" : "text-navy ring-navy/20 hover:bg-navy/5"}`}>What&rsquo;s included ↓</a>
    </div>
  );
}

function Facts({ page, dark, cols = "min-[560px]:grid-cols-3", className = "" }: { page: ServicePage; dark: boolean; cols?: string; className?: string }) {
  return (
    <dl className={`grid grid-cols-1 gap-px overflow-hidden rounded-[14px] ${cols} ${dark ? "bg-white/10" : "bg-navy/10 ring-1 ring-navy/10"} ${className}`}>
      {page.hero.facts.map((f) => (
        <div data-fact key={f.l} className={`px-5 py-5 ${dark ? "bg-ink" : "bg-white"}`}>
          <dt className={`text-[20px] font-semibold tracking-tight sm:text-[22px] ${dark ? "text-white" : "text-navy"}`}>{f.v}</dt>
          <dd className={`mt-1 text-[13.5px] leading-snug ${dark ? "text-white/50" : "text-mute"}`}>{f.l}</dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * A: "Dark split": copy left, product screen right on the ink stage, facts below.
 * B: "Full bleed": the family photo fills the first screen; the screen floats over its bottom edge, facts beside it.
 * C: "Centred stage": paper background, centred headline, the screen below tilting flat as you scroll.
 */
export default function ServiceHero({ page, variant = "a" }: { page: ServicePage; variant?: ServiceHeroVariant }) {
  const root = useRef<HTMLElement>(null);
  const fam = FAMILIES[page.family];
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const split = SplitText.create(q("[data-title]"), { type: "words,lines", mask: "lines" });
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.from(q("[data-in]"), { y: 24, opacity: 0, duration: 1, stagger: 0.06 }, 0)
      .from(split.words, { yPercent: 110, duration: 1.1, stagger: 0.03 }, 0.1)
      .from(q("[data-shot]"), { y: 90, opacity: 0, duration: 1.4 }, 0.4)
      .from(q("[data-fact]"), { y: 20, opacity: 0, duration: 0.9, stagger: 0.07 }, 0.6);
    const sc = q("[data-screen]")[0];
    if (sc) animateScreen(sc, tl, 0.9);
    if (variant === "b") {
      tl.fromTo(q("[data-bg]"), { scale: 1.15 }, { scale: 1, duration: 2.2, ease: "power3.out" }, 0);
      gsap.to(q("[data-bgwrap]"), { yPercent: 18, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
    }
    if (variant === "c") gsap.fromTo(q("[data-tilt]"), { rotateX: 22, scale: 0.92 }, { rotateX: 0, scale: 1, ease: "none", scrollTrigger: { trigger: q("[data-shot]")[0], start: "top bottom", end: "top 25%", scrub: 1 } });
    return () => split.revert();
  }, { scope: root });

  if (variant === "b") {
    return (
      <section ref={root} className="relative overflow-clip bg-white">
        <div className="relative overflow-hidden bg-ink text-white">
          <div data-bgwrap className="absolute inset-0"><div data-bg className="absolute inset-0"><Image src={fam.img} alt={fam.alt} fill priority sizes="100vw" className="object-cover" /></div></div>
          <div aria-hidden className="absolute inset-0 bg-navy/45 mix-blend-multiply" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/60 to-ink/15" />
          <div aria-hidden className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink/70 to-transparent" />
          <Header />
          <div className="relative mx-auto min-h-[620px] max-w-[1320px] px-5 pb-48 pt-28 sm:min-h-[740px] sm:px-6 sm:pb-56 sm:pt-32">
            <Crumbs page={page} dark />
            <div className="mt-12"><Eyebrow page={page} dark /></div>
            <h1 data-title className="mt-6 max-w-[780px] text-balance text-[42px] leading-[1.03] sm:text-[68px]">{page.hero.h1[0]} <span className="accent text-glow">{page.hero.h1[1]}</span></h1>
            <p data-in className="mt-6 max-w-[580px] text-[17px] leading-relaxed text-white/75">{page.hero.sub}</p>
            <div className="mt-9"><Actions page={page} dark /></div>
          </div>
        </div>
        <div className="relative mx-auto -mt-36 grid max-w-[1320px] gap-10 px-5 pb-16 sm:-mt-44 sm:px-6 sm:pb-24 lg:grid-cols-[0.62fr_1.38fr] lg:items-end">
          <Facts page={page} dark={false} cols="min-[560px]:grid-cols-3 lg:grid-cols-1" className="order-2 lg:order-1" />
          <div data-shot className="order-1 lg:order-2"><Visual page={page} frame={false} /></div>
        </div>
      </section>
    );
  }

  if (variant === "c") {
    return (
      <section ref={root} className="relative overflow-clip bg-paper pb-20 pt-28 sm:pb-28 sm:pt-36">
        <Header tone="light" />
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6">
          <div className="flex justify-center"><Crumbs page={page} dark={false} /></div>
          <div className="mx-auto mt-10 flex max-w-[900px] flex-col items-center text-center">
            <Eyebrow page={page} dark={false} />
            <h1 data-title className="mt-6 text-balance text-[42px] leading-[1.03] text-navy sm:text-[70px]">{page.hero.h1[0]} <span className="accent">{page.hero.h1[1]}</span></h1>
            <p data-in className="mt-6 max-w-[640px] text-[17px] leading-relaxed text-mute">{page.hero.sub}</p>
            <div className="mt-9 flex justify-center"><Actions page={page} dark={false} /></div>
          </div>
          <div data-shot className="mt-14 [perspective:1800px] sm:mt-16"><div data-tilt className="origin-top"><Visual page={page} /></div></div>
          <Facts page={page} dark={false} className="mx-auto mt-12 max-w-[1000px]" />
        </div>
      </section>
    );
  }

  return (
    <section ref={root} className="relative overflow-clip bg-ink text-white">
      <Header />
      <div className="mx-auto max-w-[1320px] px-5 pb-16 pt-28 sm:px-6 sm:pb-24 sm:pt-32">
        <Crumbs page={page} dark />
        <div className="mt-10 grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
          <div>
            <Eyebrow page={page} dark />
            <h1 data-title className="mt-6 text-balance text-[42px] leading-[1.03] sm:text-[60px]">{page.hero.h1[0]} <span className="accent text-glow">{page.hero.h1[1]}</span></h1>
            <p data-in className="mt-6 max-w-[560px] text-[17px] leading-relaxed text-white/65">{page.hero.sub}</p>
            <div className="mt-9"><Actions page={page} dark /></div>
          </div>
          <div data-shot><Visual page={page} /></div>
        </div>
        <Facts page={page} dark className="mt-14" />
      </div>
    </section>
  );
}
