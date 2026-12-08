"use client";
import { useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";
import { INDUSTRIES } from "@/content/home";
import { sapHref, sapPage, type SapPage } from "@/content/sap-pages";
import Intro from "./Intro";

/** Where this is used (industries with a page-specific note) and where to go next (related SAP pages). */
export default function Related({ page }: { page: SapPage }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.from(q("[data-intro] > *"), { y: 36, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 75%" } });
    gsap.from(q("[data-ind]"), { y: 24, opacity: 0, duration: 0.9, stagger: 0.06, ease: "expo.out", scrollTrigger: { trigger: q("[data-inds]")[0], start: "top 80%" } });
    gsap.from(q("[data-rel]"), { y: 40, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: q("[data-rels]")[0], start: "top 85%" } });
  }, { scope: root });
  const related = page.related.map(sapPage).filter((p): p is SapPage => !!p);
  return (
    <section ref={root} className="bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Intro eyebrow="Industries" h2={["Where we", "use it most."]} intro={`${page.name} for the sectors we know best in the GCC and India.`} />
          <ul data-inds className="border-t border-navy/15">
            {page.industries.map((x) => {
              const ind = INDUSTRIES.find((i) => i.slug === x.slug);
              return (
                <li data-ind key={x.slug}>
                  <Link href={`/industries/${x.slug}/`} className="group grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 border-b border-navy/15 py-5 sm:grid-cols-[200px_1fr_auto]">
                    <span className="col-start-1 row-start-1 whitespace-nowrap font-display text-[24px] leading-tight text-navy transition group-hover:text-brand">{ind?.name ?? x.slug}</span>
                    <span className="col-span-2 col-start-1 row-start-2 text-[15px] text-mute sm:col-span-1 sm:col-start-2 sm:row-start-1">{x.note}</span>
                    <span aria-hidden className="col-start-2 row-start-1 text-navy/30 transition group-hover:translate-x-1 group-hover:text-brand sm:col-start-3">→</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mt-20 flex items-end justify-between gap-6 border-b border-navy/15 pb-5">
          <h2 className="text-[30px] leading-tight text-navy sm:text-[38px]">Related <span className="accent">SAP pages</span></h2>
          <Link href="/services/sap/" className="shrink-0 text-[14.5px] font-medium text-brand">All SAP →</Link>
        </div>
        <ul data-rels className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((r) => (
            <li data-rel key={r.slug}>
              <Link href={sapHref(r.slug)} className="group flex h-full flex-col rounded-[16px] bg-white p-6 ring-1 ring-navy/10 transition hover:-translate-y-1 hover:shadow-[0_24px_50px_-28px_rgba(16,36,79,0.45)]">
                <span className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-mute">{r.kind === "solution" ? "Solution" : "Service"}</span>
                <span className="mt-3 text-[19px] font-semibold tracking-tight text-navy">{r.name}</span>
                <span className="mt-2 text-[14.5px] leading-relaxed text-mute">{r.hero.h1[0]} {r.hero.h1[1]}</span>
                <span className="mt-auto pt-6 text-[14px] font-medium text-brand">Read more <span className="inline-block transition group-hover:translate-x-1">→</span></span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
