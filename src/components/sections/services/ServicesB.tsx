"use client";
import { useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";
import { SERVICES } from "@/content/home";
import Glyph from "@/components/ui/Glyph";
import { ServicesIntro } from "./shared";

/** Variant B: "Spotlight cards": dark 3×2 grid; a light follows the cursor across cards; cards rise in a wave. */
export default function ServicesB() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.from(q("[data-in-head] > *"), { y: 40, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 75%" } });
    gsap.from(q("[data-card]"), { y: 80, opacity: 0, duration: 1.1, stagger: { each: 0.08, grid: [2, 3], from: "start" }, ease: "expo.out", scrollTrigger: { trigger: q("[data-grid]")[0], start: "top 85%" } });
    const grid = q("[data-grid]")[0] as HTMLElement;
    const move = (e: PointerEvent) => {
      (q("[data-card]") as HTMLElement[]).forEach((c) => {
        const r = c.getBoundingClientRect();
        c.style.setProperty("--x", `${e.clientX - r.left}px`); c.style.setProperty("--y", `${e.clientY - r.top}px`);
      });
    };
    grid.addEventListener("pointermove", move);
    return () => grid.removeEventListener("pointermove", move);
  }, { scope: root });
  return (
    <section ref={root} className="relative bg-ink py-28 text-white">
      <div className="mx-auto max-w-[1320px] px-6">
        <ServicesIntro dark />
        <div data-grid className="group/grid mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <div data-card key={s.key} className="relative overflow-hidden rounded-3xl p-[1px] ring-1 ring-white/10 [background:radial-gradient(400px_circle_at_var(--x)_var(--y),rgba(96,165,250,0.55),transparent_45%)]">
              <div className="relative h-full rounded-[23px] bg-ink-2 p-7 [background:radial-gradient(600px_circle_at_var(--x)_var(--y),rgba(37,99,235,0.12),transparent_40%),#0a1530]">
                <div className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-brand to-[#1e3a8a] shadow-[0_10px_30px_-8px_rgba(37,99,235,0.8)]"><Glyph n={s.icon} className="size-6" /></div>
                <h3 className="mt-6 text-[22px] font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/55">{s.blurb}</p>
                <ul className="mt-5 space-y-2 border-t border-white/10 pt-5">
                  {s.items.slice(0, 4).map((it) => (
                    <li key={it.href}><Link href={it.href} className="flex items-center justify-between text-[14px] text-white/75 transition hover:text-white"><span>{it.label}</span><span className="text-white/30">→</span></Link></li>
                  ))}
                  {s.items.length > 4 && <li><Link href={s.href} className="text-[13.5px] text-glow">+{s.items.length - 4} more</Link></li>}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
