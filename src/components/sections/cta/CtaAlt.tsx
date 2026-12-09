"use client";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap, SplitText, useGSAP, animateScreen } from "@/lib/gsap";
import { CONTACT } from "@/content/more";
import Footer from "@/components/Footer";
import ScaledScreen from "@/components/ui/ScaledScreen";
import { CATALOG } from "@/components/sap/catalog";
import { DEF, type Cta } from "./CtaA";

const STEPS = [
  { t: "Tell us what you need", d: "A short form or an email. Two minutes is enough." },
  { t: "A consultant replies", d: "Within one working day, from someone who has done this work." },
  { t: "A first call", d: "We look at your situation together and agree the next step." },
];

const reveal = (root: React.RefObject<HTMLElement | null>) => {
  const q = gsap.utils.selector(root);
  const split = SplitText.create(q("[data-head]")[0], { type: "lines", mask: "lines" });
  const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 70%" } });
  tl.from(split.lines, { yPercent: 110, duration: 1.2, stagger: 0.1, ease: "expo.out" })
    .from(q("[data-in]"), { y: 30, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out" }, 0.4);
  return { tl, split };
};

function Direct({ dark }: { dark?: boolean }) {
  const c = dark ? "text-white/55" : "text-mute";
  const a = dark ? "text-white hover:text-glow" : "text-navy hover:text-brand";
  return (
    <div className="flex flex-wrap gap-x-8 gap-y-2 text-[15px]">
      <span><span className={c}>Email </span><a href={`mailto:${CONTACT.email}`} className={`font-medium ${a}`}>{CONTACT.email}</a></span>
      <span><span className={c}>Phone </span><a href={`tel:${CONTACT.tel}`} className={`font-medium ${a}`}>{CONTACT.phone}</a></span>
    </div>
  );
}

/** D · "What happens next": light paper page; the promise and actions on the left, a white card on the right with a consultant photo and the three steps after you get in touch. */
export function CtaD({ head = DEF.head, primary = DEF.primary, secondary = DEF.secondary }: Cta = {}) {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const { tl, split } = reveal(root);
    const q = gsap.utils.selector(root);
    tl.fromTo(q("[data-card]"), { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, ease: "expo.out" }, 0.2)
      .from(q("[data-step]"), { x: 24, opacity: 0, duration: 0.8, stagger: 0.12, ease: "expo.out" }, 0.6)
      .fromTo(q("[data-line]"), { scaleY: 0 }, { scaleY: 1, duration: 1.2, ease: "expo.inOut", transformOrigin: "50% 0" }, 0.6);
    return () => split.revert();
  }, { scope: root });
  return (
    <>
      <section ref={root} className="bg-paper py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1320px] items-center gap-14 px-5 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <div>
            <div data-in className="text-[13px] font-medium uppercase tracking-[0.18em] text-brand">Next step</div>
            <h2 data-head className="mt-5 text-balance text-[40px] leading-[1.04] text-navy sm:text-[64px]">{head[0]} <span className="accent">{head[1]}</span></h2>
            <div data-in className="mt-10 flex flex-wrap gap-3">
              <Link href={primary.href} className="rounded-full bg-brand px-7 py-4 text-[16px] font-medium text-white transition hover:bg-navy">{primary.label}</Link>
              <Link href={secondary.href} className="rounded-full bg-white px-7 py-4 text-[16px] text-navy ring-1 ring-navy/15 transition hover:ring-navy/40">{secondary.label}</Link>
            </div>
            <div data-in className="mt-10 border-t border-navy/15 pt-6"><Direct /></div>
          </div>
          <div data-card className="overflow-hidden rounded-[24px] bg-white shadow-[0_40px_80px_-40px_rgba(16,36,79,0.35)] ring-1 ring-navy/10">
            <div className="relative h-[200px] sm:h-[240px]">
              <Image src="/services/consulting-talk.webp" alt="A consultant talking a client team through a plan" fill sizes="(min-width:1024px) 520px, 100vw" className="object-cover" />
              <span className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-1.5 text-[13px] font-medium text-navy shadow"><span className="size-2 rounded-full bg-emerald-500" />Replies within one working day</span>
            </div>
            <div className="p-7 sm:p-8">
              <div className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-mute">What happens next</div>
              <ol className="relative mt-6 space-y-6">
                <span data-line aria-hidden className="absolute bottom-3 left-[13px] top-3 w-px bg-brand/30" />
                {STEPS.map((s, i) => (
                  <li data-step key={s.t} className="relative grid grid-cols-[28px_1fr] gap-4">
                    <span className="grid size-7 place-items-center rounded-full bg-brand text-[12.5px] font-semibold text-white">{i + 1}</span>
                    <span><span className="block text-[16.5px] font-semibold tracking-tight text-navy">{s.t}</span><span className="mt-0.5 block text-[14.5px] leading-snug text-mute">{s.d}</span></span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}

/** E · "Photo band": a meeting-room photograph graded navy fills the section; the promise rises over it, with the actions and direct lines on a frosted strip. */
export function CtaE({ head = DEF.head, primary = DEF.primary, secondary = DEF.secondary }: Cta = {}) {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const { split } = reveal(root);
    const q = gsap.utils.selector(root);
    gsap.fromTo(q("[data-img]"), { scale: 1.15 }, { scale: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom bottom", scrub: true } });
    return () => split.revert();
  }, { scope: root });
  return (
    <>
      <section ref={root} className="relative overflow-hidden bg-navy text-white">
        <div data-img className="absolute inset-0"><Image src="/services/consulting.webp" alt="" fill sizes="100vw" className="object-cover" /></div>
        <div aria-hidden className="absolute inset-0 bg-navy/70 mix-blend-multiply" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-navy/20" />
        <div className="relative mx-auto max-w-[1320px] px-5 pb-12 pt-28 sm:px-6 sm:pt-40">
          <h2 data-head className="max-w-[1000px] text-balance text-[40px] leading-[1.04] sm:text-[72px]">{head[0]} <span className="text-white/60">{head[1]}</span></h2>
          <div data-in className="mt-14 grid items-center gap-6 rounded-[20px] bg-white/10 p-5 ring-1 ring-white/15 backdrop-blur-md sm:p-6 md:grid-cols-[auto_1fr]">
            <div className="flex flex-wrap gap-3">
              <Link href={primary.href} className="rounded-full bg-white px-7 py-4 text-[16px] font-medium text-navy transition hover:bg-glow hover:text-white">{primary.label}</Link>
              <Link href={secondary.href} className="rounded-full px-7 py-4 text-[16px] ring-1 ring-white/30 transition hover:bg-white/10">{secondary.label}</Link>
            </div>
            <div className="md:justify-self-end"><Direct dark /></div>
          </div>
          <p data-in className="mt-5 text-[14px] text-white/60">A consultant replies within one working day.</p>
        </div>
      </section>
      <Footer />
    </>
  );
}

/** F · "Brand panel": a white page holding a rounded brand-blue panel; promise and actions on the left, a real SAP launchpad rising out of the panel's corner on the right. */
export function CtaF({ head = DEF.head, primary = DEF.primary, secondary = DEF.secondary }: Cta = {}) {
  const root = useRef<HTMLElement>(null);
  const S = CATALOG["launchpad"];
  useGSAP(() => {
    const { tl, split } = reveal(root);
    const q = gsap.utils.selector(root);
    tl.fromTo(q("[data-shot]"), { y: 120, rotate: 4 }, { y: 0, rotate: -3, duration: 1.6, ease: "expo.out" }, 0.1);
    const sc = q("[data-screen]")[0]; if (sc) animateScreen(sc, tl, 0.6);
    return () => split.revert();
  }, { scope: root });
  return (
    <>
      <section ref={root} className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6">
          <div className="relative overflow-hidden rounded-[28px] bg-brand text-white">
            <div aria-hidden className="absolute -right-40 -top-40 size-[520px] rounded-full bg-white/10" />
            <div className="relative grid lg:grid-cols-[1.1fr_0.9fr]">
              <div className="px-7 py-14 sm:px-14 sm:py-20">
                <div data-in className="text-[13px] font-medium uppercase tracking-[0.18em] text-white/70">Next step</div>
                <h2 data-head className="mt-5 text-balance text-[38px] leading-[1.05] sm:text-[58px]">{head[0]} <span className="text-white/65">{head[1]}</span></h2>
                <div data-in className="mt-10 flex flex-wrap gap-3">
                  <Link href={primary.href} className="rounded-full bg-white px-7 py-4 text-[16px] font-medium text-brand transition hover:bg-navy hover:text-white">{primary.label}</Link>
                  <Link href={secondary.href} className="rounded-full px-7 py-4 text-[16px] ring-1 ring-white/40 transition hover:bg-white/10">{secondary.label}</Link>
                </div>
                <div data-in className="mt-10 border-t border-white/20 pt-6"><Direct dark /></div>
              </div>
              <div className="relative hidden min-h-[420px] lg:block">
                <div data-shot className="absolute -bottom-10 left-4 w-[720px] overflow-hidden rounded-[12px] bg-white shadow-[0_50px_90px_-30px_rgba(5,11,26,0.55)] ring-1 ring-black/10">
                  <ScaledScreen width={1440} height={900}><div data-screen className="h-full w-full"><S /></div></ScaledScreen>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
