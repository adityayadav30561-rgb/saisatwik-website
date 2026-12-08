"use client";
import { useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP, animateScreen } from "@/lib/gsap";
import { POSTS, fmtDate } from "@/content/more";
import Cover from "./Cover";
import { InsightsIntro } from "./shared";

/** Variant A: "Editorial index": a lead story with a drawn cover, then a ruled index of the rest. */
export default function InsightsA() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 70%" } });
    tl.from(q("[data-in]"), { y: 40, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out" })
      .from(q("[data-lead]"), { y: 60, opacity: 0, duration: 1.2, ease: "expo.out" }, 0.15)
      .from(q("[data-item]"), { y: 24, opacity: 0, duration: 0.8, stagger: 0.07, ease: "expo.out" }, 0.3)
      .from(q("[data-rule]"), { scaleX: 0, transformOrigin: "left", duration: 1, stagger: 0.07, ease: "expo.inOut" }, 0.3);
    animateScreen(q("[data-lead]")[0], tl, 0.6);
  }, { scope: root });
  const [lead, ...rest] = POSTS;
  return (
    <section ref={root} className="border-t border-line bg-white py-28">
      <div className="mx-auto max-w-[1320px] px-6">
        <InsightsIntro />
        <div className="mt-14 grid gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div data-lead>
            <Link href={`/blog/${lead.slug}/`} className="group block">
              <Cover motif={lead.motif} className="aspect-[16/10] rounded-[6px]" />
              <div className="mt-6 flex flex-wrap gap-x-3 font-mono text-[12.5px] uppercase tracking-[0.08em] text-mute"><span className="text-brand">{lead.cat}</span><span>{fmtDate(lead.date)}</span><span>{lead.mins} min read</span></div>
              <h3 className="mt-3 font-display text-[34px] leading-[1.12] text-navy decoration-1 underline-offset-[6px] group-hover:underline">{lead.title}</h3>
              <p className="mt-3 max-w-[560px] text-[16px] leading-relaxed text-mute">{lead.excerpt}</p>
            </Link>
          </div>
          <ol>
            {rest.map((p, i) => (
              <li key={p.slug} className="relative">
                <span data-rule className="absolute inset-x-0 top-0 h-px bg-navy/12" />
                <div data-item><Link href={`/blog/${p.slug}/`} className="group grid grid-cols-[1fr_108px] items-center gap-6 py-6">
                  <div>
                    <div className="flex flex-wrap gap-x-3 font-mono text-[12px] uppercase tracking-[0.08em] text-mute"><span className={p.cat === "SAP" ? "text-brand" : "text-[#0f766e]"}>{p.cat}</span><span>{fmtDate(p.date)}</span><span>{p.mins} min</span></div>
                    <h3 className="mt-2 font-display text-[22px] leading-[1.2] text-navy transition group-hover:text-brand">{p.title}</h3>
                  </div>
                  <Cover motif={p.motif} className="aspect-[4/3] rounded-[4px] transition duration-500 group-hover:scale-[1.04]" />
                </Link></div>
                {i === rest.length - 1 && <span data-rule className="absolute inset-x-0 bottom-0 h-px bg-navy/12" />}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
