"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactForm, { useTopicParam } from "@/components/contact/ContactForm";
import { DirectLines, HqAddress, NextSteps, Offices } from "@/components/contact/shared";
import DotMap, { Arcs, Pins } from "@/components/sections/locations/DotMap";
import { INTENTS } from "@/content/contact";

const ICON: Record<string, React.ReactNode> = {
  call: <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1Z" />,
  check: <><path d="M4 12.5 9 17 20 6" /></>,
  people: <><circle cx="9" cy="8" r="3.2" /><path d="M3 19c.6-3.2 3-5 6-5s5.4 1.8 6 5" /><path d="M16 5.2a3 3 0 0 1 0 5.6M18 14.3c1.6.7 2.7 2.4 3 4.7" /></>,
  app: <><rect x="6" y="3" width="12" height="18" rx="2.5" /><path d="M10.5 18h3" /></>,
};

/** Variant B: "Pick a starting point": dark top with four intents that preselect the form; form with topic chips beside next steps; map of offices. */
export default function ContactB() {
  const root = useRef<HTMLDivElement>(null);
  const [topic, setTopic] = useTopicParam();
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.timeline({ defaults: { ease: "expo.out" } })
      .from(q("[data-in]"), { y: 30, opacity: 0, duration: 1, stagger: 0.07 })
      .from(q("[data-intent]"), { y: 40, opacity: 0, duration: 1, stagger: 0.07 }, 0.25);
    gsap.from(q("[data-step]"), { y: 16, opacity: 0, duration: 0.8, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: q("[data-formrow]")[0], start: "top 75%" } });
    gsap.from(q("[data-pin]"), { scale: 0, transformOrigin: "center", duration: 0.6, stagger: 0.08, ease: "back.out(2)", scrollTrigger: { trigger: q("[data-mapsec]")[0], start: "top 70%" } });
    gsap.fromTo(q("[data-arc]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.4, stagger: 0.15, ease: "power2.inOut", scrollTrigger: { trigger: q("[data-mapsec]")[0], start: "top 70%" } });
    gsap.to(q("[data-pulse]"), { scale: 3, opacity: 0, duration: 2, repeat: -1, ease: "power1.out" });
  }, { scope: root });

  const pick = (k: string) => {
    setTopic(k);
    document.getElementById("enquiry")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div ref={root}>
      <section className="relative bg-navy pb-16 pt-28 text-white sm:pb-20 sm:pt-36">
        <Header />
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6">
          <div className="max-w-[760px]">
            <div data-in className="text-[13px] font-medium uppercase tracking-[0.18em] text-glow">Contact</div>
            <h1 data-in className="mt-4 text-balance text-[42px] leading-[1.04] sm:text-[60px]">Where would you <span className="accent">like to start?</span></h1>
            <p data-in className="mt-5 text-[17px] leading-relaxed text-white/65">Pick one and the form below is ready for it. A consultant replies within one working day.</p>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {INTENTS.map((it) => {
              const on = topic === it.k;
              return (
                <div data-intent key={it.k}>
                  <button type="button" onClick={() => pick(it.k)} aria-pressed={on} className={`group flex h-full w-full flex-col rounded-[18px] p-4 text-left sm:p-6 ring-1 transition ${on ? "bg-white text-navy ring-white" : "bg-white/[0.05] ring-white/12 hover:bg-white/[0.09]"}`}>
                    <svg viewBox="0 0 24 24" className={`size-7 ${on ? "text-brand" : "text-glow"}`} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{ICON[it.icon]}</svg>
                    <span className="mt-4 text-[16px] font-semibold leading-snug tracking-tight sm:mt-6 sm:text-[18px]">{it.t}</span>
                    <span className={`mt-1.5 text-[14px] leading-relaxed max-sm:hidden ${on ? "text-mute" : "text-white/55"}`}>{it.d}</span>
                    <span className={`mt-auto pt-4 text-[13px] font-medium sm:pt-5 sm:text-[13.5px] ${on ? "text-brand" : "text-white/70"}`}>{on ? "Selected ✓" : "Choose →"}</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="enquiry" className="scroll-mt-6 bg-white py-16 sm:py-24">
        <div data-formrow className="mx-auto grid max-w-[1320px] gap-12 px-5 sm:px-6 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
          <div>
            <h2 className="text-[32px] leading-tight text-navy sm:text-[40px]">Tell us a little <span className="accent">about it.</span></h2>
            <div className="mt-8"><ContactForm topicStyle="chips" topic={topic} onTopic={setTopic} /></div>
          </div>
          <aside className="space-y-8 self-start rounded-[20px] bg-paper p-7 ring-1 ring-navy/10 lg:sticky lg:top-8">
            <NextSteps />
            <div className="border-t border-navy/10 pt-7"><div className="mb-4 font-mono text-[11.5px] uppercase tracking-[0.14em] text-mute">Rather not fill a form?</div><DirectLines /></div>
          </aside>
        </div>
      </section>

      <section data-mapsec className="relative overflow-hidden bg-ink py-20 text-white sm:py-24">
        <div className="mx-auto grid max-w-[1320px] items-center gap-10 px-5 sm:px-6 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <h2 className="text-[34px] leading-tight sm:text-[44px]">One team, <span className="accent">four cities.</span></h2>
            <p className="mt-4 max-w-[460px] text-[16px] leading-relaxed text-white/60">Delivery runs from our head office in Greater Noida; consultants work on site in Riyadh, Dubai and Doha.</p>
            <div className="mt-7"><HqAddress dark /></div>
            <div className="mt-8"><Offices dark cols="grid-cols-2" /></div>
          </div>
          <DotMap className="h-auto w-full"><Arcs /><Pins /></DotMap>
        </div>
      </section>
      <Footer />
    </div>
  );
}
