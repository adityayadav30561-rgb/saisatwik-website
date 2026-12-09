"use client";
import { useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";
import { INDUSTRIES } from "@/content/home";
import { sapHref, sapPage, type SapPage } from "@/content/sap-pages";
import Intro from "../Intro";

const rel = (page: SapPage) => page.related.map(sapPage).filter((p): p is SapPage => !!p).slice(0, 4);

/** B · "Industry tiles": each industry a tile with its colour band and note; related pages as a ruled list with arrows. */
export function RelatedB({ page }: { page: SapPage }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.from(q("[data-intro] > *"), { y: 36, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 75%" } });
    gsap.from(q("[data-tile]"), { y: 40, opacity: 0, duration: 1, stagger: 0.07, ease: "expo.out", scrollTrigger: { trigger: q("[data-tiles]")[0], start: "top 85%" } });
    gsap.from(q("[data-rel]"), { x: -20, opacity: 0, duration: 0.8, stagger: 0.06, ease: "expo.out", scrollTrigger: { trigger: q("[data-rels]")[0], start: "top 85%" } });
  }, { scope: root });
  return (
    <section ref={root} className="bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-6">
        <Intro eyebrow="Industries" h2={["Where we", "use it most."]} />
        <ul data-tiles className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {page.industries.map((x) => {
            const ind = INDUSTRIES.find((i) => i.slug === x.slug);
            return (
              <li data-tile key={x.slug}>
                <Link href={`/industries/${x.slug}/`} className="group flex h-full flex-col overflow-hidden rounded-[16px] bg-white ring-1 ring-navy/10 transition hover:-translate-y-1">
                  <span className="h-1.5 w-full" style={{ background: ind?.tint }} />
                  <span className="flex flex-1 flex-col p-5">
                    <span className="font-display text-[23px] leading-tight text-navy group-hover:text-brand">{ind?.name}</span>
                    <span className="mt-2 text-[14px] leading-relaxed text-mute">{x.note}</span>
                    <span className="mt-auto pt-5 text-[13.5px] font-medium text-brand">Industry page →</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="mt-20 grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <h2 className="text-[34px] leading-tight text-navy sm:text-[42px]">Related <span className="accent">SAP pages</span></h2>
          <ul data-rels className="border-t border-navy/15">
            {rel(page).map((r) => (
              <li data-rel key={r.slug}>
                <Link href={sapHref(r.slug)} className="group flex items-baseline gap-6 border-b border-navy/15 py-5">
                  <span className="w-[72px] shrink-0 font-mono text-[11px] uppercase tracking-[0.14em] text-mute">{r.kind}</span>
                  <span className="flex-1"><span className="block text-[20px] font-semibold tracking-tight text-navy group-hover:text-brand">{r.name}</span><span className="text-[14.5px] text-mute">{r.hero.h1[0]} {r.hero.h1[1]}</span></span>
                  <span aria-hidden className="text-navy/30 transition group-hover:translate-x-1 group-hover:text-brand">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** C · "Next steps band": one dark band: industries as large wrapped words with notes on hover, related pages as cards with their main screen name. */
export function RelatedC({ page }: { page: SapPage }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.from(q("[data-intro] > *"), { y: 36, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 75%" } });
    gsap.from(q("[data-word]"), { yPercent: 60, opacity: 0, duration: 1, stagger: 0.06, ease: "expo.out", scrollTrigger: { trigger: q("[data-words]")[0], start: "top 85%" } });
    gsap.from(q("[data-rel]"), { y: 40, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: q("[data-rels]")[0], start: "top 90%" } });
  }, { scope: root });
  return (
    <section ref={root} className="bg-ink-2 py-20 text-white sm:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-6">
        <Intro eyebrow="Industries" h2={["Built for the sectors", "we know best."]} dark />
        <ul data-words className="mt-10 space-y-1">
          {page.industries.map((x) => {
            const ind = INDUSTRIES.find((i) => i.slug === x.slug);
            return (
              <li key={x.slug} className="overflow-hidden">
                <div data-word><Link href={`/industries/${x.slug}/`} className="group flex flex-col gap-1 border-b border-white/10 py-4 sm:flex-row sm:items-baseline sm:gap-8">
                  <span className="font-display text-[36px] leading-none text-white/80 transition group-hover:text-white sm:text-[56px]">{ind?.name}</span>
                  <span className="text-[15px] text-white/50 transition group-hover:text-glow">{x.note}</span>
                </Link></div>
              </li>
            );
          })}
        </ul>
        <div className="mt-20 font-mono text-[11.5px] uppercase tracking-[0.14em] text-white/40">Related SAP pages</div>
        <ul data-rels className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {rel(page).map((r) => (
            <li data-rel key={r.slug}>
              <Link href={sapHref(r.slug)} className="group flex h-full flex-col rounded-[16px] bg-white/[0.04] p-6 ring-1 ring-white/10 transition hover:bg-white/[0.08]">
                <span className="text-[19px] font-semibold tracking-tight">{r.name}</span>
                <span className="mt-2 text-[14.5px] leading-relaxed text-white/55">{r.hero.h1[0]} {r.hero.h1[1]}</span>
                <span className="mt-auto pt-6 text-[14px] font-medium text-glow">Read more <span className="inline-block transition group-hover:translate-x-1">→</span></span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
