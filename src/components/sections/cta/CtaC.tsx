"use client";
import { useRef } from "react";
import Link from "next/link";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { CONTACT } from "@/content/more";
import Footer from "@/components/Footer";

/** Variant C: "Write to us": the email address itself is the headline; letters rise in and it underlines on hover. */
export default function CtaC() {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const split = SplitText.create(q("[data-mail]")[0], { type: "chars", mask: "chars" });
    gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 70%" } })
      .from(q("[data-in]"), { y: 30, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out" })
      .from(split.chars, { yPercent: 110, duration: 0.9, stagger: 0.018, ease: "expo.out" }, 0.2);
  }, { scope: root });
  return (
    <div ref={root}>
      <section className="bg-white py-32">
        <div className="mx-auto max-w-[1320px] px-6">
          <p data-in className="text-[18px] text-mute">Have an SAP, app or cloud project? Write to us. A consultant replies within one working day.</p>
          <a href={`mailto:${CONTACT.email}`} className="group relative mt-6 inline-block">
            <span data-mail className="block font-display text-[44px] leading-[1.05] tracking-[-0.02em] text-navy sm:text-[96px] lg:text-[120px]">{CONTACT.email}</span>
            <span className="absolute -bottom-2 left-0 h-[3px] w-full origin-left scale-x-0 bg-brand transition duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100" />
          </a>
          <div data-in className="mt-14 flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-navy/12 pt-8 text-[15px] text-navy">
            <a href={`tel:${CONTACT.tel}`} className="hover:text-brand">{CONTACT.phone}</a>
            <span className="text-mute">{CONTACT.address.join(", ")}</span>
            <Link href="/contact/" className="ml-auto rounded-full bg-navy px-6 py-3 font-medium text-white transition hover:bg-brand">Book a consultation →</Link>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
