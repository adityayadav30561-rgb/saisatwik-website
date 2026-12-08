"use client";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { NAV } from "@/content/site";
import { MEGA } from "@/content/more";
import { Logo } from "./ui/Logo";

type Panel = "sap" | "services" | null;

function SapPanel() {
  const [sol, svc, ind, more] = MEGA.sap;
  return (
    <div className="grid grid-cols-[1.6fr_1fr_0.8fr_1fr] gap-10">
      <div>
        <div className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-mute">{sol.title}</div>
        <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-1">
          {sol.links.map((l) => <li key={l.href}><Link href={l.href} className="group block rounded-[6px] px-3 py-2 -mx-3 hover:bg-paper"><span className="block text-[14.5px] font-medium text-navy group-hover:text-brand">{l.label}</span><span className="block text-[12.5px] text-mute">{"d" in l ? l.d : ""}</span></Link></li>)}
        </ul>
      </div>
      <div>
        <div className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-mute">{svc.title}</div>
        <ul className="mt-4 space-y-2.5 text-[14.5px]">{svc.links.map((l) => <li key={l.label}><Link href={l.href} className="text-navy hover:text-brand">{l.label}</Link></li>)}</ul>
      </div>
      <div>
        <div className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-mute">{ind.title}</div>
        <ul className="mt-4 space-y-2.5 text-[14.5px]">{ind.links.map((l) => <li key={l.href}><Link href={l.href} className="text-navy hover:text-brand">{l.label}</Link></li>)}</ul>
        <ul className="mt-6 space-y-2.5 border-t border-line pt-5 text-[14px]">{more.links.map((l) => <li key={l.href}><Link href={l.href} className="text-mute hover:text-brand">{l.label} →</Link></li>)}</ul>
      </div>
      <Link href="/services/sap/s4hana-migration/" className="group flex flex-col rounded-[8px] bg-navy p-6 text-white">
        <span className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-[#fbbf24]">ECC support ends 2027</span>
        <span className="mt-3 font-display text-[24px] leading-tight">Plan your move to S/4HANA now.</span>
        <span className="mt-2 text-[13.5px] leading-relaxed text-white/60">Free readiness check: report, roadmap and business case in 2–3 weeks.</span>
        <span className="mt-auto pt-6 text-[14px] font-medium">Start the check <span className="inline-block transition group-hover:translate-x-1">→</span></span>
      </Link>
    </div>
  );
}

function ServicesPanel() {
  return (
    <div className="grid grid-cols-[3fr_1fr] gap-10">
      <div className="grid grid-cols-3 gap-x-10 gap-y-8">
        {MEGA.services.map((g) => (
          <div key={g.title}>
            <Link href={g.href} className="text-[15px] font-semibold text-navy hover:text-brand">{g.title} →</Link>
            <ul className="mt-3 space-y-2 text-[14px]">{g.links.map((l) => <li key={l.label}><Link href={l.href} className="text-mute hover:text-navy">{l.label}</Link></li>)}</ul>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-3">
        <a href="https://mavro.tech/" target="_blank" rel="noopener" className="group flex flex-1 flex-col rounded-[8px] bg-paper p-6 ring-1 ring-line">
          <span className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-brand">Our product</span>
          <span className="mt-3 font-display text-[24px] leading-tight text-navy">MAVRO, the Super ERP for Indian businesses.</span>
          <span className="mt-auto pt-6 text-[14px] font-medium text-navy">mavro.tech ↗</span>
        </a>
        <Link href="/services/" className="rounded-[8px] bg-navy px-6 py-4 text-[14.5px] font-medium text-white hover:bg-brand">All services →</Link>
      </div>
    </div>
  );
}

export default function Header({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const dark = tone === "dark";
  const [panel, setPanel] = useState<Panel>(null);
  const [mobile, setMobile] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const openP = (p: Panel) => { clearTimeout(timer.current); setPanel(p); };
  const closeSoon = () => { clearTimeout(timer.current); timer.current = setTimeout(() => setPanel(null), 140); };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setPanel(null); setMobile(false); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  const key = (label: string): Panel => (label === "SAP" ? "sap" : label === "Services" ? "services" : null);

  return (
    <header data-header className="absolute inset-x-0 top-0 z-50" onMouseLeave={closeSoon}>
      <div className="mx-auto flex h-20 max-w-[1320px] items-center justify-between px-6">
        <Link href="/" aria-label="SaiSatwik Technologies home"><Logo light={dark && !panel} className="h-12 w-auto" /></Link>
        <nav className={`hidden items-center gap-1 rounded-full px-2 py-1.5 text-[14px] transition lg:flex ${dark && !panel ? "bg-white/[0.04] text-white/75 ring-1 ring-white/10 backdrop-blur" : "bg-white text-navy/75 ring-1 ring-navy/10"}`}>
          {NAV.map((n) => {
            const p = key(n.label);
            const cls = `rounded-full px-3.5 py-1.5 transition ${dark && !panel ? "hover:bg-white/10 hover:text-white" : "hover:bg-navy/5 hover:text-navy"} ${p && panel === p ? (dark && !panel ? "" : "bg-navy/5 text-navy") : ""}`;
            return p ? (
              <button key={n.label} onMouseEnter={() => openP(p)} onFocus={() => openP(p)} onClick={() => setPanel(panel === p ? null : p)} aria-expanded={panel === p} aria-haspopup="true" className={`${cls} flex items-center gap-1`}>
                {n.label}<svg viewBox="0 0 12 12" className={`size-3 transition ${panel === p ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.6"><path d="m3 4.5 3 3 3-3" /></svg>
              </button>
            ) : (
              <Link key={n.label} href={n.href} onMouseEnter={closeSoon} {...(n.external ? { target: "_blank", rel: "noopener" } : {})} className={cls}>{n.label}{n.external && <span className="ml-0.5 opacity-60">↗</span>}</Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/contact/" className="hidden rounded-full bg-brand px-5 py-2.5 text-[14px] font-medium text-white transition hover:bg-navy sm:inline-flex">Book a consultation →</Link>
          <button onClick={() => setMobile(true)} aria-label="Open menu" className={`grid size-11 place-items-center rounded-full lg:hidden ${dark ? "text-white ring-1 ring-white/20" : "text-navy ring-1 ring-navy/15"}`}>
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 8h16M4 16h16" /></svg>
          </button>
        </div>
      </div>

      {/* Desktop mega panel; the header row above turns light while it is open. */}
      <div className={`absolute inset-x-0 top-0 -z-10 hidden bg-white pt-20 shadow-[0_30px_60px_-30px_rgba(16,36,79,0.35)] transition duration-300 lg:block ${panel ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"}`} onMouseEnter={() => clearTimeout(timer.current)}>
        <div className="mx-auto max-w-[1320px] border-t border-line px-6 py-10">
          {panel === "sap" && <SapPanel />}
          {panel === "services" && <ServicesPanel />}
        </div>
      </div>

      {/* Mobile sheet: portalled to <body> so animated ancestors (transforms) can't trap the fixed layer. */}
      {mobile && createPortal(<div data-lenis-prevent className="fixed inset-0 z-[100] overflow-y-auto bg-white lg:hidden">
        <div className="flex h-20 items-center justify-between px-6"><Logo /><button onClick={() => setMobile(false)} aria-label="Close menu" className="grid size-11 place-items-center rounded-full text-navy ring-1 ring-navy/15">✕</button></div>
        <div className="px-6 pb-16">
          {[{ t: "SAP", groups: MEGA.sap }, { t: "Services", groups: MEGA.services }].map((s) => (
            <details key={s.t} className="border-b border-line py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between font-display text-[28px] text-navy">{s.t}<span className="text-[20px] text-brand">+</span></summary>
              <div className="mt-4 space-y-6">
                {s.groups.map((g) => (
                  <div key={g.title}>
                    <div className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-mute">{g.title}</div>
                    <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-2 text-[15px]">{g.links.map((l) => <li key={l.label}><Link href={l.href} onClick={() => setMobile(false)} className="text-navy">{l.label}</Link></li>)}</ul>
                  </div>
                ))}
              </div>
            </details>
          ))}
          {NAV.filter((n) => !key(n.label)).map((n) => <Link key={n.label} href={n.href} onClick={() => setMobile(false)} className="block border-b border-line py-4 font-display text-[28px] text-navy">{n.label}{n.external && " ↗"}</Link>)}
          <Link href="/contact/" onClick={() => setMobile(false)} className="mt-8 block rounded-full bg-brand py-4 text-center text-[16px] font-medium text-white">Book a consultation →</Link>
        </div>
      </div>, document.body)}
    </header>
  );
}
