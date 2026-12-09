"use client";
import { useRef } from "react";
import Link from "next/link";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import Header from "@/components/Header";
import ScaledScreen from "@/components/ui/ScaledScreen";
import { CATALOG } from "@/components/sap/catalog";
import EccA from "@/components/sections/ecc/EccA";
import { CtaF } from "@/components/sections/cta/CtaAlt";
import { SAP_HUB, SERVICES, SOLUTIONS, sapHref } from "@/content/sap-pages";
import Intro from "./Intro";

/** /services/sap/: every SAP solution as a card with its main screen, the 2027 band, then the services as an index list. */
export default function SapHub() {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const split = SplitText.create(q("[data-title]"), { type: "words,lines", mask: "lines" });
    gsap.timeline({ defaults: { ease: "expo.out" } })
      .from(q("[data-in]"), { y: 24, opacity: 0, duration: 1, stagger: 0.06 }, 0)
      .from(split.words, { yPercent: 110, duration: 1.1, stagger: 0.03 }, 0.1);
    gsap.from(q("[data-card]"), { y: 50, opacity: 0, duration: 1, stagger: 0.06, ease: "expo.out", scrollTrigger: { trigger: q("[data-cards]")[0], start: "top 85%" } });
    gsap.from(q("[data-svc]"), { y: 30, opacity: 0, duration: 0.9, stagger: 0.06, ease: "expo.out", scrollTrigger: { trigger: q("[data-svcs]")[0], start: "top 80%" } });
    return () => split.revert();
  }, { scope: root });

  return (
    <div ref={root}>
      <section className="relative bg-ink pb-20 text-white sm:pb-24">
        <Header />
        <div className="mx-auto max-w-[1320px] px-5 pt-28 sm:px-6 sm:pt-36">
          <nav aria-label="Breadcrumb" data-in className="flex gap-2 text-[13px] text-white/45"><Link href="/" className="hover:text-white">Home</Link><span aria-hidden>/</span><span aria-current="page" className="text-white/80">SAP</span></nav>
          <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <div data-in className="text-[13px] font-medium uppercase tracking-[0.18em] text-glow">{SAP_HUB.eyebrow}</div>
              <h1 data-title className="mt-4 text-balance text-[42px] leading-[1.03] sm:text-[68px]">{SAP_HUB.h1[0]} <span className="accent">{SAP_HUB.h1[1]}</span></h1>
            </div>
            <div>
              <p data-in className="text-[17px] leading-relaxed text-white/65">{SAP_HUB.sub}</p>
              <div data-in className="mt-7 flex flex-wrap gap-3">
                <Link href="/contact/?topic=consultation" className="rounded-full bg-white px-6 py-3.5 text-[15.5px] font-medium text-ink transition hover:bg-glow hover:text-white">Talk to an SAP consultant →</Link>
                <Link href="/services/sap/s4hana-migration/" className="rounded-full px-6 py-3.5 text-[15.5px] text-white ring-1 ring-white/25 transition hover:bg-white/10">Free S/4HANA readiness check</Link>
              </div>
            </div>
          </div>
          <div data-in className="mt-14 flex flex-wrap gap-x-8 gap-y-2 border-t border-white/10 pt-6 text-[14px] text-white/55">
            <a href="#solutions" className="hover:text-white">{SOLUTIONS.length} solutions ↓</a>
            <a href="#services" className="hover:text-white">{SERVICES.length} services ↓</a>
            <span>Independent SAP consultancy · not an SAP reseller</span>
          </div>
        </div>
      </section>

      <section id="solutions" className="bg-paper py-20 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6">
          <Intro eyebrow="SAP solutions" h2={["The products,", "shown working."]} intro={SAP_HUB.solutionsIntro} />
          <ul data-cards className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SOLUTIONS.map((p) => {
              const S = CATALOG[p.hero.screen];
              return (
                <li data-card key={p.slug}>
                  <Link href={sapHref(p.slug)} className="group flex h-full flex-col overflow-hidden rounded-[18px] bg-white ring-1 ring-navy/10 transition hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(16,36,79,0.45)]">
                    <div className="relative border-b border-navy/10 bg-[#eef1f5] px-5 pt-5">
                      <div className="overflow-hidden rounded-t-[8px] shadow-[0_12px_30px_-18px_rgba(16,36,79,0.5)] ring-1 ring-black/5">
                        <div className="h-[170px] overflow-hidden"><ScaledScreen width={1440} height={900}><S /></ScaledScreen></div>
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <span className="text-[20px] font-semibold tracking-tight text-navy group-hover:text-brand">{p.name}</span>
                      <span className="mt-2 text-[15px] leading-relaxed text-mute">{p.hero.h1[0]} {p.hero.h1[1]}</span>
                      <span className="mt-auto pt-6 text-[14px] font-medium text-brand">Explore <span className="inline-block transition group-hover:translate-x-1">→</span></span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <EccA />

      <section id="services" className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6">
          <Intro eyebrow="SAP services" h2={["How we", "deliver."]} intro={SAP_HUB.servicesIntro} />
          <ol data-svcs className="mt-14 border-t border-navy/15">
            {SERVICES.map((p, i) => (
              <li data-svc key={p.slug}>
                <Link href={sapHref(p.slug)} className="group grid grid-cols-[40px_1fr_auto] items-baseline gap-x-4 gap-y-2 border-b border-navy/15 py-7 sm:grid-cols-[64px_0.9fr_1.1fr_auto] sm:gap-x-6">
                  <span className="col-start-1 row-start-1 font-mono text-[12px] text-navy/40">{String(i + 1).padStart(2, "0")}</span>
                  <span className="col-start-2 row-start-1 font-display text-[26px] leading-tight text-navy transition group-hover:text-brand sm:text-[32px]">{p.name}</span>
                  <span className="col-span-2 col-start-2 row-start-2 text-[15.5px] leading-relaxed text-mute sm:col-span-1 sm:col-start-3 sm:row-start-1">{p.hero.h1[0]} {p.hero.h1[1]}</span>
                  <span aria-hidden className="col-start-3 row-start-1 text-[20px] text-navy/30 transition group-hover:translate-x-1 group-hover:text-brand sm:col-start-4">→</span>
                </Link>
              </li>
            ))}
            <li data-svc>
              <Link href="/services/staff-augmentation/" className="group grid grid-cols-[40px_1fr_auto] items-baseline gap-x-4 gap-y-2 border-b border-navy/15 py-7 sm:grid-cols-[64px_0.9fr_1.1fr_auto] sm:gap-x-6">
                <span className="col-start-1 row-start-1 font-mono text-[12px] text-navy/40">{String(SERVICES.length + 1).padStart(2, "0")}</span>
                <span className="col-start-2 row-start-1 font-display text-[26px] leading-tight text-navy transition group-hover:text-brand sm:text-[32px]">Hire SAP consultants</span>
                <span className="col-span-2 col-start-2 row-start-2 text-[15.5px] leading-relaxed text-mute sm:col-span-1 sm:col-start-3 sm:row-start-1">Functional and technical SAP consultants on contract or permanent, in the GCC or remote.</span>
                <span aria-hidden className="col-start-3 row-start-1 text-[20px] text-navy/30 transition group-hover:translate-x-1 group-hover:text-brand sm:col-start-4">→</span>
              </Link>
            </li>
          </ol>
        </div>
      </section>

      <CtaF />
    </div>
  );
}
