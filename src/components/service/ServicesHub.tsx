"use client";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import Header from "@/components/Header";
import Glyph from "@/components/ui/Glyph";
import ScaledScreen from "@/components/ui/ScaledScreen";
import { CtaF } from "@/components/sections/cta/CtaAlt";
import { CATALOG } from "@/components/sap/catalog";
import { SERVICES as HOME_SERVICES } from "@/content/home";
import { SAP_PAGES } from "@/content/sap-pages";
import { FAMILIES, FAMILY_ORDER, SERVICES_HUB, serviceHref, servicePage, type ServicePage } from "@/content/services";

/** /services/: SAP first, then the six service families as alternating photo rows with their pages listed. */
export default function ServicesHub() {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const split = SplitText.create(q("[data-title]"), { type: "words,lines", mask: "lines" });
    gsap.timeline({ defaults: { ease: "expo.out" } })
      .from(q("[data-in]"), { y: 24, opacity: 0, duration: 1, stagger: 0.06 }, 0)
      .from(split.words, { yPercent: 110, duration: 1.1, stagger: 0.03 }, 0.1)
      .from(q("[data-sap]"), { y: 60, opacity: 0, duration: 1.2 }, 0.4);
    q("[data-fam]").forEach((el: Element) => {
      const r = gsap.utils.selector(el);
      gsap.timeline({ scrollTrigger: { trigger: el, start: "top 78%" } })
        .fromTo(r("[data-photo]"), { clipPath: "inset(10% 10% 10% 10% round 20px)" }, { clipPath: "inset(0% 0% 0% 0% round 20px)", duration: 1.4, ease: "expo.out" })
        .from(r("[data-txt]"), { y: 30, opacity: 0, duration: 1, stagger: 0.06, ease: "expo.out" }, 0.1)
        .from(r("[data-li]"), { x: -16, opacity: 0, duration: 0.6, stagger: 0.04, ease: "power2.out" }, 0.3);
    });
    return () => split.revert();
  }, { scope: root });
  const S = CATALOG["launchpad"];
  return (
    <div ref={root}>
      <section className="relative overflow-clip bg-ink text-white">
        <Header />
        <div className="mx-auto max-w-[1320px] px-5 pb-20 pt-28 sm:px-6 sm:pb-24 sm:pt-32">
          <nav aria-label="Breadcrumb" data-in className="flex items-center gap-2 text-[13px] text-white/45"><Link href="/" className="hover:text-white">Home</Link><span aria-hidden>/</span><span aria-current="page" className="text-white/80">Services</span></nav>
          <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <div data-in className="text-[13px] font-medium uppercase tracking-[0.18em] text-glow">Services</div>
              <h1 data-title className="mt-4 text-balance text-[44px] leading-[1.02] sm:text-[68px]">{SERVICES_HUB.h1[0]} <span className="accent text-glow">{SERVICES_HUB.h1[1]}</span></h1>
            </div>
            <p data-in className="text-[17px] leading-relaxed text-white/65">{SERVICES_HUB.sub}</p>
          </div>

          <Link data-sap href="/services/sap/" className="group mt-14 grid overflow-hidden rounded-[20px] bg-white/[0.04] ring-1 ring-white/10 transition hover:bg-white/[0.07] lg:grid-cols-[0.9fr_1.1fr]">
            <div className="p-7 sm:p-10">
              <span className="font-mono text-[12px] uppercase tracking-[0.16em] text-glow">Our core</span>
              <span className="mt-4 block font-display text-[34px] leading-tight sm:text-[44px]">SAP consulting <span className="accent text-white/60">and implementation</span></span>
              <span className="mt-4 block max-w-[480px] text-[16px] leading-relaxed text-white/60">S/4HANA, EPPM and PS, DRC, FICO, SuccessFactors, BTP, Analytics Cloud and Business One, plus migration and support.</span>
              <span className="mt-6 flex flex-wrap gap-2">{SAP_PAGES.filter((p) => p.kind === "solution").slice(0, 6).map((p) => <span key={p.slug} className="rounded-full bg-white/10 px-3 py-1 text-[13px] text-white/80">{p.name}</span>)}</span>
              <span className="mt-8 inline-flex items-center gap-2 text-[15px] font-medium">Explore SAP services <span aria-hidden className="transition group-hover:translate-x-1">→</span></span>
            </div>
            <div className="relative min-h-[240px] overflow-hidden lg:min-h-0">
              <div className="absolute left-8 top-8 w-[720px] overflow-hidden rounded-[10px] shadow-2xl ring-1 ring-white/10 transition duration-700 group-hover:-translate-y-2"><ScaledScreen width={1440} height={900}><S /></ScaledScreen></div>
            </div>
          </Link>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-[1320px] space-y-20 px-5 sm:space-y-28 sm:px-6">
          {FAMILY_ORDER.map((k, i) => {
            const f = FAMILIES[k];
            const hub = servicePage(f.hub)!;
            const pages = [f.hub, ...f.pages].filter((s, j, a) => a.indexOf(s) === j).map(servicePage).filter((p): p is ServicePage => !!p);
            const blurb = HOME_SERVICES.find((s) => s.key === k)?.blurb ?? hub.line;
            return (
              <article data-fam key={k} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <div data-photo className={`relative aspect-[4/3] overflow-hidden rounded-[20px] ${i % 2 ? "lg:order-2" : ""}`}>
                  <Image src={f.img} alt={f.alt} fill sizes="(min-width: 1024px) 640px, 100vw" className="object-cover" />
                  <div aria-hidden className="absolute inset-0 bg-navy/20 mix-blend-multiply" />
                  <span className="absolute left-5 top-5 grid size-12 place-items-center rounded-[12px] bg-white text-brand shadow-lg"><Glyph n={f.icon} className="size-6" /></span>
                </div>
                <div>
                  <div data-txt className="font-mono text-[12px] uppercase tracking-[0.16em] text-mute">{String(i + 1).padStart(2, "0")} · {pages.length} {pages.length === 1 ? "service" : "services"}</div>
                  <h2 data-txt className="mt-3 text-[34px] leading-[1.06] text-navy sm:text-[46px]"><Link href={serviceHref(hub.slug)} className="hover:text-brand">{f.name}</Link></h2>
                  <p data-txt className="mt-4 max-w-[520px] text-[17px] leading-relaxed text-mute">{blurb}</p>
                  <ul className="mt-7 border-t border-navy/15">
                    {pages.map((p) => (
                      <li data-li key={p.slug}>
                        <Link href={serviceHref(p.slug)} className="group flex items-baseline gap-4 border-b border-navy/15 py-3.5">
                          <span className="text-[16.5px] font-medium text-navy group-hover:text-brand">{p.name}</span>
                          <span className="hidden flex-1 truncate text-[14px] text-mute sm:block">{p.line}</span>
                          <span aria-hidden className="ml-auto text-navy/30 transition group-hover:translate-x-1 group-hover:text-brand">→</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <CtaF head={["Tell us what you need.", "A consultant replies within one working day."]} secondary={{ label: "Explore SAP services", href: "/services/sap/" }} />
    </div>
  );
}
