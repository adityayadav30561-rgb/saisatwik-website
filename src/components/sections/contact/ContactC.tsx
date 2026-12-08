"use client";
import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactForm from "@/components/contact/ContactForm";
import { DirectLines, HqAddress, Offices, useLocalTime } from "@/components/contact/shared";
import { NEXT_STEPS } from "@/content/contact";

/** Variant C: "Letter": one dark page; a large serif line with the live time at head office, direct lines set large, the form in chips; next steps as a quiet strip. */
export default function ContactC() {
  const root = useRef<HTMLDivElement>(null);
  const t = useLocalTime("Asia/Kolkata");
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const split = SplitText.create(q("[data-head]")[0], { type: "lines", mask: "lines" });
    gsap.timeline({ defaults: { ease: "expo.out" } })
      .from(split.lines, { yPercent: 110, duration: 1.2, stagger: 0.08 })
      .from(q("[data-in]"), { y: 24, opacity: 0, duration: 1, stagger: 0.07 }, 0.3)
      .from(q("[data-formcol]"), { y: 50, opacity: 0, duration: 1.2 }, 0.35);
    gsap.from(q("[data-office]"), { y: 30, opacity: 0, duration: 0.9, stagger: 0.07, ease: "expo.out", scrollTrigger: { trigger: q("[data-offices]")[0], start: "top 85%" } });
    return () => split.revert();
  }, { scope: root });

  return (
    <div ref={root} className="bg-ink text-white">
      <section className="relative pb-16 pt-28 sm:pb-24 sm:pt-36">
        <Header />
        <div className="mx-auto grid max-w-[1320px] gap-14 px-5 sm:px-6 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <h1 data-head className="text-[44px] leading-[1.03] sm:text-[68px]">Tell us what you are <span className="accent">trying to fix.</span></h1>
            <p data-in className="mt-6 max-w-[460px] text-[17px] leading-relaxed text-white/60">
              <span suppressHydrationWarning className="text-white">{t ? `It is ${t} in Greater Noida. ` : ""}</span>
              A consultant who works in that area replies within one working day.
            </p>
            <div data-in className="mt-12"><DirectLines dark big /></div>
            <ol data-in className="mt-12 grid gap-6 border-t border-white/10 pt-8 sm:grid-cols-3">
              {NEXT_STEPS.map((s, i) => (
                <li key={s.t}><div className="font-mono text-[12px] text-glow">0{i + 1}</div><div className="mt-2 text-[15px] font-semibold">{s.t}</div><p className="mt-1 text-[13.5px] leading-relaxed text-white/50">{s.d}</p></li>
              ))}
            </ol>
          </div>
          <div data-formcol className="self-start rounded-[24px] bg-white/[0.04] p-6 ring-1 ring-white/10 sm:p-9">
            <ContactForm dark topicStyle="chips" />
          </div>
        </div>
      </section>
      <section data-offices className="border-t border-white/10 py-16 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6"><div className="mb-10"><HqAddress dark /></div><Offices dark /></div>
      </section>
      <Footer />
    </div>
  );
}
