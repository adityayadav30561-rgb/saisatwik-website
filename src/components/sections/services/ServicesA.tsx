"use client";
import { useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";
import { SERVICES } from "@/content/home";
import Glyph from "@/components/ui/Glyph";
import { ServicesIntro } from "./shared";

/** Variant A: "Index list": big numbered rows; hovering a row opens its sub-services and slides an accent bar across. */
export default function ServicesA() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.from(q("[data-in-head] > *"), { y: 40, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 75%" } });
    (q("[data-row]") as HTMLElement[]).forEach((r) => {
      gsap.from(r, { y: 50, opacity: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: r, start: "top 92%" } });
      gsap.from(r.querySelector("[data-rule]"), { scaleX: 0, transformOrigin: "left", duration: 1.4, ease: "expo.inOut", scrollTrigger: { trigger: r, start: "top 92%" } });
    });
  }, { scope: root });
  return (
    <section ref={root} className="bg-white py-28">
      <div className="mx-auto max-w-[1320px] px-6">
        <ServicesIntro />
        <div className="mt-16">
          {SERVICES.map((s, i) => (
            <div data-row key={s.key} className="group relative">
              <div data-rule className="h-px bg-navy/15" />
              <div className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-brand transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100" />
              <div className="grid items-center gap-6 py-8 lg:grid-cols-[80px_1.1fr_1.4fr_60px]">
                <span className="font-mono text-[14px] text-navy/35">0{i + 1}</span>
                <Link href={s.href} className="text-[30px] font-semibold tracking-[-0.025em] text-navy transition-colors group-hover:text-brand sm:text-[38px]">{s.title}</Link>
                <div>
                  <p className="text-[15.5px] leading-relaxed text-mute">{s.blurb}</p>
                  <div className="grid grid-rows-[0fr] transition-all duration-500 group-hover:grid-rows-[1fr] max-lg:grid-rows-[1fr]">
                    <div className="overflow-hidden">
                      <div className="flex flex-wrap gap-2 pt-4">
                        {s.items.map((it) => <Link key={it.href} href={it.href} className="rounded-full bg-paper px-3 py-1.5 text-[13px] text-navy ring-1 ring-navy/10 transition hover:bg-brand hover:text-white">{it.label}</Link>)}
                      </div>
                    </div>
                  </div>
                </div>
                <Link href={s.href} aria-label={s.title} className="hidden size-12 place-items-center justify-self-end rounded-full ring-1 ring-navy/15 transition group-hover:bg-brand group-hover:text-white group-hover:ring-brand lg:grid"><Glyph n="arrow" /></Link>
              </div>
            </div>
          ))}
          <div className="h-px bg-navy/15" />
        </div>
      </div>
    </section>
  );
}
