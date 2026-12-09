"use client";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import Header from "@/components/Header";
import Glyph from "@/components/ui/Glyph";
import { CtaF } from "@/components/sections/cta/CtaAlt";
import Intro from "@/components/sap-page/Intro";
import { INDUSTRIES } from "@/content/home";
import { INDUSTRY_PAGES, INDUSTRIES_HUB } from "@/content/industries";
import { IndustryTile } from "./Sections";

/** /industries/: the five SAP industries as a photo mosaic, then the wider range our software and outsourcing teams serve. */
export default function IndustriesHub() {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const split = SplitText.create(q("[data-title]"), { type: "words,lines", mask: "lines" });
    gsap.timeline({ defaults: { ease: "expo.out" } })
      .from(q("[data-in]"), { y: 24, opacity: 0, duration: 1, stagger: 0.06 }, 0)
      .from(split.words, { yPercent: 110, duration: 1.1, stagger: 0.03 }, 0.1)
      .from(q("[data-tile]"), { y: 60, opacity: 0, duration: 1.2, stagger: 0.08 }, 0.4);
    gsap.from(q("[data-intro] > *"), { y: 36, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: q("[data-more]")[0], start: "top 75%" } });
    gsap.from(q("[data-ind]"), { y: 40, opacity: 0, duration: 1, stagger: 0.06, ease: "expo.out", scrollTrigger: { trigger: q("[data-inds]")[0], start: "top 82%" } });
    return () => split.revert();
  }, { scope: root });
  const [first, ...rest] = INDUSTRY_PAGES;
  const more = INDUSTRIES.filter((i) => !i.sap);
  return (
    <div ref={root}>
      <section className="relative overflow-clip bg-ink text-white">
        <Header />
        <div className="mx-auto max-w-[1320px] px-5 pb-20 pt-28 sm:px-6 sm:pb-28 sm:pt-32">
          <nav aria-label="Breadcrumb" data-in className="flex items-center gap-2 text-[13px] text-white/45">
            <Link href="/" className="hover:text-white">Home</Link><span aria-hidden>/</span><span aria-current="page" className="text-white/80">Industries</span>
          </nav>
          <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <div data-in className="text-[13px] font-medium uppercase tracking-[0.18em] text-glow">Industries</div>
              <h1 data-title className="mt-4 text-balance text-[44px] leading-[1.02] sm:text-[68px]">{INDUSTRIES_HUB.h1[0]} <span className="accent text-glow">{INDUSTRIES_HUB.h1[1]}</span></h1>
            </div>
            <p data-in className="text-[17px] leading-relaxed text-white/65">{INDUSTRIES_HUB.sub}</p>
          </div>

          <ul className="mt-14 grid gap-4 lg:grid-cols-3 lg:grid-rows-2">
            <li data-tile className="lg:row-span-2"><IndustryTile page={first} tall /></li>
            {rest.map((p) => <li data-tile key={p.slug}><IndustryTile page={p} /></li>)}
          </ul>
        </div>
      </section>

      <section data-more className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6">
          <Intro eyebrow="Beyond SAP" h2={["Software and teams", "for more sectors."]} intro="Our product engineering, business applications and support outsourcing teams also work in these industries." />
          <ul data-inds className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((i) => (
              <li data-ind key={i.slug}>
                <Link href="/contact/?topic=software" className="group flex h-full overflow-hidden rounded-[16px] bg-paper ring-1 ring-navy/10 transition hover:-translate-y-1 hover:shadow-[0_24px_50px_-28px_rgba(16,36,79,0.45)]">
                  <div className="relative w-[38%] shrink-0 overflow-hidden" style={{ background: `${i.tint}18` }}>
                    {i.img
                      ? <Image src={i.img} alt="" fill sizes="200px" className="object-cover transition duration-[1200ms] group-hover:scale-105" />
                      : <span className="absolute inset-0 grid place-items-center" style={{ color: i.tint }}><Glyph n={i.icon} className="size-12" stroke={1.3} /></span>}
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <span className="grid size-9 place-items-center rounded-[10px] bg-white ring-1 ring-navy/10" style={{ color: i.tint }}><Glyph n={i.icon} className="size-[18px]" /></span>
                    <span className="mt-4 text-[18px] font-semibold tracking-tight text-navy group-hover:text-brand">{i.name}</span>
                    <span className="mt-1.5 text-[14.5px] leading-snug text-mute">{i.line}</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaF />
    </div>
  );
}
