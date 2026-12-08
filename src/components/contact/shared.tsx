"use client";
import { CALENDLY, NEXT_STEPS, OFFICES } from "@/content/contact";
import { CONTACT } from "@/content/more";
import { useNow } from "@/components/ui/useNow";

const fmt = (d: Date, tz: string) => d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: tz });

/** Email, phone and a calendar link: the three ways to reach a person without the form. */
export function DirectLines({ dark = false, big = false }: { dark?: boolean; big?: boolean }) {
  const rows = [
    { k: "Email", v: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { k: "Phone", v: CONTACT.phone, href: `tel:${CONTACT.tel}` },
    { k: "Calendar", v: "Book a 30-minute call", href: CALENDLY, ext: true },
  ];
  return (
    <dl className={`divide-y ${dark ? "divide-white/10" : "divide-navy/10"}`}>
      {rows.map((r) => (
        <div key={r.k} className="flex items-baseline justify-between gap-4 py-3.5 first:pt-0">
          <dt className={`font-mono text-[11.5px] uppercase tracking-[0.14em] ${dark ? "text-white/40" : "text-mute"}`}>{r.k}</dt>
          <dd><a href={r.href} {...(r.ext ? { target: "_blank", rel: "noopener" } : {})} className={`${big ? "text-[18px]" : "text-[15.5px]"} font-medium underline-offset-4 transition hover:underline ${dark ? "text-white hover:text-glow" : "text-navy hover:text-brand"}`}>{r.v}{r.ext && <span className="ml-1 opacity-50">↗</span>}</a></dd>
        </div>
      ))}
    </dl>
  );
}

/** What happens after you send the form. */
export function NextSteps({ dark = false, title = "What happens next" }: { dark?: boolean; title?: string }) {
  return (
    <div>
      <div className={`font-mono text-[11.5px] uppercase tracking-[0.14em] ${dark ? "text-white/40" : "text-mute"}`}>{title}</div>
      <ol className="mt-5 space-y-5">
        {NEXT_STEPS.map((s, i) => (
          <li key={s.t} data-step className="grid grid-cols-[32px_1fr] gap-3">
            <span className={`grid size-8 place-items-center rounded-full font-mono text-[12px] ring-1 ${dark ? "text-glow ring-white/15" : "text-brand ring-brand/25"}`}>{i + 1}</span>
            <div><div className={`text-[15.5px] font-semibold ${dark ? "text-white" : "text-navy"}`}>{s.t}</div><p className={`mt-1 text-[14px] leading-relaxed ${dark ? "text-white/55" : "text-mute"}`}>{s.d}</p></div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Hours, minutes, seconds and UTC offset label for a time zone. */
function partsIn(d: Date, tz: string) {
  const f = new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "numeric", minute: "numeric", second: "numeric", hourCycle: "h23", timeZoneName: "shortOffset" }).formatToParts(d);
  const n = (t: string) => Number(f.find((x) => x.type === t)?.value ?? 0);
  return { h: n("hour"), m: n("minute"), s: n("second"), off: (f.find((x) => x.type === "timeZoneName")?.value ?? "").replace("GMT", "GMT ") };
}

/** Analog clock face; hands are placed only once mounted so server and client markup match. */
export function Clock({ tz, now, dark = false, className = "size-28" }: { tz: string; now: Date | null; dark?: boolean; className?: string }) {
  const p = now ? partsIn(now, tz) : null;
  const sec = p ? p.s * 6 : 0, min = p ? p.m * 6 + p.s * 0.1 : 0, hr = p ? (p.h % 12) * 30 + p.m * 0.5 : 0;
  const night = p ? p.h < 7 || p.h >= 19 : false;
  const ink = dark ? "#ffffff" : "#10244f";
  const hand = (deg: number, len: number, w: number, col: string, tail = 8) => (
    <line x1="50" y1={50 + tail} x2="50" y2={50 - len} stroke={col} strokeWidth={w} strokeLinecap="round" transform={`rotate(${deg} 50 50)`} />
  );
  return (
    <svg viewBox="0 0 100 100" role="img" aria-label={p ? `${String(p.h).padStart(2, "0")}:${String(p.m).padStart(2, "0")} local time` : "Local time"} className={`shrink-0 ${className}`}>
      <circle cx="50" cy="50" r="48" fill={dark ? (night ? "#0b1530" : "#13224a") : night ? "#eef2fb" : "#ffffff"} stroke={dark ? "rgba(255,255,255,0.14)" : "rgba(16,36,79,0.14)"} strokeWidth="1.5" />
      {Array.from({ length: 60 }, (_, i) => {
        const major = i % 5 === 0;
        return <line key={i} x1="50" y1="5.5" x2="50" y2={major ? 12 : 8.5} stroke={ink} strokeOpacity={major ? 0.75 : 0.22} strokeWidth={major ? 1.8 : 0.9} strokeLinecap="round" transform={`rotate(${i * 6} 50 50)`} />;
      })}
      {p && <g>
        {hand(hr, 24, 3.6, ink)}
        {hand(min, 35, 2.4, ink)}
        {hand(sec, 38, 1, dark ? "#60a5fa" : "#2563eb", 12)}
      </g>}
      <circle cx="50" cy="50" r="2.6" fill={dark ? "#60a5fa" : "#2563eb"} stroke={dark ? "#0b1530" : "#fff"} strokeWidth="1" />
    </svg>
  );
}

/** Offices with an analog clock showing each city's local time. */
export function Offices({ dark = false, cols = "grid-cols-2 lg:grid-cols-4" }: { dark?: boolean; cols?: string }) {
  const now = useNow(1000);
  return (
    <ul className={`grid gap-px overflow-hidden rounded-[16px] ${dark ? "bg-white/10" : "bg-navy/10"} ${cols}`}>
      {OFFICES.map((o) => {
        const p = now ? partsIn(now, o.tz) : null;
        return (
          <li key={o.k} data-office className={`flex flex-col p-5 sm:p-6 ${dark ? "bg-ink" : "bg-white"}`}>
            <div className="flex flex-col items-start gap-3 min-[480px]:flex-row min-[480px]:items-center min-[480px]:gap-5">
              <Clock tz={o.tz} now={now} dark={dark} className="h-auto w-[84px] sm:w-[96px]" />
              <div>
                <div suppressHydrationWarning className={`tabular font-mono text-[20px] leading-none sm:text-[22px] ${dark ? "text-white" : "text-navy"}`}>{now ? fmt(now, o.tz) : "--:--"}</div>
                <div suppressHydrationWarning className={`mt-2 font-mono text-[11.5px] uppercase tracking-[0.12em] ${dark ? "text-white/45" : "text-mute"}`}>{p ? p.off : "\u00a0"}</div>
              </div>
            </div>
            <div className={`mt-5 text-[17px] font-semibold tracking-tight sm:mt-6 sm:text-[19px] ${dark ? "text-white" : "text-navy"}`}>{o.city}</div>
            <div className={`text-[13px] leading-snug sm:text-[13.5px] ${dark ? "text-white/55" : "text-mute"}`}>{o.country} · {o.role}</div>
          </li>
        );
      })}
    </ul>
  );
}

/** Head office address with a directions link; shown once, beside the office clocks. */
export function HqAddress({ dark = false }: { dark?: boolean }) {
  const hq = OFFICES[0];
  const q = encodeURIComponent(`${hq.lines!.join(", ")}, India`);
  return (
    <div className={`flex gap-4 ${dark ? "text-white" : "text-navy"}`}>
      <svg viewBox="0 0 24 24" className={`mt-0.5 size-5 shrink-0 ${dark ? "text-glow" : "text-brand"}`} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
      <div>
        <div className={`font-mono text-[11.5px] uppercase tracking-[0.14em] ${dark ? "text-white/40" : "text-mute"}`}>Head office</div>
        <address className="mt-1.5 text-[15px] not-italic leading-relaxed">{hq.lines!.join(", ")}</address>
        <a href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noopener" className={`mt-2 inline-flex text-[14px] font-medium underline-offset-4 hover:underline ${dark ? "text-glow" : "text-brand"}`}>Get directions ↗</a>
      </div>
    </div>
  );
}

export function useLocalTime(tz: string) {
  const now = useNow(15000);
  return now ? fmt(now, tz) : null;
}
