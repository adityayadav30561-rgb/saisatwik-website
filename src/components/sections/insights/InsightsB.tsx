"use client";
import { useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";
import { POSTS, fmtDate } from "@/content/more";
import Cover from "./Cover";
import { InsightsIntro } from "./shared";

/** Variant B: "Cover rail": tall cards on a rail that drifts sideways as you scroll down the page. */
export default function InsightsB() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.from(q("[data-in]"), { y: 40, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 70%" } });
    gsap.fromTo(q("[data-rail]"), { x: 0 }, { x: () => -(q("[data-rail]")[0].scrollWidth - window.innerWidth + 48) * 0.6, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.8, invalidateOnRefresh: true } });
    gsap.from(q("[data-card]"), { y: 80, opacity: 0, duration: 1.1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 60%" } });
  }, { scope: root });
  return (
    <section ref={root} className="overflow-hidden bg-paper py-28">
      <div className="mx-auto max-w-[1320px] px-6"><InsightsIntro /></div>
      <div data-rail className="mt-14 flex w-max gap-5 pl-[max(24px,calc((100vw-1320px)/2+24px))] pr-6">
        {POSTS.map((p) => (
          <div data-card key={p.slug}>
            <Link href={`/blog/${p.slug}/`} className="group flex h-[520px] w-[380px] flex-col overflow-hidden rounded-[8px] bg-white ring-1 ring-navy/10 transition hover:-translate-y-1.5">
              <Cover motif={p.motif} className="h-[250px] shrink-0" />
              <div className="flex flex-1 flex-col p-6">
                <div className="flex gap-3 font-mono text-[12px] uppercase tracking-[0.08em] text-mute"><span className="text-brand">{p.cat}</span><span>{p.mins} min</span></div>
                <h3 className="mt-3 font-display text-[24px] leading-[1.18] text-navy">{p.title}</h3>
                <p className="mt-2 line-clamp-2 text-[14.5px] leading-relaxed text-mute">{p.excerpt}</p>
                <div className="mt-auto flex justify-between text-[13px] text-mute"><span>{fmtDate(p.date)}</span><span className="text-brand transition group-hover:translate-x-1">Read →</span></div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
