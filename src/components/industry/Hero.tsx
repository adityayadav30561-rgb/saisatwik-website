"use client";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap, SplitText, useGSAP, animateScreen } from "@/lib/gsap";
import Header from "@/components/Header";
import Glyph from "@/components/ui/Glyph";
import ScaledScreen from "@/components/ui/ScaledScreen";
import { CATALOG } from "@/components/sap/catalog";
import type { IndustryPage } from "@/content/industries";

const TONE = { pos: "bg-emerald-500", warn: "bg-amber-500", neg: "bg-red-500" } as const;

/** Dark hero: copy on the left; on the right a photo graded toward navy, an SAP screen overlapping it, and live-looking status chips. */
export default function IndustryHero({ page }: { page: IndustryPage }) {
  const root = useRef<HTMLElement>(null);
  const S = CATALOG[page.hero.screen];
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const split = SplitText.create(q("[data-title]"), { type: "words,lines", mask: "lines" });
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.from(q("[data-in]"), { y: 24, opacity: 0, duration: 1, stagger: 0.06 }, 0)
      .from(split.words, { yPercent: 110, duration: 1.1, stagger: 0.03 }, 0.1)
      .fromTo(q("[data-photo]"), { clipPath: "inset(12% 12% 12% 12% round 20px)", scale: 1.08 }, { clipPath: "inset(0% 0% 0% 0% round 20px)", scale: 1, duration: 1.6 }, 0.15)
      .from(q("[data-shot]"), { y: 60, opacity: 0, duration: 1.3 }, 0.6)
      .from(q("[data-chip]"), { y: 16, opacity: 0, scale: 0.94, duration: 0.8, stagger: 0.12 }, 0.95)
      .from(q("[data-fact]"), { y: 20, opacity: 0, duration: 0.9, stagger: 0.06 }, 0.6);
    animateScreen(q("[data-screen]")[0], tl, 1.1);
    gsap.to(q("[data-parallax]"), { yPercent: 8, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
    return () => split.revert();
  }, { scope: root });

  return (
    <section ref={root} className="relative overflow-clip bg-ink text-white">
      <Header />
      <div className="mx-auto max-w-[1320px] px-5 pb-16 pt-28 sm:px-6 sm:pb-24 sm:pt-32">
        <nav aria-label="Breadcrumb" data-in className="flex flex-wrap items-center gap-2 text-[13px] text-white/45">
          <Link href="/" className="hover:text-white">Home</Link><span aria-hidden>/</span>
          <Link href="/industries/" className="hover:text-white">Industries</Link><span aria-hidden>/</span>
          <span aria-current="page" className="text-white/80">{page.name}</span>
        </nav>

        <div className="mt-10 grid items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div>
            <div data-in className="flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.18em] text-white/60">
              <span className="grid size-9 place-items-center rounded-[10px] ring-1 ring-white/15" style={{ color: page.tint, background: `${page.tint}1f` }}><Glyph n={page.icon} className="size-[18px]" /></span>
              {page.hero.eyebrow}
            </div>
            <h1 data-title className="mt-6 text-balance text-[42px] leading-[1.03] sm:text-[62px]">{page.hero.h1[0]} <span className="accent text-glow">{page.hero.h1[1]}</span></h1>
            <p data-in className="mt-6 max-w-[560px] text-[17px] leading-relaxed text-white/65">{page.hero.sub}</p>
            <div data-in className="mt-9 flex flex-wrap gap-3">
              <Link href={`/contact/?topic=${page.topic}`} className="rounded-full bg-white px-6 py-3.5 text-[15.5px] font-medium text-ink transition hover:bg-glow hover:text-white">Talk to an industry lead →</Link>
              <a href="#screens" className="rounded-full px-6 py-3.5 text-[15.5px] text-white ring-1 ring-white/25 transition hover:bg-white/10">See it in SAP ↓</a>
            </div>
          </div>

          <div className="relative pb-16 sm:pb-20 lg:pb-10 lg:pl-10">
            <div data-photo className="relative aspect-[4/3] overflow-hidden rounded-[20px] lg:aspect-[5/4]">
              <div data-parallax className="absolute -inset-y-[6%] inset-x-0">
                <Image src={page.hero.img} alt={page.hero.alt} fill priority sizes="(min-width: 1024px) 640px, 100vw" className="object-cover" />
              </div>
              <div aria-hidden className="absolute inset-0 bg-navy/35 mix-blend-multiply" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
            </div>

            <ul className="absolute right-3 top-3 flex max-w-[62%] flex-col items-end gap-2 sm:right-5 sm:top-5">
              {page.hero.chips.map((c) => (
                <li data-chip key={c.k} className="flex items-center gap-2.5 rounded-[10px] bg-white/95 px-3 py-2 text-[12px] text-fiori-text shadow-[0_12px_30px_-12px_rgba(0,0,0,0.5)] backdrop-blur sm:text-[13px]">
                  <span className={`size-2 shrink-0 rounded-full ${c.tone ? TONE[c.tone] : "bg-fiori-brand"}`} />
                  <span className="text-fiori-sub">{c.k}</span>
                  <span className="font-semibold">{c.v}</span>
                </li>
              ))}
            </ul>

            <div data-shot className="absolute -bottom-2 left-3 w-[64%] sm:left-5 lg:-left-4 lg:bottom-0 lg:w-[58%]">
              <div className="overflow-hidden rounded-[10px] bg-white shadow-[0_30px_70px_-20px_rgba(0,0,0,0.7)] ring-1 ring-white/20">
                <ScaledScreen width={1440} height={900}><div data-screen className="h-full w-full"><S /></div></ScaledScreen>
              </div>
            </div>
          </div>
        </div>

        <dl className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-[14px] bg-white/10 min-[560px]:grid-cols-3">
          {page.facts.map((f) => (
            <div data-fact key={f.l} className="bg-ink px-5 py-5">
              <dt className="text-[20px] font-semibold tracking-tight sm:text-[22px]">{f.v}</dt>
              <dd className="mt-1 text-[13.5px] leading-snug text-white/50">{f.l}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
