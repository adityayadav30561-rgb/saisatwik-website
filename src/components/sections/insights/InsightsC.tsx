"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";
import { POSTS, fmtDate } from "@/content/more";
import { InsightsIntro } from "./shared";

const TABS = ["All", "SAP", "App Development"] as const;

/** Variant C: "Broadsheet": no images; three ruled newspaper columns with big serif headlines and a filter. */
export default function InsightsC() {
  const root = useRef<HTMLElement>(null);
  const [tab, setTab] = useState<(typeof TABS)[number]>("All");
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.from(q("[data-in]"), { y: 40, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 70%" } });
  }, { scope: root });
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.from(q("[data-post]"), { y: 30, opacity: 0, duration: 0.8, stagger: 0.06, ease: "expo.out" });
  }, { scope: root, dependencies: [tab], revertOnUpdate: true });
  const list = POSTS.filter((p) => tab === "All" || p.cat === tab);
  return (
    <section ref={root} className="bg-[#f4f1ea] py-28">
      <div className="mx-auto max-w-[1320px] px-6">
        <InsightsIntro />
        <div data-in className="mt-12 flex gap-6 border-b border-navy/20 text-[15px]">
          {TABS.map((t) => <button key={t} onClick={() => setTab(t)} className={`-mb-px border-b-2 pb-3 transition ${t === tab ? "border-navy text-navy" : "border-transparent text-navy/45 hover:text-navy"}`}>{t}</button>)}
        </div>
        <div className="grid md:grid-cols-3">
          {list.map((p, i) => (
            <div data-post key={p.slug} className={`border-b border-navy/15 py-8 md:px-8 ${i % 3 === 0 ? "md:pl-0" : "md:border-l md:border-navy/15"} ${i % 3 === 2 ? "md:pr-0" : ""}`}><Link href={`/blog/${p.slug}/`} className="group block">
              <div className="font-mono text-[12px] uppercase tracking-[0.08em] text-navy/55">{p.cat} · {fmtDate(p.date)}</div>
              <h3 className={`mt-3 font-display leading-[1.12] text-navy group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4 ${i === 0 ? "text-[32px]" : "text-[25px]"}`}>{p.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-navy/65">{p.excerpt}</p>
              <div className="mt-4 text-[13px] text-navy/55">{p.mins} min read</div>
            </Link></div>
          ))}
        </div>
      </div>
    </section>
  );
}
