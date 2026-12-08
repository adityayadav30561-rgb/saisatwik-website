"use client";
import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { FAQS } from "@/content/more";
import { AskCard, Answer, FaqIntro, FaqJsonLd } from "./shared";

const CATS = ["SAP", "Services", "Working with us"] as const;

/** Variant B: "Topic tabs": pick a topic; every answer in it is shown open, as a two-column Q&A sheet. */
export default function FaqB() {
  const root = useRef<HTMLElement>(null);
  const [cat, setCat] = useState<(typeof CATS)[number]>("SAP");
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.from(q("[data-in]"), { y: 40, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 70%" } });
  }, { scope: root });
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.from(q("[data-qa]"), { y: 30, opacity: 0, duration: 0.7, stagger: 0.06, ease: "expo.out" });
  }, { scope: root, dependencies: [cat], revertOnUpdate: true });
  return (
    <section ref={root} className="bg-white py-28">
      <FaqJsonLd />
      <div className="mx-auto max-w-[1320px] px-6">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <FaqIntro />
          <div data-in className="flex rounded-full bg-paper p-1 ring-1 ring-navy/10">
            {CATS.map((c) => <button key={c} onClick={() => setCat(c)} className={`rounded-full px-5 py-2.5 text-[14px] transition ${c === cat ? "bg-navy text-white" : "text-navy/60 hover:text-navy"}`}>{c} <span className="opacity-50">{FAQS.filter((f) => f.cat === c).length}</span></button>)}
          </div>
        </div>
        <div className="mt-14 grid gap-x-14 gap-y-12 md:grid-cols-2">
          {FAQS.filter((f) => f.cat === cat).map((f) => (
            <div data-qa key={f.q} className="border-t-2 border-navy pt-5">
              <h3 className="font-display text-[24px] leading-snug text-navy">{f.q}</h3>
              <div className="mt-3"><Answer f={f} /></div>
            </div>
          ))}
        </div>
        <div className="max-w-[460px]"><AskCard /></div>
      </div>
    </section>
  );
}
