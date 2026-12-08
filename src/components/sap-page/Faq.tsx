"use client";
import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { AskCard } from "@/components/sections/faq/shared";
import type { SapPage } from "@/content/sap-pages";

/** The homepage FAQ (sticky heading, ruled accordion) with this page's questions. */
export default function Faq({ page, title }: { page: Pick<SapPage, "name" | "faqs">; title?: React.ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(0);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 70%" } })
      .from(q("[data-in]"), { y: 40, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out" })
      .from(q("[data-q]"), { y: 24, opacity: 0, duration: 0.7, stagger: 0.05, ease: "expo.out" }, 0.15);
  }, { scope: root });
  return (
    <section ref={root} className="bg-white py-20 sm:py-28">
      <div className="mx-auto grid max-w-[1320px] gap-14 px-5 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div data-in className="max-w-[460px]">
            <div className="text-[13px] font-medium uppercase tracking-[0.18em] text-brand">Questions</div>
            <h2 className="mt-4 text-balance text-[38px] leading-[1.05] text-navy sm:text-[52px]">{title ?? <>{page.name}: <span className="accent">straight answers.</span></>}</h2>
          </div>
          <AskCard />
        </div>
        <div className="border-t border-navy/15">
          {page.faqs.map((f, i) => {
            const on = open === i;
            return (
              <div data-q key={f.q} className="border-b border-navy/15">
                <button onClick={() => setOpen(on ? -1 : i)} aria-expanded={on} className="flex w-full items-center gap-4 py-6 text-left sm:gap-6">
                  <span className="font-mono text-[12px] text-navy/40">{String(i + 1).padStart(2, "0")}</span>
                  <span className={`flex-1 font-display text-[20px] leading-snug transition sm:text-[23px] ${on ? "text-navy" : "text-navy/80 hover:text-navy"}`}>{f.q}</span>
                  <span className={`grid size-9 shrink-0 place-items-center rounded-full ring-1 transition duration-500 ${on ? "rotate-45 bg-navy text-white ring-navy" : "text-navy ring-navy/20"}`}>+</span>
                </button>
                <div className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div className="overflow-hidden"><p className="pb-7 pr-4 text-[16px] leading-relaxed text-mute sm:pl-[54px] sm:pr-14">{f.a}</p></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
