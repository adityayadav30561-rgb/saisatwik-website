"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";
import { CONTACT } from "@/content/more";
import type { SapPage } from "@/content/sap-pages";

/** B · "Open answers": no accordion; every question and answer visible in a two-column grid, for readers who scan. */
export function FaqB({ page }: { page: Pick<SapPage, "name" | "faqs" | "topic"> }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 70%" } })
      .from(q("[data-in]"), { y: 36, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out" })
      .from(q("[data-qa]"), { y: 30, opacity: 0, duration: 0.9, stagger: 0.07, ease: "expo.out" }, 0.2);
  }, { scope: root });
  return (
    <section ref={root} className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div data-in className="max-w-[680px]">
            <div className="text-[13px] font-medium uppercase tracking-[0.18em] text-brand">Questions</div>
            <h2 className="mt-4 text-balance text-[38px] leading-[1.05] text-navy sm:text-[52px]">{page.name}: <span className="accent">straight answers.</span></h2>
          </div>
          <Link data-in href={`/contact/?topic=${page.topic}`} className="rounded-full bg-navy px-6 py-3.5 text-[15px] font-medium text-white hover:bg-brand">Ask your own question →</Link>
        </div>
        <dl className="mt-14 grid gap-x-16 gap-y-12 md:grid-cols-2">
          {page.faqs.map((f, i) => (
            <div data-qa key={f.q} className="border-t border-navy/15 pt-6">
              <dt className="flex gap-4 font-display text-[23px] leading-snug text-navy"><span className="mt-1.5 font-mono text-[12px] text-navy/40">{String(i + 1).padStart(2, "0")}</span>{f.q}</dt>
              <dd className="mt-3 pl-9 text-[16px] leading-relaxed text-mute">{f.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** C · "Centred accordion": narrow centred column of questions on paper, with direct contact lines underneath. */
export function FaqC({ page }: { page: Pick<SapPage, "faqs" | "topic"> }) {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(-1);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 70%" } })
      .from(q("[data-in]"), { y: 36, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out" })
      .from(q("[data-q]"), { y: 20, opacity: 0, duration: 0.7, stagger: 0.05, ease: "expo.out" }, 0.2);
  }, { scope: root });
  return (
    <section ref={root} className="bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-[860px] px-5 sm:px-6">
        <div data-in className="text-center">
          <div className="text-[13px] font-medium uppercase tracking-[0.18em] text-brand">Questions</div>
          <h2 className="mt-4 text-balance text-[38px] leading-[1.05] text-navy sm:text-[52px]">Before you <span className="accent">ask us.</span></h2>
        </div>
        <div className="mt-12 space-y-3">
          {page.faqs.map((f, i) => {
            const on = open === i;
            return (
              <div data-q key={f.q}><div className={`rounded-[16px] bg-white ring-1 transition ${on ? "ring-brand/40 shadow-[0_20px_40px_-28px_rgba(16,36,79,0.5)]" : "ring-navy/10"}`}>
                <button onClick={() => setOpen(on ? -1 : i)} aria-expanded={on} className="flex w-full items-center gap-4 px-6 py-5 text-left">
                  <span className="flex-1 text-[17.5px] font-semibold leading-snug text-navy">{f.q}</span>
                  <span className={`text-[22px] leading-none text-brand transition duration-500 ${on ? "rotate-45" : ""}`}>+</span>
                </button>
                <div className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div className="overflow-hidden"><p className="px-6 pb-6 text-[16px] leading-relaxed text-mute">{f.a}</p></div>
                </div>
              </div></div>
            );
          })}
        </div>
        <p data-in className="mt-10 text-center text-[15px] text-mute">
          Something else? <a href={`mailto:${CONTACT.email}`} className="font-medium text-navy underline underline-offset-4 hover:text-brand">{CONTACT.email}</a> or <a href={`tel:${CONTACT.tel}`} className="whitespace-nowrap font-medium text-navy underline underline-offset-4 hover:text-brand">{CONTACT.phone}</a>
        </p>
      </div>
    </section>
  );
}
