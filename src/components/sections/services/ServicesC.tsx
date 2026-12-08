"use client";
import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { SERVICES } from "@/content/home";
import { Phone } from "@/components/ui/Frames";
import Glyph from "@/components/ui/Glyph";
import { ServicesIntro } from "./shared";

function Visual({ k }: { k: string }) {
  if (k === "software") return (
    <div className="relative h-full"><Phone src="/screens/app-ayurveda-2.webp" alt="Mobile app product page" className="absolute bottom-[-30%] left-[10%] w-[34%] rotate-[-6deg]" /><Phone src="/screens/app-events-dark-3.webp" alt="Event app detail screen" className="absolute bottom-[-24%] right-[12%] w-[34%] rotate-[5deg]" /></div>
  );
  if (k === "bizapps") return (
    <div className="absolute inset-x-6 bottom-0 top-8 overflow-hidden rounded-t-xl ring-1 ring-navy/10"><Image src="/screens/mavro-sales.webp" alt="Sales order screen" fill sizes="500px" className="object-cover object-left-top" /></div>
  );
  if (k === "cloud") return (
    <div className="grid h-full place-items-center">
      <div className="relative flex items-center gap-4">
        {["On-prem", "AWS", "Azure", "GCP"].map((c, i) => (
          <div key={c} className={`grid size-20 place-items-center rounded-2xl text-[13px] font-semibold ${i === 0 ? "bg-white text-navy ring-1 ring-navy/10" : "bg-navy text-white"}`}>{c}</div>
        ))}
        <div className="absolute left-[80px] right-0 top-1/2 -z-10 h-[2px] bg-gradient-to-r from-brand to-mint" />
      </div>
    </div>
  );
  if (k === "consulting") return (
    <div className="grid h-full grid-cols-3 gap-3 p-8">
      {["As-is", "Gaps", "To-be"].map((t, i) => (
        <div key={t} className="flex flex-col justify-end rounded-2xl bg-white p-4 ring-1 ring-navy/10"><div className="rounded-lg bg-brand/80" style={{ height: `${40 + i * 30}%` }} /><div className="mt-2 text-[12px] font-semibold text-navy">{t}</div></div>
      ))}
    </div>
  );
  if (k === "bpo") return (
    <div className="space-y-2.5 p-8">
      {[["Chat", "Order #4471 · refund issued", "bg-mint/20 text-[#047857]"], ["Email", "Ticket #8812 · resolved", "bg-brand/10 text-brand"], ["Voice", "Callback booked · 4:30 pm", "bg-[#fef3c7] text-[#92400e]"]].map(([c, t, cls]) => (
        <div key={c} className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 ring-1 ring-navy/10"><span className={`rounded-full px-2.5 py-0.5 text-[12px] font-semibold ${cls}`}>{c}</span><span className="text-[14px] text-navy">{t}</span></div>
      ))}
    </div>
  );
  return (
    <div className="flex h-full items-center justify-center p-8">
      {["SAP PS", "SAP FICO", "React", "Salesforce", "Azure"].map((r, i) => (
        <div key={r} className="-ml-3 grid size-[70px] place-items-center rounded-full bg-white text-center text-[11px] font-semibold text-navy shadow-md ring-2 ring-paper" style={{ zIndex: 10 - i }}>{r}</div>
      ))}
    </div>
  );
}

/** Variant C: "Sticky split": a sticky heading on the left; each service gets a tall card with its own mini visual on the right. */
export default function ServicesC() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const q = gsap.utils.selector(root);
    (q("[data-block]") as HTMLElement[]).forEach((b, i) => {
      gsap.from(b, { y: 80, opacity: 0, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: b, start: "top 88%" } });
      gsap.to(q("[data-count]"), { scrollTrigger: { trigger: b, start: "top center", end: "bottom center", onToggle: (st) => { if (st.isActive) (q("[data-count]")[0] as HTMLElement).textContent = `0${i + 1}`; } } });
    });
  }, { scope: root });
  return (
    <section ref={root} className="bg-paper py-28">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-6 lg:grid-cols-[1fr_1.3fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <ServicesIntro />
          <div className="mt-10 flex items-end gap-3 text-navy"><span data-count className="tabular text-[96px] font-semibold leading-none tracking-[-0.05em]">01</span><span className="mb-3 text-[18px] text-mute">/ 06</span></div>
        </div>
        <div className="space-y-6">
          {SERVICES.map((s) => (
            <article data-block key={s.key} className="overflow-hidden rounded-3xl bg-white ring-1 ring-navy/[0.07]">
              <div className="relative h-[240px] overflow-hidden bg-gradient-to-br from-[#eef3ff] to-[#f7f8fb]"><Visual k={s.key} /></div>
              <div className="p-7">
                <div className="flex items-center gap-3"><Glyph n={s.icon} className="size-5 text-brand" /><h3 className="text-[24px] font-semibold tracking-tight text-navy">{s.title}</h3></div>
                <p className="mt-2 text-[15.5px] leading-relaxed text-mute">{s.blurb}</p>
                <div className="mt-4 flex flex-wrap gap-2">{s.items.map((it) => <Link key={it.href} href={it.href} className="rounded-full px-3 py-1.5 text-[13px] text-navy ring-1 ring-navy/10 transition hover:bg-navy hover:text-white">{it.label}</Link>)}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
