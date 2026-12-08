"use client";
import { useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";
import { HQ } from "@/content/reach";
import { useNow } from "@/components/ui/useNow";
import { LocIntro } from "./shared";

/** Working day per office, in hours of IST, so the bars line up on one axis. */
const ZONES = [
  { k: "sa", city: "Riyadh", country: "Saudi Arabia", tz: "Asia/Riyadh", off: 3, start: 8, end: 17, week: "Sun–Thu", href: "/services/sap/eppm/saudi-arabia/" },
  { k: "ae", city: "Dubai", country: "UAE", tz: "Asia/Dubai", off: 4, start: 8, end: 17, week: "Mon–Fri", href: "/services/sap/eppm/uae/" },
  { k: "qa", city: "Doha", country: "Qatar", tz: "Asia/Qatar", off: 3, start: 7.5, end: 16.5, week: "Sun–Thu", href: "/services/sap/eppm/qatar/" },
  { k: "in", city: "Greater Noida", country: "India · HQ", tz: "Asia/Kolkata", off: 5.5, start: 9.5, end: 18.5, week: "Mon–Sat", href: "/locations/india/" },
];
const AX0 = 8, AX1 = 22; // axis in IST hours
const pct = (h: number) => ((h - AX0) / (AX1 - AX0)) * 100;
const toIst = (h: number, off: number) => h + (5.5 - off);
const OV0 = Math.max(...ZONES.map((z) => toIst(z.start, z.off)));
const OV1 = Math.min(...ZONES.map((z) => toIst(z.end, z.off)));

function fmt(d: Date, tz: string) {
  return new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit", hour12: false }).format(d);
}

/** Variant C: "Same working day": live clocks for each office and bars showing the hours every team shares. */
export default function LocationsC() {
  const root = useRef<HTMLElement>(null);
  const now = useNow(1000 * 15);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 70%" } })
      .from(q("[data-in]"), { y: 40, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out" })
      .from(q("[data-clock]"), { y: 40, opacity: 0, duration: 0.9, stagger: 0.08, ease: "expo.out" }, 0.2)
      .from(q("[data-bar]"), { scaleX: 0, transformOrigin: "left", duration: 1.2, stagger: 0.1, ease: "expo.out" }, 0.5)
      .from(q("[data-overlap]"), { scaleY: 0, opacity: 0, duration: 1, ease: "expo.out" }, 1.1);
  }, { scope: root });

  const ist = now ? +fmt(now, "Asia/Kolkata").slice(0, 2) + +fmt(now, "Asia/Kolkata").slice(3) / 60 : null;
  return (
    <section ref={root} className="bg-white py-28">
      <div className="mx-auto max-w-[1320px] px-6">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <LocIntro dark={false} />
          <div data-in className="rounded-2xl bg-paper p-5 text-[13.5px] leading-relaxed text-mute ring-1 ring-navy/10">
            <div className="font-semibold text-navy">Head office</div>{HQ.address.map((l) => <div key={l}>{l}</div>)}
          </div>
        </div>
        <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {ZONES.map((z) => (
            <div data-clock key={z.k}><Link href={z.href} className="group block rounded-3xl p-6 ring-1 ring-navy/10 transition hover:-translate-y-1 hover:shadow-[0_20px_60px_-30px_rgba(16,36,79,.4)]">
              <div className="text-[13px] text-mute">{z.country}</div>
              <div className="text-[20px] font-semibold text-navy">{z.city}</div>
              <div className="tabular mt-5 text-[48px] font-light leading-none tracking-tight text-navy">{now ? fmt(now, z.tz) : "--:--"}</div>
              <div className="mt-3 flex items-center justify-between text-[12.5px] text-mute"><span>{z.week}</span><span className="text-brand opacity-0 transition group-hover:opacity-100">View →</span></div>
            </Link></div>
          ))}
        </div>
        <div data-in className="mt-10 rounded-3xl bg-ink p-8 text-white">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <div className="text-[18px] font-semibold">{OV1 - OV0} working hours shared by every office, every day.</div>
            <div className="text-[13px] text-white/50">Shown in India time (IST)</div>
          </div>
          <div className="relative mt-8">
            <div data-overlap className="absolute -bottom-2 -top-2 rounded-lg bg-mint/10 ring-1 ring-mint/40" style={{ left: `calc(110px + (100% - 110px) * ${pct(OV0) / 100})`, width: `calc((100% - 110px) * ${(pct(OV1) - pct(OV0)) / 100})` }} />
            {ist !== null && ist >= AX0 && ist <= AX1 && <div className="absolute -bottom-6 -top-4 w-px bg-[#f59e0b]" style={{ left: `calc(110px + (100% - 110px) * ${pct(ist) / 100})` }}><span className="absolute -top-5 -translate-x-1/2 rounded bg-[#f59e0b] px-1.5 text-[10.5px] font-semibold text-ink">now</span></div>}
            <div className="relative space-y-3">
              {ZONES.map((z) => {
                const a = toIst(z.start, z.off), b = toIst(z.end, z.off);
                return (
                  <div key={z.k} className="grid grid-cols-[110px_1fr] items-center">
                    <span className="text-[13.5px] text-white/70">{z.city}</span>
                    <div className="relative h-7">
                      <div data-bar className={`absolute inset-y-0 rounded-md ${z.k === "in" ? "bg-mint/80" : "bg-glow/80"}`} style={{ left: `${pct(a)}%`, width: `${pct(b) - pct(a)}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="ml-[110px] mt-4 flex justify-between text-[11.5px] text-white/40">{Array.from({ length: (AX1 - AX0) / 2 + 1 }, (_, i) => <span key={i}>{String(AX0 + i * 2).padStart(2, "0")}:00</span>)}</div>
        </div>
      </div>
    </section>
  );
}
