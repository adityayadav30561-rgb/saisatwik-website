"use client";
import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP, animateScreen } from "@/lib/gsap";
import ScaledScreen from "@/components/ui/ScaledScreen";
import { BrowserFrame } from "@/components/ui/Frames";
import { CATALOG } from "@/components/sap/catalog";
import type { SapPage } from "@/content/sap-pages";
import Intro from "../Intro";

const NOTE = "Screens show illustrative sample data for a fictional customer.";

/** B · "Tabbed viewer": one large screen; tabs with a filling progress bar advance on their own (pause on hover), caption below. */
export function ScreenTourB({ page }: { page: SapPage }) {
  const root = useRef<HTMLElement>(null);
  const items = page.screens.items;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.3 });
    io.observe(root.current!);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!seen || paused) return;
    const t = setTimeout(() => setI((x) => (x + 1) % items.length), 7000);
    return () => clearTimeout(t);
  }, [i, seen, paused, items.length]);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.from(q("[data-intro] > *"), { y: 36, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 75%" } });
  }, { scope: root });
  useGSAP(() => {
    const el = root.current!.querySelector(`[data-shot="${i}"]`);
    if (!el) return;
    gsap.fromTo(el, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "expo.out" });
    animateScreen(el, gsap.timeline(), 0.1);
  }, { scope: root, dependencies: [i] });
  const m = items[i];
  const S = CATALOG[m.key];
  return (
    <section ref={root} id="screens" className="bg-paper py-20 sm:py-28" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="mx-auto max-w-[1320px] px-5 sm:px-6">
        <Intro eyebrow="Shown working" h2={page.screens.h2} intro={page.screens.intro} />
        <div role="tablist" className="mt-12 grid gap-2 sm:grid-cols-2 lg:grid-flow-col lg:auto-cols-fr lg:grid-cols-none">
          {items.map((x, k) => (
            <button key={x.key + k} role="tab" aria-selected={k === i} onClick={() => setI(k)} className={`relative overflow-hidden rounded-[12px] px-4 py-3 text-left ring-1 transition ${k === i ? "bg-white ring-navy/15" : "ring-transparent hover:bg-white/60"}`}>
              <div className={`text-[12.5px] font-semibold ${k === i ? "text-brand" : "text-navy/40"}`}>{String(k + 1).padStart(2, "0")} · {x.tag}</div>
              <div className={`mt-0.5 text-[15px] font-semibold leading-snug ${k === i ? "text-navy" : "text-navy/55"}`}>{x.title}</div>
              {k === i && <span key={`${i}-${paused}-${seen}`} className="absolute bottom-0 left-0 h-[2px] bg-brand" style={{ width: "100%", transformOrigin: "left", animation: seen && !paused ? "tabfill 7s linear forwards" : "none", transform: seen && !paused ? undefined : "scaleX(0)" }} />}
            </button>
          ))}
        </div>
        <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_300px] lg:items-start">
          <div data-shot={i} key={i}><BrowserFrame url={m.url}><ScaledScreen width={1440} height={900}><S /></ScaledScreen></BrowserFrame></div>
          <div>
            <p className="text-[16px] leading-relaxed text-mute">{m.body}</p>
            <ul className="mt-5 space-y-2.5 border-t border-navy/10 pt-5 text-[14.5px] text-navy">
              {m.points.map((p) => <li key={p} className="flex gap-2.5"><span className="mt-[8px] size-1.5 shrink-0 rounded-full bg-brand" />{p}</li>)}
            </ul>
            <p className="mt-6 text-[12px] text-mute">{NOTE}</p>
          </div>
        </div>
      </div>
      <style>{`@keyframes tabfill{from{transform:scaleX(0)}to{transform:scaleX(1)}}`}</style>
    </section>
  );
}

/** C · "Alternating rows": no pinning; each screen gets its own row, text and screen swapping sides, the screen unmasking as it enters. */
export function ScreenTourC({ page }: { page: SapPage }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.from(q("[data-intro] > *"), { y: 36, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 75%" } });
    q("[data-row]").forEach((row: Element) => {
      const shot = row.querySelector("[data-shot]")!;
      const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: "top 75%" } });
      tl.fromTo(shot, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "expo.inOut" })
        .from(row.querySelectorAll("[data-txt] > *"), { y: 30, opacity: 0, duration: 1, stagger: 0.07, ease: "expo.out" }, 0.2);
      animateScreen(shot, tl, 0.8);
    });
  }, { scope: root });
  return (
    <section ref={root} id="screens" className="bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-6">
        <Intro eyebrow="Shown working" h2={page.screens.h2} intro={page.screens.intro} />
        <div className="mt-16 space-y-20 sm:space-y-28">
          {page.screens.items.map((m, i) => {
            const S = CATALOG[m.key];
            return (
              <div data-row key={m.key + i} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                <div data-txt className={`lg:col-span-4 ${i % 2 ? "lg:order-last" : ""}`}>
                  <div className="text-[13px] font-semibold text-brand">{String(i + 1).padStart(2, "0")} · {m.tag}</div>
                  <h3 className="mt-2 font-display text-[28px] leading-tight text-navy sm:text-[34px]">{m.title}</h3>
                  <p className="mt-4 text-[16px] leading-relaxed text-mute">{m.body}</p>
                  <ul className="mt-5 space-y-2 text-[14.5px] text-navy">{m.points.map((p) => <li key={p} className="flex gap-2.5"><span className="mt-[8px] size-1.5 shrink-0 rounded-full bg-brand" />{p}</li>)}</ul>
                </div>
                <div data-shot className="lg:col-span-8"><BrowserFrame url={m.url}><ScaledScreen width={1440} height={900}><S /></ScaledScreen></BrowserFrame></div>
              </div>
            );
          })}
        </div>
        <p className="mt-10 text-right text-[12px] text-mute">{NOTE}</p>
      </div>
    </section>
  );
}
