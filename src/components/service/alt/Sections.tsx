"use client";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import Glyph from "@/components/ui/Glyph";
import Intro from "@/components/sap-page/Intro";
import ScaledScreen from "@/components/ui/ScaledScreen";
import { SVC_SCREENS } from "@/components/svc-screens";
import { logoFor } from "@/content/logos";
import { APP_CASES, INDUSTRIES, industryHref, TESTIMONIALS } from "@/content/home";
import { FAMILIES, relatedCard, serviceHref, servicePage, type ServicePage } from "@/content/services";

const quoteOf = (page: ServicePage) => TESTIMONIALS.find((x) => x.who === FAMILIES[page.family].quote);
const siblingsOf = (page: ServicePage) => {
  const fam = FAMILIES[page.family];
  return [fam.hub, ...fam.pages].filter((s, i, a) => a.indexOf(s) === i && s !== page.slug).map(servicePage).filter((p): p is ServicePage => !!p);
};
const relatedOf = (page: ServicePage, sib: ServicePage[]) =>
  page.related.filter((r) => !sib.some((s) => s.slug === r)).map(relatedCard).filter((r): r is NonNullable<ReturnType<typeof relatedCard>> => !!r);
const industriesOf = (page: ServicePage) =>
  page.industries.map((s) => INDUSTRIES.find((i) => i.slug === s)).filter((i): i is (typeof INDUSTRIES)[number] => !!i);

/* ───────────────────────── Stack ───────────────────────── */

/** One tool as a logo tile: the PNG logo with its name beneath, or the name alone where there is no logo (SAP products). */
function LogoTile({ name }: { name: string }) {
  const src = logoFor(name);
  return (
    <li className="flex h-[124px] w-[176px] shrink-0 flex-col items-center justify-center gap-3 rounded-[16px] bg-white px-4 ring-1 ring-navy/[0.08]">
      {src ? (
        <>
          <Image src={src} alt="" width={120} height={44} className="h-11 w-auto max-w-[120px] object-contain" />
          <span className="text-center text-[13px] leading-tight text-mute">{name}</span>
        </>
      ) : (
        <span className="text-balance text-center font-display text-[20px] leading-tight text-navy">{name}</span>
      )}
    </li>
  );
}

/** B · "Quote first": the client quote large and centred on paper; the tools drift underneath as a wall of logo tiles. */
export function StackB({ page }: { page: ServicePage }) {
  const root = useRef<HTMLElement>(null);
  const t = quoteOf(page);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const words = q("[data-quote]")[0] ? SplitText.create(q("[data-quote]")[0], { type: "words" }) : null;
    const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 70%" } });
    tl.from(q("[data-in]"), { y: 30, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out" });
    if (words) tl.from(words.words, { opacity: 0.12, duration: 0.6, stagger: 0.03, ease: "none" }, 0.1);
    q("[data-track]").forEach((el: Element, i: number) => {
      gsap.fromTo(el, { xPercent: i % 2 ? -50 : 0 }, { xPercent: i % 2 ? 0 : -50, duration: 45, ease: "none", repeat: -1 });
    });
    return () => words?.revert();
  }, { scope: root });
  const rows = page.stack.length >= 8 ? [page.stack.slice(0, Math.ceil(page.stack.length / 2)), page.stack.slice(Math.ceil(page.stack.length / 2))] : [page.stack];
  // Each track holds two identical halves (so a -50% shift loops seamlessly), each half wide enough to fill a wide screen.
  const track = (r: string[]) => { const n = Math.max(1, Math.ceil(1800 / (r.length * 188))); const half = Array.from({ length: n }, () => r).flat(); return [...half, ...half]; };
  return (
    <section ref={root} className="overflow-hidden bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-[1000px] px-5 text-center sm:px-6">
        {t ? (
          <figure>
            <Glyph n="quote" className="mx-auto size-10 text-brand" />
            <blockquote data-quote className="mt-6 text-balance font-display text-[28px] leading-[1.25] text-navy sm:text-[40px]">&ldquo;{t.short}&rdquo;</blockquote>
            <figcaption data-in className="mt-7 text-[14.5px] text-mute"><span className="font-semibold text-navy">{t.who}</span> · {t.topic}</figcaption>
          </figure>
        ) : (
          <h2 data-in className="text-[34px] leading-[1.08] text-navy sm:text-[44px]">What we <span className="accent">work with.</span></h2>
        )}
        <div data-in className="mt-16 text-[13px] font-medium uppercase tracking-[0.18em] text-brand">{t ? "Tools and platforms we use" : "Tools and platforms"}</div>
      </div>
      <ul className="sr-only">{page.stack.map((s) => <li key={s}>{s}</li>)}</ul>
      <div aria-hidden className="mt-8 space-y-3 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        {rows.map((r, i) => (
          <div key={i} className="flex">
            <ul data-track className="flex shrink-0 gap-3 pr-3">
              {track(r).map((s, k) => <LogoTile key={k} name={s} />)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

/** C · "Ruled index": white page, tools in a numbered four-column ruled grid; the quote sits in a narrow column with a brand rule. */
export function StackC({ page }: { page: ServicePage }) {
  const root = useRef<HTMLElement>(null);
  const t = quoteOf(page);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 72%" } })
      .from(q("[data-in]"), { y: 30, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out" })
      .fromTo(q("[data-rule]"), { scaleX: 0 }, { scaleX: 1, duration: 0.8, stagger: 0.03, ease: "expo.out", transformOrigin: "0 50%" }, 0.15)
      .from(q("[data-tool]"), { y: 14, opacity: 0, duration: 0.6, stagger: 0.03, ease: "power2.out" }, 0.25)
      .fromTo(q("[data-bar]"), { scaleY: 0 }, { scaleY: 1, duration: 1, ease: "expo.out", transformOrigin: "50% 0" }, 0.3);
  }, { scope: root });
  return (
    <section ref={root} className="bg-white py-20 sm:py-28">
      <div className={`mx-auto grid max-w-[1320px] gap-14 px-5 sm:px-6 ${t ? "lg:grid-cols-[1fr_360px] lg:gap-20" : ""}`}>
        <div>
          <div data-in className="text-[13px] font-medium uppercase tracking-[0.18em] text-brand">Tools and platforms</div>
          <h2 data-in className="mt-4 text-[34px] leading-[1.08] text-navy sm:text-[44px]">What we <span className="accent">work with.</span></h2>
          <ol className="mt-10 grid grid-cols-2 gap-x-8 sm:grid-cols-3 lg:grid-cols-4">
            {page.stack.map((s, i) => (
              <li key={s} className="relative py-4">
                <span data-rule aria-hidden className="absolute inset-x-0 top-0 h-px bg-navy/15" />
                <span data-tool className="flex items-baseline gap-3"><span className="font-mono text-[11.5px] text-navy/35">{String(i + 1).padStart(2, "0")}</span><span className="text-[17px] font-medium tracking-tight text-navy">{s}</span></span>
              </li>
            ))}
          </ol>
        </div>
        {t && (
          <figure data-in className="relative self-end pl-7">
            <span data-bar aria-hidden className="absolute inset-y-0 left-0 w-[3px] rounded-full bg-brand" />
            <blockquote className="font-display text-[23px] leading-snug text-navy">&ldquo;{t.short}&rdquo;</blockquote>
            <figcaption className="mt-6 text-[14px] text-mute"><span className="font-semibold text-navy">{t.who}</span><br />{t.topic}</figcaption>
          </figure>
        )}
      </div>
    </section>
  );
}

/* ───────────────────────── Band ───────────────────────── */

/** B · "Split": photo on one half, a navy panel on the other with the line and the page's three facts. */
export function BandB({ page }: { page: ServicePage }) {
  const root = useRef<HTMLElement>(null);
  const fam = FAMILIES[page.family];
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const split = SplitText.create(q("[data-line]")[0], { type: "lines", mask: "lines" });
    const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 65%" } });
    tl.fromTo(q("[data-photo]"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 1.4, ease: "expo.inOut" })
      .from(split.lines, { yPercent: 110, duration: 1.1, stagger: 0.1, ease: "expo.out" }, 0.4)
      .from(q("[data-fact]"), { y: 24, opacity: 0, duration: 0.8, stagger: 0.08, ease: "expo.out" }, 0.7);
    gsap.fromTo(q("[data-img]"), { scale: 1.15 }, { scale: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
    return () => split.revert();
  }, { scope: root });
  return (
    <section ref={root} className="grid bg-navy text-white lg:grid-cols-2">
      <div data-photo className="relative min-h-[320px] overflow-hidden lg:min-h-[560px]">
        <div data-img className="absolute inset-0"><Image src={fam.band.img} alt={fam.band.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" /></div>
        <div aria-hidden className="absolute inset-0 bg-navy/25 mix-blend-multiply" />
      </div>
      <div className="flex flex-col justify-center px-5 py-16 sm:px-12 lg:px-16 lg:py-20">
        <div className="text-[13px] font-medium uppercase tracking-[0.18em] text-glow">How we work · {fam.name}</div>
        <p data-line className="mt-6 max-w-[560px] text-balance font-display text-[28px] leading-[1.18] sm:text-[38px]">{fam.band.line}</p>
        <dl className="mt-12 grid gap-6 border-t border-white/15 pt-8 sm:grid-cols-3">
          {page.hero.facts.map((f) => (
            <div data-fact key={f.v}><dt className="text-[17px] font-semibold tracking-tight">{f.v}</dt><dd className="mt-1 text-[14px] leading-snug text-white/60">{f.l}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** C · "Framed": white page; the photo sits inset with rounded corners and opens from a narrow slit as it scrolls in; the line is a serif caption beneath. */
export function BandC({ page }: { page: ServicePage }) {
  const root = useRef<HTMLElement>(null);
  const fam = FAMILIES[page.family];
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.fromTo(q("[data-frame]"), { clipPath: "inset(18% 22% 18% 22% round 28px)" }, { clipPath: "inset(0% 0% 0% 0% round 28px)", ease: "none", scrollTrigger: { trigger: root.current, start: "top 85%", end: "top 20%", scrub: 0.6 } });
    gsap.fromTo(q("[data-img]"), { scale: 1.25 }, { scale: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top 85%", end: "top 20%", scrub: 0.6 } });
    gsap.from(q("[data-cap] > *"), { y: 30, opacity: 0, duration: 1, stagger: 0.1, ease: "expo.out", scrollTrigger: { trigger: q("[data-cap]")[0], start: "top 88%" } });
  }, { scope: root });
  return (
    <section ref={root} className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-6">
        <div data-frame className="relative aspect-[4/3] overflow-hidden sm:aspect-[21/9]">
          <div data-img className="absolute inset-0"><Image src={fam.band.img} alt={fam.band.alt} fill sizes="(min-width:1320px) 1320px, 100vw" className="object-cover" /></div>
        </div>
        <div data-cap className="mt-10 grid gap-6 lg:grid-cols-[260px_1fr] lg:gap-16">
          <div className="text-[13px] font-medium uppercase tracking-[0.18em] text-brand lg:pt-3">How we work<br /><span className="text-mute">{fam.name}</span></div>
          <p className="max-w-[900px] text-balance font-display text-[28px] leading-[1.2] text-navy sm:text-[40px]">{fam.band.line}</p>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── More ───────────────────────── */

/** A small live thumbnail of a service's product screen (or an app screenshot for mobile). */
function Thumb({ page }: { page: ServicePage }) {
  if (page.hero.screen === "phones") {
    const shot = APP_CASES[0].screens[0];
    return <div className="absolute inset-x-0 top-5 mx-auto w-[42%] overflow-hidden rounded-[14px] shadow-[0_18px_30px_-16px_rgba(16,36,79,0.55)] ring-4 ring-ink"><Image src={shot.src} alt="" width={240} height={520} className="h-auto w-full" /></div>;
  }
  const S = SVC_SCREENS[page.hero.screen].C;
  return (
    <div className="absolute left-5 top-5 w-[420px] overflow-hidden rounded-[8px] shadow-[0_18px_30px_-16px_rgba(16,36,79,0.5)] ring-1 ring-black/5">
      <div className="pointer-events-none transition duration-700 ease-out group-hover:-translate-x-8 group-hover:-translate-y-2"><ScaledScreen width={1440} height={900}><S /></ScaledScreen></div>
    </div>
  );
}

/** B · "Screen cards": the family's services as a sideways-scrolling row of cards, each opening on its own product screen; related services and industries in two ruled columns. */
export function MoreB({ page }: { page: ServicePage }) {
  const root = useRef<HTMLElement>(null);
  const fam = FAMILIES[page.family];
  const sib = siblingsOf(page); const rel = relatedOf(page, sib); const inds = industriesOf(page);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.from(q("[data-intro] > *"), { y: 36, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 75%" } });
    gsap.from(q("[data-card]"), { x: 60, opacity: 0, duration: 1, stagger: 0.07, ease: "expo.out", scrollTrigger: { trigger: q("[data-cards]")[0], start: "top 85%" } });
    gsap.from(q("[data-li]"), { y: 20, opacity: 0, duration: 0.7, stagger: 0.04, ease: "expo.out", scrollTrigger: { trigger: q("[data-lists]")[0], start: "top 88%" } });
  }, { scope: root });
  return (
    <section ref={root} className="overflow-hidden bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-6">
        <Intro eyebrow={fam.name} h2={["Also in", fam.name.toLowerCase() + "."]} />
        <ul data-cards className="-mx-5 mt-10 flex snap-x gap-4 overflow-x-auto px-5 pb-4 sm:-mx-6 sm:px-6 [scrollbar-width:none]">
          {sib.map((s) => (
            <li data-card key={s.slug} className="w-[290px] shrink-0 snap-start sm:w-[310px]">
              <Link href={serviceHref(s.slug)} className="group flex h-full flex-col overflow-hidden rounded-[18px] bg-white ring-1 ring-navy/10 transition hover:-translate-y-1 hover:shadow-[0_24px_50px_-28px_rgba(16,36,79,0.45)]">
                <div className="relative h-[190px] overflow-hidden border-b border-navy/10 bg-[#eef1f5]"><Thumb page={s} /></div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="flex items-center gap-2.5 text-brand"><Glyph n={s.icon} className="size-4" /><span className="font-mono text-[11px] uppercase tracking-[0.14em] text-mute">{fam.name}</span></span>
                  <span className="mt-3 font-display text-[24px] leading-tight text-navy group-hover:text-brand">{s.name}</span>
                  <span className="mt-2 flex-1 text-[14.5px] leading-snug text-mute">{s.line}</span>
                  <span className="mt-5 text-[14px] font-medium text-brand">Read more <span className="inline-block transition group-hover:translate-x-1">→</span></span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <div data-lists className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-16">
          {rel.length > 0 && (
            <div>
              <div className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-mute">Related services</div>
              <ul className="mt-3">
                {rel.map((r) => (
                  <li data-li key={r.href}><Link href={r.href} className="group flex items-baseline justify-between gap-4 border-b border-navy/15 py-4"><span className="text-[17px] font-medium text-navy group-hover:text-brand">{r.name}{r.kind === "SAP" && <span className="ml-2 rounded bg-navy/5 px-1.5 py-0.5 font-mono text-[10.5px] text-mute">SAP</span>}</span><span aria-hidden className="text-navy/30 group-hover:text-brand">→</span></Link></li>
                ))}
              </ul>
            </div>
          )}
          <div>
            <div className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-mute">Industries we serve</div>
            <ul className="mt-3 grid grid-cols-2">
              {inds.map((i) => (
                <li data-li key={i.slug}><Link href={industryHref(i)} className="group flex items-center gap-3 border-b border-navy/15 py-4 text-[16px] text-navy hover:text-brand"><span style={{ color: i.tint }}><Glyph n={i.icon} className="size-4" /></span>{i.name}</Link></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/** C · "Dark index": a navy band; the family's services as a big serif ruled list whose arrow slides on hover, related services and industry chips in a side column. */
export function MoreC({ page }: { page: ServicePage }) {
  const root = useRef<HTMLElement>(null);
  const fam = FAMILIES[page.family];
  const sib = siblingsOf(page); const rel = relatedOf(page, sib); const inds = industriesOf(page);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.from(q("[data-intro] > *"), { y: 36, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 75%" } });
    gsap.timeline({ scrollTrigger: { trigger: q("[data-index]")[0], start: "top 85%" } })
      .fromTo(q("[data-rule]"), { scaleX: 0 }, { scaleX: 1, duration: 1, stagger: 0.06, ease: "expo.out", transformOrigin: "0 50%" })
      .from(q("[data-name]"), { yPercent: 100, opacity: 0, duration: 0.9, stagger: 0.06, ease: "expo.out" }, 0.1);
    gsap.from(q("[data-side] > *"), { y: 30, opacity: 0, duration: 0.9, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: q("[data-side]")[0], start: "top 85%" } });
  }, { scope: root });
  return (
    <section ref={root} className="bg-navy py-20 text-white sm:py-28">
      <div className="mx-auto grid max-w-[1320px] gap-14 px-5 sm:px-6 lg:grid-cols-[1fr_360px] lg:gap-20">
        <div>
          <Intro eyebrow={fam.name} h2={["Also in", fam.name.toLowerCase() + "."]} dark />
          <ul data-index className="mt-10">
            {sib.map((s, i) => (
              <li key={s.slug} className="relative">
                <span data-rule aria-hidden className="absolute inset-x-0 top-0 h-px bg-white/15" />
                <Link href={serviceHref(s.slug)} className="group grid grid-cols-[40px_1fr_auto] items-center gap-4 overflow-hidden py-6">
                  <span className="font-mono text-[12px] text-white/40">{String(i + 1).padStart(2, "0")}</span>
                  <span data-name className="block">
                    <span className="block font-display text-[26px] leading-tight transition group-hover:text-glow sm:text-[34px]">{s.name}</span>
                    <span className="mt-1 block text-[14.5px] text-white/55">{s.line}</span>
                  </span>
                  <span aria-hidden className="grid size-11 place-items-center rounded-full ring-1 ring-white/20 transition group-hover:translate-x-1 group-hover:bg-white group-hover:text-navy">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <aside data-side className="space-y-12 lg:pt-28">
          {rel.length > 0 && (
            <div>
              <div className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-white/50">Related services</div>
              <ul className="mt-4 space-y-2">
                {rel.map((r) => (
                  <li key={r.href}><Link href={r.href} className="flex items-center justify-between rounded-[12px] bg-white/[0.06] px-4 py-3 text-[15.5px] ring-1 ring-white/10 hover:bg-white/10"><span>{r.name}</span>{r.kind === "SAP" && <span className="font-mono text-[10.5px] text-white/50">SAP</span>}</Link></li>
                ))}
              </ul>
            </div>
          )}
          <div>
            <div className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-white/50">Industries we serve</div>
            <ul className="mt-4 flex flex-wrap gap-2">
              {inds.map((i) => (
                <li key={i.slug}><Link href={industryHref(i)} className="flex items-center gap-2 rounded-full bg-white/[0.06] px-3.5 py-2 text-[14px] ring-1 ring-white/10 hover:bg-white/10"><Glyph n={i.icon} className="size-4 text-glow" />{i.name}</Link></li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
