import Link from "next/link";
import { STATS } from "@/content/site";

export function Ctas({ dark = true }: { dark?: boolean }) {
  return (
    <div data-hero-cta className="flex flex-wrap items-center gap-3">
      <Link href="/contact/" className="group inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 text-[15px] font-medium text-white shadow-[0_12px_40px_-10px_rgba(37,99,235,0.9)] transition hover:bg-[#1d4fd8]">
        Book a consultation <span className="transition-transform group-hover:translate-x-1">→</span>
      </Link>
      <Link href="#sap" className={`inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-medium transition ${dark ? "text-white ring-1 ring-white/20 hover:bg-white/10" : "text-navy ring-1 ring-navy/15 hover:bg-navy/5"}`}>
        <span className="grid size-5 place-items-center rounded-full bg-brand/90 text-[9px] text-white">▶</span> See SAP in action
      </Link>
    </div>
  );
}

export function Stats({ dark = true, className = "", compact = false }: { dark?: boolean; className?: string; compact?: boolean }) {
  return (
    <dl className={`grid grid-cols-2 gap-y-5 sm:grid-cols-4 ${compact ? "gap-x-4" : "gap-x-8"} ${className}`}>
      {STATS.map((s) => (
        <div data-stat key={s.label} className={`border-l ${compact ? "pl-3" : "pl-4"} ${dark ? "border-white/15" : "border-navy/15"}`}>
          <dt className="sr-only">{s.label}</dt>
          <dd className={`tabular ${compact ? "text-[26px]" : "text-[30px]"} font-semibold tracking-tight ${dark ? "text-white" : "text-navy"}`}>
            <span data-stat-count={s.value} data-dec={s.dec ?? 0}>{s.value}</span>{s.suffix}
          </dd>
          <dd className={`${compact ? "text-[12px] leading-snug" : "text-[13px]"} ${dark ? "text-white/55" : "text-mute"}`}>{s.label}</dd>
        </div>
      ))}
    </dl>
  );
}

export function countStats(root: Element, tl: gsap.core.Timeline, at: gsap.Position) {
  root.querySelectorAll<HTMLElement>("[data-stat-count]").forEach((el) => {
    const end = parseFloat(el.dataset.statCount!); const dec = parseInt(el.dataset.dec || "0");
    const o = { v: 0 };
    tl.to(o, { v: end, duration: 1.6, ease: "power3.out", onUpdate: () => { el.textContent = o.v.toFixed(dec); } }, at);
  });
}
