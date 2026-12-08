"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactForm from "@/components/contact/ContactForm";
import { DirectLines, HqAddress, NextSteps, Offices } from "@/components/contact/shared";

/** Variant A: "Split": light page; promise, direct lines and next steps on the left (sticky), the form card on the right; offices with local time below. */
export default function ContactA() {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.timeline({ defaults: { ease: "expo.out" } })
      .from(q("[data-in]"), { y: 30, opacity: 0, duration: 1, stagger: 0.07 })
      .from(q("[data-card]"), { y: 60, opacity: 0, duration: 1.2 }, 0.15)
      .from(q("[data-step]"), { y: 16, opacity: 0, duration: 0.8, stagger: 0.08 }, 0.5);
    gsap.from(q("[data-office]"), { y: 30, opacity: 0, duration: 0.9, stagger: 0.07, ease: "expo.out", scrollTrigger: { trigger: q("[data-offices]")[0], start: "top 80%" } });
  }, { scope: root });

  return (
    <div ref={root}>
      <section className="relative bg-paper pb-20 pt-28 sm:pb-28 sm:pt-36">
        <Header tone="light" />
        <div className="mx-auto grid max-w-[1320px] gap-12 px-5 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="self-start lg:sticky lg:top-28">
            <div data-in className="text-[13px] font-medium uppercase tracking-[0.18em] text-brand">Contact</div>
            <h1 data-in className="mt-4 text-balance text-[42px] leading-[1.04] text-navy sm:text-[58px]">Talk to someone who has <span className="accent">done it before.</span></h1>
            <p data-in className="mt-5 max-w-[480px] text-[17px] leading-relaxed text-mute">SAP programmes, apps, cloud or a team to hire. Tell us what you are working on and a consultant replies within one working day.</p>
            <div data-in className="mt-10"><DirectLines /></div>
            <div className="mt-12 hidden lg:block"><NextSteps /></div>
          </div>
          <div data-card className="self-start rounded-[24px] bg-white p-6 shadow-[0_40px_80px_-50px_rgba(16,36,79,0.35)] ring-1 ring-navy/10 sm:p-10">
            <h2 className="text-[30px] leading-tight text-navy sm:text-[34px]">Send us a note</h2>
            <p className="mb-8 mt-2 text-[15px] text-mute">Two minutes. Only name, email, country and topic are required.</p>
            <ContactForm />
          </div>
          <div className="lg:hidden"><NextSteps /></div>
        </div>
      </section>
      <section data-offices className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6">
          <div className="grid items-end gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
            <div>
              <h2 className="text-[34px] leading-tight text-navy sm:text-[42px]">Greater Noida, Riyadh, <span className="accent">Dubai and Doha.</span></h2>
              <p className="mt-4 max-w-[520px] text-[15px] leading-relaxed text-mute">Delivery runs from our head office in India; consultants work on site in the Gulf when the project needs them.</p>
            </div>
            <HqAddress />
          </div>
          <div className="mt-10"><Offices /></div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
