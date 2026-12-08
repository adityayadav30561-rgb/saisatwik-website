"use client";
import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { FAQS } from "@/content/more";
import { Answer, FaqIntro, FaqJsonLd } from "./shared";

const SUGGEST = ["S/4HANA", "ZATCA", "PeopleSoft", "support", "MAVRO", "hire"];

function Mark({ text, term }: { text: string; term: string }) {
  if (!term) return <>{text}</>;
  const i = text.toLowerCase().indexOf(term.toLowerCase());
  if (i < 0) return <>{text}</>;
  return <>{text.slice(0, i)}<mark className="bg-[#fde68a] text-inherit">{text.slice(i, i + term.length)}</mark>{text.slice(i + term.length)}</>;
}

/** Variant C: "Ask anything": a search box filters questions live and highlights matches; suggestions underneath. */
export default function FaqC() {
  const root = useRef<HTMLElement>(null);
  const [term, setTerm] = useState("");
  const [open, setOpen] = useState<string | null>(FAQS[0].q);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 70%" } })
      .from(q("[data-in]"), { y: 40, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out" })
      .from(q("[data-q]"), { y: 20, opacity: 0, duration: 0.6, stagger: 0.04, ease: "expo.out" }, 0.3);
  }, { scope: root });
  const t = term.trim();
  const list = FAQS.filter((f) => !t || (f.q + " " + f.a).toLowerCase().includes(t.toLowerCase()));
  return (
    <section ref={root} className="bg-paper py-28">
      <FaqJsonLd />
      <div className="mx-auto max-w-[920px] px-6">
        <FaqIntro center />
        <div data-in className="mt-10">
          <label className="flex h-16 items-center gap-4 rounded-[8px] bg-white px-6 ring-1 ring-navy/15 focus-within:ring-2 focus-within:ring-brand">
            <svg viewBox="0 0 24 24" className="size-5 text-navy/50" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            <input value={term} onChange={(e) => setTerm(e.target.value)} placeholder="Search questions, e.g. ZATCA or migration" className="flex-1 bg-transparent text-[18px] text-navy outline-none placeholder:text-navy/35" />
            <span className="font-mono text-[12px] text-navy/40">{list.length}/{FAQS.length}</span>
          </label>
          <div className="mt-4 flex flex-wrap justify-center gap-2">{SUGGEST.map((s) => <button key={s} onClick={() => setTerm(s)} className="rounded-full px-3.5 py-1.5 text-[13.5px] text-navy/70 ring-1 ring-navy/15 transition hover:bg-navy hover:text-white">{s}</button>)}</div>
        </div>
        <div className="mt-10 space-y-3">
          {list.map((f) => {
            const on = open === f.q || !!t;
            return (
              <div data-q key={f.q} className="rounded-[8px] bg-white ring-1 ring-navy/10">
                <button onClick={() => setOpen(open === f.q ? null : f.q)} className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left">
                  <span className="text-[18px] font-medium text-navy"><Mark text={f.q} term={t} /></span>
                  <span className={`text-[20px] text-brand transition ${on ? "rotate-45" : ""}`}>+</span>
                </button>
                <div className={`grid transition-[grid-template-rows] duration-500 ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}><div className="overflow-hidden"><div className="px-6 pb-6"><Answer f={f} /></div></div></div>
              </div>
            );
          })}
          {!list.length && <p className="py-10 text-center text-mute">No match. Email us and a consultant will answer.</p>}
        </div>
      </div>
    </section>
  );
}
