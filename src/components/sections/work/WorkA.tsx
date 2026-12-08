"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";
import { APP_CASES, MAVRO } from "@/content/home";
import { Phone, BrowserFrame } from "@/components/ui/Frames";
import { WorkIntro, Credit } from "./shared";

const TABS = APP_CASES.map((c) => ({ key: c.key, label: c.name }));

/** Variant A: "Project switcher": tabs swap a 3D stage between apps (fanned phones) and software (browser); auto-advances. */
export default function WorkA() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.from(q("[data-in-head] > *, [data-tabs]"), { y: 40, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 75%" } });
  }, { scope: root });
  const first = useRef(true);
  // Animate the new stage in whenever the active project changes (skip the first render).
  useGSAP(() => {
    if (first.current) { first.current = false; return; }
    gsap.fromTo(gsap.utils.selector(root)("[data-stage] [data-item]"), { y: 100, opacity: 0, rotateY: -25 }, { y: 0, opacity: 1, rotateY: 0, duration: 1, stagger: 0.08, ease: "expo.out" });
  }, { scope: root, dependencies: [active] });
  function show(i: number) {
    const out = gsap.utils.selector(root.current)("[data-stage] [data-item]");
    gsap.to(out, { y: 60, opacity: 0, rotateY: 25, duration: 0.45, stagger: 0.04, ease: "power3.in", onComplete: () => setActive(i) });
  }

  const t = TABS[active];
  const c = APP_CASES.find((x) => x.key === t.key);
  return (
    <section ref={root} className="relative overflow-hidden bg-ink py-28 text-white">
      <div className="mx-auto max-w-[1320px] px-6">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <WorkIntro dark />
          <div data-tabs className="flex gap-1 rounded-full bg-white/[0.06] p-1 ring-1 ring-white/10">
            {TABS.map((tb, i) => (
              <button key={tb.key} onClick={() => i !== active && show(i)} className={`rounded-full px-4 py-2 text-[14px] transition ${i === active ? "bg-white text-ink" : "text-white/65 hover:text-white"}`}>{tb.label}</button>
            ))}
          </div>
        </div>
        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[360px_1fr]">
          <div key={t.key}>
            <div className="text-[13px] font-semibold uppercase tracking-[0.14em] text-glow">{c ? c.kind : "Our own product"}</div>
            <h3 className="mt-2 text-[34px] font-semibold tracking-tight">{c ? c.name : "MAVRO ERP"}</h3>
            <p className="mt-3 text-[16px] leading-relaxed text-white/65">{c ? c.summary : MAVRO.body}</p>
            <ul className="mt-6 space-y-2">{(c ? c.features : MAVRO.points).map((f) => <li key={f} className="flex items-center gap-3 text-[15px] text-white/80"><span className="size-1.5 rounded-full bg-mint" />{f}</li>)}</ul>
            <div className="mt-6 text-[13px] text-white/45">{c ? c.stack : "Web + mobile · one database"}</div>
            {!c && <Link href={MAVRO.url} className="mt-6 inline-flex rounded-full bg-white px-5 py-2.5 text-[14px] font-medium text-ink">Visit mavro.tech ↗</Link>}
          </div>
          <div data-stage className="relative flex h-[600px] items-center justify-center overflow-hidden rounded-[32px] [perspective:1600px]" style={{ background: c ? `radial-gradient(ellipse at 50% 40%, ${c.bg === "#2b1d12" ? "#5a3b22" : "#1e2f6b"}, ${c.bg})` : "radial-gradient(ellipse at 50% 30%, #1e3a8a, #0a1530)" }}>
            {c ? (
              <div className="flex items-center gap-6">
                {c.screens.slice(0, 3).map((s, i) => (
                  <div data-item key={s.src} className={`w-[200px] ${i === 1 ? "-translate-y-6 scale-110" : "opacity-90"}`}><Phone src={s.src} alt={`${c.name}: ${s.label}`} /></div>
                ))}
              </div>
            ) : (
              <div data-item className="w-[86%]"><BrowserFrame url="mavro.ai/leadership"><Image src="/screens/mavro-leadership.webp" alt="MAVRO leadership dashboard" width={1800} height={1260} className="w-full" /></BrowserFrame></div>
            )}
          </div>
        </div>
        <div className="mt-6"><Credit dark /></div>
      </div>
    </section>
  );
}
