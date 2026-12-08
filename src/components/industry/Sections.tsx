"use client";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import Glyph from "@/components/ui/Glyph";
import ScaledScreen from "@/components/ui/ScaledScreen";
import { CATALOG } from "@/components/sap/catalog";
import Intro from "@/components/sap-page/Intro";
import { sapHref, sapPage, type SapPage } from "@/content/sap-pages";
import { INDUSTRY_PAGES, type IndustryPage } from "@/content/industries";

const reveal = (root: React.RefObject<HTMLElement | null>, sel: string, trigger?: string) => {
  const q = gsap.utils.selector(root);
  gsap.from(q("[data-intro] > *"), { y: 36, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 75%" } });
  gsap.from(q(sel), { y: 40, opacity: 0, duration: 1, stagger: 0.07, ease: "expo.out", scrollTrigger: { trigger: trigger ? q(trigger)[0] : root.current, start: "top 82%" } });
};

/** The industry's recurring problems as icon cards, tinted with the industry colour. */
export function Challenges({ page }: { page: IndustryPage }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => reveal(root, "[data-card]", "[data-cards]"), { scope: root });
  return (
    <section ref={root} className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-6">
        <Intro eyebrow="The challenge" h2={page.challenges.h2} intro={page.challenges.intro} />
        <ul data-cards className="mt-14 grid gap-px overflow-hidden rounded-[18px] bg-navy/10 ring-1 ring-navy/10 sm:grid-cols-2 lg:grid-cols-3">
          {page.challenges.items.map((c, i) => (
            <li data-card key={c.t} className="relative bg-white p-7 sm:p-8">
              <div className="flex items-center justify-between">
                <span className="grid size-11 place-items-center rounded-[12px]" style={{ color: page.tint, background: `${page.tint}14` }}><Glyph n={c.icon} className="size-[22px]" /></span>
                <span className="font-mono text-[12px] text-navy/30">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="mt-6 text-[19px] font-semibold tracking-tight text-navy">{c.t}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-mute">{c.d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** The value chain as a figure: numbered steps on a rail, each with the SAP modules that carry it. */
export function Flow({ page }: { page: IndustryPage }) {
  const root = useRef<HTMLElement>(null);
  const steps = page.flow.steps;
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.from(q("[data-intro] > *"), { y: 36, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 75%" } });
    const tl = gsap.timeline({ scrollTrigger: { trigger: q("[data-flow]")[0], start: "top 80%" } });
    tl.fromTo(q("[data-rail]"), { scaleX: 0, scaleY: 0 }, { scaleX: 1, scaleY: 1, duration: 1.6, ease: "power2.inOut" })
      .from(q("[data-step]"), { y: 30, opacity: 0, duration: 0.9, stagger: 0.12, ease: "expo.out" }, 0.1)
      .from(q("[data-mod]"), { opacity: 0, y: 8, duration: 0.5, stagger: 0.03, ease: "power2.out" }, 0.5);
  }, { scope: root });
  return (
    <section ref={root} className="bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-6">
        <Intro eyebrow="How it fits together" h2={page.flow.h2} intro={page.flow.intro} />
        <figure className="mt-14">
          <div data-flow className="relative">
            <div aria-hidden data-rail className="absolute bottom-6 left-[19px] top-6 w-px origin-top bg-navy/20 lg:hidden" />
            <div aria-hidden data-rail className="absolute left-[5%] right-[5%] top-[19px] hidden h-px origin-left bg-navy/20 lg:block" />
            <ol className="relative grid gap-8 lg:grid-cols-[repeat(var(--n),minmax(0,1fr))] lg:gap-4" style={{ "--n": steps.length } as React.CSSProperties}>
              {steps.map((s, i) => (
                <li data-step key={s.t} className="grid grid-cols-[40px_1fr] gap-x-5 lg:block">
                  <span className="relative z-[1] grid size-10 place-items-center rounded-full bg-white font-mono text-[13px] font-medium ring-1 ring-navy/15 lg:mx-auto" style={{ color: page.tint }}>{i + 1}</span>
                  <div className="lg:mt-5 lg:text-center">
                    <h3 className="font-display text-[24px] leading-tight text-navy">{s.t}</h3>
                    <p className="mt-1 text-[14.5px] leading-snug text-mute">{s.d}</p>
                    <ul className="mt-3 flex flex-wrap gap-1.5 lg:justify-center">
                      {s.sap.map((m) => <li data-mod key={m} className="rounded-[6px] bg-white px-2 py-1 font-mono text-[11.5px] text-navy ring-1 ring-navy/10">{m}</li>)}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <figcaption className="mt-10 text-[13px] text-mute">One record carries each step, so the numbers reconcile without spreadsheets.</figcaption>
        </figure>
      </div>
    </section>
  );
}

/** SAP solutions for this industry: screen thumbnail, name and the industry-specific reason. */
export function Solutions({ page }: { page: IndustryPage }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => reveal(root, "[data-sol]", "[data-sols]"), { scope: root });
  const items = page.solutions.map((s) => ({ ...s, p: sapPage(s.slug) })).filter((s): s is typeof s & { p: SapPage } => !!s.p);
  return (
    <section ref={root} className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Intro eyebrow="SAP solutions" h2={["What we implement", `for ${page.name.toLowerCase()}.`]} />
          <Link href="/services/sap/" className="shrink-0 text-[14.5px] font-medium text-brand">All SAP solutions →</Link>
        </div>
        <ul data-sols className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ p, why }) => {
            const S = CATALOG[p.hero.screen];
            return (
              <li data-sol key={p.slug}>
                <Link href={sapHref(p.slug)} className="group grid h-full grid-cols-[120px_1fr] overflow-hidden rounded-[16px] bg-white ring-1 ring-navy/10 transition hover:-translate-y-1 hover:shadow-[0_24px_50px_-28px_rgba(16,36,79,0.45)] sm:grid-cols-[150px_1fr]">
                  <div className="relative overflow-hidden border-r border-navy/10 bg-[#eef1f5]">
                    <div className="absolute left-3 top-3 w-[300px] overflow-hidden rounded-[6px] shadow-[0_10px_24px_-14px_rgba(16,36,79,0.5)] ring-1 ring-black/5">
                      <div className="pointer-events-none transition duration-700 ease-out group-hover:-translate-x-6"><ScaledScreen width={1440} height={900}><S /></ScaledScreen></div>
                    </div>
                  </div>
                  <div className="p-5 sm:p-6">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-mute">{p.kind === "solution" ? "Solution" : "Service"}</span>
                    <span className="mt-2 block text-[18px] font-semibold tracking-tight text-navy group-hover:text-brand">{p.name}</span>
                    <span className="mt-1.5 block text-[14.5px] leading-relaxed text-mute">{why}</span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/** Full-bleed photograph with a single line of how we work, revealed by line. */
export function Band({ page }: { page: IndustryPage }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const split = SplitText.create(q("[data-line]")[0], { type: "lines", mask: "lines" });
    gsap.from(split.lines, { yPercent: 110, duration: 1.2, stagger: 0.1, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 65%" } });
    gsap.fromTo(q("[data-img]"), { yPercent: -8 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
    return () => split.revert();
  }, { scope: root });
  return (
    <section ref={root} className="relative overflow-hidden bg-navy text-white">
      <div data-img className="absolute -inset-y-[10%] inset-x-0">
        <Image src={page.band.img} alt={page.band.alt} fill sizes="100vw" className="object-cover" />
      </div>
      <div aria-hidden className="absolute inset-0 bg-navy/55 mix-blend-multiply" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/60 to-ink/10" />
      <div className="relative mx-auto flex min-h-[520px] max-w-[1320px] items-end px-5 py-20 sm:min-h-[600px] sm:px-6 sm:py-24">
        <blockquote className="max-w-[820px]">
          <p data-line className="text-balance font-display text-[32px] leading-[1.12] sm:text-[48px]">{page.band.line}</p>
          <footer className="mt-6 text-[13px] font-medium uppercase tracking-[0.18em] text-white/60">{page.band.by}</footer>
        </blockquote>
      </div>
    </section>
  );
}

/** The other SAP industries as photo tiles. */
export function Others({ page }: { page: IndustryPage }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => reveal(root, "[data-other]", "[data-others]"), { scope: root });
  const others = INDUSTRY_PAGES.filter((p) => p.slug !== page.slug);
  return (
    <section ref={root} className="bg-paper py-20 sm:py-24">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-6">
        <div className="flex items-end justify-between gap-6 border-b border-navy/15 pb-5">
          <h2 className="text-[30px] leading-tight text-navy sm:text-[38px]">Other <span className="accent">industries</span></h2>
          <Link href="/industries/" className="shrink-0 text-[14.5px] font-medium text-brand">All industries →</Link>
        </div>
        <ul data-others className="-mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
          {others.map((o) => (
            <li data-other key={o.slug} className="w-[78%] shrink-0 snap-start sm:w-auto">
              <IndustryTile page={o} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Photo tile used on industry pages and the overview. */
export function IndustryTile({ page, tall = false }: { page: IndustryPage; tall?: boolean }) {
  return (
    <Link href={`/industries/${page.slug}/`} className={`group relative flex h-full flex-col justify-end overflow-hidden rounded-[18px] bg-navy text-white ${tall ? "min-h-[420px] sm:min-h-[520px]" : "min-h-[300px]"}`}>
      <Image src={page.hero.img} alt="" fill sizes={tall ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 80vw"} className="object-cover transition duration-[1200ms] ease-out group-hover:scale-105" />
      <div aria-hidden className="absolute inset-0 bg-navy/30 mix-blend-multiply" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />
      <div className="relative p-6">
        <span className="grid size-9 place-items-center rounded-[10px] bg-white/10 ring-1 ring-white/20 backdrop-blur" style={{ color: page.tint }}><Glyph n={page.icon} className="size-[18px]" /></span>
        <span className={`mt-4 block font-display leading-tight ${tall ? "text-[34px] sm:text-[42px]" : "text-[26px]"}`}>{page.name}</span>
        <span className="mt-2 block max-w-[420px] text-[14.5px] leading-snug text-white/70">{page.hero.h1[0]} {page.hero.h1[1]}</span>
        <span className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-medium text-white/90">Explore <span aria-hidden className="transition group-hover:translate-x-1">→</span></span>
      </div>
    </Link>
  );
}
