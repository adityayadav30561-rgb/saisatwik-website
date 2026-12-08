"use client";
import { useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";
import { CONTACT } from "@/content/more";
import Footer from "@/components/Footer";

const WAYS = [
  { n: "01", t: "Free S/4HANA readiness check", d: "Two to three weeks on your ECC system. You keep the report, the roadmap and the business case.", cta: "Start the check", href: "/contact/?topic=readiness-check" },
  { n: "02", t: "Talk to a consultant", d: "A 30-minute call about an SAP, app or cloud project. Bring the problem; we bring someone who has solved it.", cta: "Book a call", href: "/contact/?topic=consultation" },
  { n: "03", t: "Hire SAP consultants", d: "Contract, permanent or bulk hiring for SAP and software roles, in the GCC or India.", cta: "Hire talent", href: "/services/staff-augmentation/" },
];

/** Variant B: "Three ways to start": three plainly different first steps, then the footer. */
export default function CtaB() {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 70%" } })
      .from(q("[data-in]"), { y: 40, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out" })
      .from(q("[data-way]"), { y: 60, opacity: 0, duration: 1.1, stagger: 0.1, ease: "expo.out" }, 0.2);
  }, { scope: root });
  return (
    <div ref={root}>
      <section className="bg-paper py-28">
        <div className="mx-auto max-w-[1320px] px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 data-in className="max-w-[760px] text-[44px] leading-[1.04] text-navy sm:text-[60px]">Three ways to start. <span className="accent">All of them free.</span></h2>
            <p data-in className="text-[15px] text-mute">Or write to <a href={`mailto:${CONTACT.email}`} className="text-brand">{CONTACT.email}</a></p>
          </div>
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {WAYS.map((w, i) => (
              <div data-way key={w.n}>
                <Link href={w.href} className={`group flex h-full min-h-[340px] flex-col rounded-[8px] p-8 transition duration-500 hover:-translate-y-1 ${i === 0 ? "bg-navy text-white" : "bg-white text-navy ring-1 ring-navy/10"}`}>
                  <span className={`font-mono text-[13px] ${i === 0 ? "text-glow" : "text-brand"}`}>{w.n}</span>
                  <h3 className="mt-6 font-display text-[30px] leading-[1.1]">{w.t}</h3>
                  <p className={`mt-3 text-[15.5px] leading-relaxed ${i === 0 ? "text-white/65" : "text-mute"}`}>{w.d}</p>
                  <span className={`mt-auto inline-flex items-center gap-2 pt-8 text-[15px] font-medium ${i === 0 ? "text-white" : "text-brand"}`}>{w.cta}<span className="transition group-hover:translate-x-1">→</span></span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
