"use client";
import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { GOVERNANCE, PHASES } from "@/content/reach";
import { ProcessIntro } from "./shared";

/** Typical 12-month S/4HANA programme, in weeks. */
const SPAN = [[0, 3], [3, 6], [6, 14], [14, 34], [34, 38], [38, 52]];
const WEEKS = 52;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Variant C: "Live project plan": a real-looking programme Gantt; phases auto-advance and the detail panel follows. */
export default function ProcessC() {
  const root = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 70%" } })
      .from(q("[data-in]"), { y: 40, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out" })
      .from(q("[data-plan]"), { y: 60, opacity: 0, duration: 1.2, ease: "expo.out" }, 0.2)
      .from(q("[data-gbar]"), { scaleX: 0, transformOrigin: "left", duration: 0.9, stagger: 0.12, ease: "expo.out" }, 0.6)
      .from(q("[data-ms]"), { scale: 0, rotate: 0, duration: 0.5, stagger: 0.12, ease: "back.out(2)" }, 1.0);
  }, { scope: root });
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.from(q("[data-detail] > *"), { y: 16, opacity: 0, duration: 0.6, stagger: 0.05, ease: "expo.out" });
    gsap.fromTo(q("[data-tick]"), { scaleX: 0 }, { scaleX: 1, duration: 4.5, ease: "none", onComplete: () => setI((i + 1) % PHASES.length) });
  }, { scope: root, dependencies: [i], revertOnUpdate: true });

  const p = PHASES[i];
  return (
    <section ref={root} className="relative overflow-hidden bg-navy py-20 text-white sm:py-28">
      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-6">
        <ProcessIntro dark />
        <div className="mt-10 grid gap-5 sm:mt-14 lg:grid-cols-[1.55fr_1fr]">
          <div data-plan className="flex flex-col overflow-hidden rounded-[22px] bg-white text-fiori-text shadow-[0_40px_120px_-40px_rgba(0,0,0,.6)]">
            <div className="flex items-center justify-between gap-3 border-b border-fiori-line px-4 py-3.5 text-[13px] sm:px-6">
              <div><span className="font-semibold">S/4HANA programme plan</span><span className="ml-3 text-fiori-sub max-sm:block max-sm:ml-0 max-sm:text-[12px]">Baseline v3 · 52 weeks</span></div>
              <span className="rounded bg-[#e8f2ff] px-2 py-0.5 text-[11.5px] font-medium text-fiori-brand">On track</span>
            </div>
            <div className="grid grid-cols-[92px_1fr] border-b sm:grid-cols-[150px_1fr] border-fiori-line text-[11px] text-fiori-sub">
              <div className="px-3 py-2 sm:px-5">Phase</div>
              <div className="grid grid-cols-12">{MONTHS.map((m) => <div key={m} className="border-l border-fiori-line py-2 text-center sm:pl-1.5 sm:text-left"><span className="sm:hidden">{m[0]}</span><span className="max-sm:hidden">{m}</span></div>)}</div>
            </div>
            {PHASES.map((ph, k) => {
              const [a, b] = SPAN[k];
              const on = k === i;
              return (
                <button key={ph.k} onClick={() => setI(k)} className={`grid w-full flex-1 grid-cols-[92px_1fr] items-stretch text-left text-[12.5px] sm:grid-cols-[150px_1fr] sm:text-[13px] transition ${on ? "bg-[#f0f6ff]" : "hover:bg-[#fafbfc]"}`}>
                  <div className="flex items-center gap-2 px-3 py-3.5 sm:px-5 sm:py-4"><span className={`size-1.5 rounded-full ${on ? "bg-fiori-brand" : "bg-fiori-line"}`} /><span className={on ? "font-semibold" : ""}>{ph.t}</span></div>
                  <div className="relative h-full border-l border-fiori-line">
                    <div className="absolute inset-0 grid grid-cols-12">{MONTHS.map((m) => <div key={m} className="border-l border-[#f3f4f6] first:border-0" />)}</div>
                    <div data-gbar className={`absolute top-1/2 h-4 -translate-y-1/2 rounded ${on ? "bg-fiori-brand" : "bg-[#9cc5f7]"}`} style={{ left: `${(a / WEEKS) * 100}%`, width: `${((b - a) / WEEKS) * 100}%` }}>
                      {on && <div data-tick className="h-full origin-left rounded bg-white/35" />}
                    </div>
                    {k < 5 && <span data-ms className="absolute top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-[#1d2d3e]" style={{ left: `${(b / WEEKS) * 100}%` }} />}
                  </div>
                </button>
              );
            })}
            <div className="flex flex-wrap gap-x-5 gap-y-1 border-t border-fiori-line px-4 py-3 text-[11.5px] text-fiori-sub sm:px-5"><span>◆ Quality gate</span><span>Go-live wk 38</span><span>Hypercare to wk 46</span></div>
          </div>
          <div className="flex flex-col rounded-[22px] bg-white/[0.06] p-6 ring-1 sm:p-8 ring-white/10 backdrop-blur">
            <div data-detail key={p.k} className="flex-1">
              <div className="font-mono text-[12.5px] text-glow">Phase {i + 1} of 6 · {p.w}</div>
              <h3 className="mt-2 text-[28px] font-semibold sm:text-[34px] tracking-tight">{p.t}</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-white/65">{p.d}</p>
              <div className="mt-6 text-[12px] uppercase tracking-[0.14em] text-white/40">You sign off</div>
              <ul className="mt-3 space-y-2">{p.out.map((o) => <li key={o} className="flex items-center gap-3 text-[15px]"><span className="grid size-5 place-items-center rounded-full bg-mint/20 text-[11px] text-mint">✓</span>{o}</li>)}</ul>
            </div>
            <div className="mt-8 border-t border-white/10 pt-5">
              <div className="text-[12px] uppercase tracking-[0.14em] text-white/40">Governance in every phase</div>
              <div className="mt-3 flex flex-wrap gap-1.5">{GOVERNANCE.map((g) => <span key={g} className="rounded-full bg-white/[0.07] px-2.5 py-1 text-[12px] text-white/70">{g}</span>)}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
