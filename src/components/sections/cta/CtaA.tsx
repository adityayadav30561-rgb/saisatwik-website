"use client";
import { useRef } from "react";
import Link from "next/link";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { CONTACT } from "@/content/more";
import Footer from "@/components/Footer";

/** Variant A: "Statement": a large serif promise revealed line by line, two actions and direct contact, then the footer. */
export type Cta = { head?: [string, string]; primary?: { label: string; href: string }; secondary?: { label: string; href: string } };
export const DEF: Required<Cta> = {
  head: ["Tell us where your SAP stands.", "We’ll show you the shortest way forward."],
  primary: { label: "Book a consultation →", href: "/contact/" },
  secondary: { label: "Free S/4HANA readiness check", href: "/services/sap/s4hana-migration/" },
};

export default function CtaA({ head = DEF.head, primary = DEF.primary, secondary = DEF.secondary }: Cta = {}) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const split = SplitText.create(q("[data-head]")[0], { type: "lines", mask: "lines" });
    gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 70%" } })
      .from(split.lines, { yPercent: 110, duration: 1.2, stagger: 0.1, ease: "expo.out" })
      .from(q("[data-in]"), { y: 30, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out" }, 0.5)
      .from(q("[data-rule]"), { scaleX: 0, transformOrigin: "left", duration: 1.4, ease: "expo.inOut" }, 0.4);
  }, { scope: root });
  return (
    <div ref={root}>
      <section className="bg-ink pb-20 pt-24 text-white sm:pb-24 sm:pt-32">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6">
          <h2 data-head className="max-w-[1100px] text-[42px] leading-[1.04] min-[400px]:text-[48px] sm:text-[84px]">{head[0]} <span className="accent">{head[1]}</span></h2>
          <div data-rule className="mt-14 h-px bg-white/20" />
          <div className="mt-10 grid items-start gap-10 md:grid-cols-[1fr_auto]">
            <div data-in className="flex flex-wrap gap-3">
              <Link href={primary.href} className="rounded-full bg-white px-7 py-4 text-[16px] font-medium text-ink transition hover:bg-glow hover:text-white">{primary.label}</Link>
              <Link href={secondary.href} className="rounded-full px-7 py-4 text-[16px] ring-1 ring-white/25 transition hover:bg-white/10">{secondary.label}</Link>
            </div>
            <div data-in className="grid grid-cols-[auto_1fr] gap-x-8 gap-y-1 text-[15px] sm:gap-x-12">
              <span className="text-white/45">Email</span><a href={`mailto:${CONTACT.email}`} className="hover:text-glow">{CONTACT.email}</a>
              <span className="text-white/45">Phone</span><a href={`tel:${CONTACT.tel}`} className="hover:text-glow">{CONTACT.phone}</a>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
