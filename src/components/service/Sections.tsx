"use client";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import Glyph from "@/components/ui/Glyph";
import Intro from "@/components/sap-page/Intro";
import { INDUSTRIES, industryHref, TESTIMONIALS } from "@/content/home";
import { FAMILIES, relatedCard, serviceHref, servicePage, type ServicePage } from "@/content/services";

/** Tools and platforms as a ruled chip list, with a client quote beside it when the family has one. */
export function Stack({ page }: { page: ServicePage }) {
  const root = useRef<HTMLElement>(null);
  const t = TESTIMONIALS.find((x) => x.who === FAMILIES[page.family].quote);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 75%" } })
      .from(q("[data-in]"), { y: 30, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out" })
      .from(q("[data-chip]"), { y: 12, opacity: 0, duration: 0.5, stagger: 0.025, ease: "power2.out" }, 0.2);
  }, { scope: root });
  return (
    <section ref={root} className="bg-white py-20 sm:py-24">
      <div className={`mx-auto grid max-w-[1320px] gap-14 px-5 sm:px-6 ${t ? "lg:grid-cols-[1.1fr_0.9fr]" : ""}`}>
        <div>
          <div data-in className="text-[13px] font-medium uppercase tracking-[0.18em] text-brand">Tools and platforms</div>
          <h2 data-in className="mt-4 text-[34px] leading-[1.08] text-navy sm:text-[44px]">What we <span className="accent">work with.</span></h2>
          <ul className="mt-8 flex flex-wrap gap-2.5">
            {page.stack.map((s) => <li data-chip key={s} className="rounded-full bg-paper px-4 py-2 text-[14.5px] text-navy ring-1 ring-navy/10">{s}</li>)}
          </ul>
        </div>
        {t && (
          <figure data-in className="relative flex flex-col justify-between rounded-[20px] bg-navy p-8 text-white sm:p-10">
            <Glyph n="quote" className="size-9 text-glow" />
            <blockquote className="mt-6 font-display text-[24px] leading-snug sm:text-[28px]">&ldquo;{t.short}&rdquo;</blockquote>
            <figcaption className="mt-8 text-[14px] text-white/60"><span className="font-semibold text-white">{t.who}</span> · {t.topic}</figcaption>
          </figure>
        )}
      </div>
    </section>
  );
}

/** Full-bleed family photograph with one line of how we work. */
export function Band({ page }: { page: ServicePage }) {
  const root = useRef<HTMLElement>(null);
  const b = FAMILIES[page.family].band;
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const split = SplitText.create(q("[data-line]")[0], { type: "lines", mask: "lines" });
    gsap.from(split.lines, { yPercent: 110, duration: 1.2, stagger: 0.1, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 65%" } });
    gsap.fromTo(q("[data-img]"), { yPercent: -8 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
    return () => split.revert();
  }, { scope: root });
  return (
    <section ref={root} className="relative overflow-hidden bg-navy text-white">
      <div data-img className="absolute -inset-y-[10%] inset-x-0"><Image src={b.img} alt={b.alt} fill sizes="100vw" className="object-cover" /></div>
      <div aria-hidden className="absolute inset-0 bg-navy/55 mix-blend-multiply" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/60 to-ink/10" />
      <div className="relative mx-auto flex min-h-[460px] max-w-[1320px] items-end px-5 py-20 sm:min-h-[540px] sm:px-6">
        <blockquote className="max-w-[820px]">
          <p data-line className="text-balance font-display text-[30px] leading-[1.14] sm:text-[46px]">{b.line}</p>
          <footer className="mt-6 text-[13px] font-medium uppercase tracking-[0.18em] text-white/60">How we work · {FAMILIES[page.family].name}</footer>
        </blockquote>
      </div>
    </section>
  );
}

/** The rest of this service family, then related services and industries. */
export function More({ page }: { page: ServicePage }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.from(q("[data-intro] > *"), { y: 36, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 75%" } });
    gsap.from(q("[data-fam]"), { y: 30, opacity: 0, duration: 0.9, stagger: 0.06, ease: "expo.out", scrollTrigger: { trigger: q("[data-fams]")[0], start: "top 85%" } });
    gsap.from(q("[data-rel]"), { y: 30, opacity: 0, duration: 0.9, stagger: 0.06, ease: "expo.out", scrollTrigger: { trigger: q("[data-rels]")[0], start: "top 90%" } });
  }, { scope: root });
  const fam = FAMILIES[page.family];
  const siblings = [fam.hub, ...fam.pages].filter((s, i, a) => a.indexOf(s) === i && s !== page.slug).map(servicePage).filter((p): p is ServicePage => !!p);
  const related = page.related.filter((r) => !siblings.some((s) => s.slug === r)).map(relatedCard).filter((r): r is NonNullable<ReturnType<typeof relatedCard>> => !!r);
  const inds = page.industries.map((s) => INDUSTRIES.find((i) => i.slug === s)).filter((i): i is (typeof INDUSTRIES)[number] => !!i);
  return (
    <section ref={root} className="bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-6">
        {siblings.length > 0 && (
          <>
            <Intro eyebrow={fam.name} h2={["Also in", fam.name.toLowerCase() + "."]} />
            <ul data-fams className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {siblings.map((s) => (
                <li data-fam key={s.slug}>
                  <Link href={serviceHref(s.slug)} className="group flex h-full items-start gap-4 rounded-[16px] bg-white p-5 ring-1 ring-navy/10 transition hover:-translate-y-1 hover:shadow-[0_24px_50px_-28px_rgba(16,36,79,0.45)] sm:p-6">
                    <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-brand/10 text-brand"><Glyph n={s.icon} className="size-5" /></span>
                    <span className="flex-1"><span className="block text-[17px] font-semibold tracking-tight text-navy group-hover:text-brand">{s.name}</span><span className="mt-1 block text-[14.5px] leading-snug text-mute">{s.line}</span></span>
                    <span aria-hidden className="text-navy/30 transition group-hover:translate-x-1 group-hover:text-brand">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}

        <div className={`grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 ${siblings.length ? "mt-20" : ""}`}>
          {related.length > 0 && (
            <div>
              <h3 className="border-b border-navy/15 pb-4 text-[26px] leading-tight text-navy sm:text-[32px]">Related <span className="accent">services</span></h3>
              <ul data-rels>
                {related.map((r) => (
                  <li data-rel key={r.href}>
                    <Link href={r.href} className="group grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 border-b border-navy/15 py-5 sm:grid-cols-[110px_1fr_auto]">
                      <span className="col-start-1 row-start-1 font-mono text-[11.5px] uppercase tracking-[0.14em] text-mute sm:pt-1">{r.kind === "SAP" ? "SAP" : "Service"}</span>
                      <span className="col-span-2 col-start-1 row-start-2 sm:col-span-1 sm:col-start-2 sm:row-start-1"><span className="block font-display text-[22px] leading-tight text-navy group-hover:text-brand">{r.name}</span><span className="mt-1 block text-[14.5px] text-mute">{r.line}</span></span>
                      <span aria-hidden className="col-start-2 row-start-1 text-navy/30 transition group-hover:translate-x-1 group-hover:text-brand sm:col-start-3">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div>
            <h3 className="border-b border-navy/15 pb-4 text-[26px] leading-tight text-navy sm:text-[32px]">Industries <span className="accent">we serve</span></h3>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {inds.map((i) => (
                <li key={i.slug}><Link href={industryHref(i)} className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[14.5px] text-navy ring-1 ring-navy/10 transition hover:ring-brand/40"><span style={{ color: i.tint }}><Glyph n={i.icon} className="size-4" /></span>{i.name}</Link></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
