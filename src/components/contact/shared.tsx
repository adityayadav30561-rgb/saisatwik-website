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

/** Offices with their live local time. */
export function Offices({ dark = false, cols = "sm:grid-cols-2 lg:grid-cols-4" }: { dark?: boolean; cols?: string }) {
  const now = useNow(15000);
  return (
    <ul className={`grid gap-px overflow-hidden rounded-[16px] ${dark ? "bg-white/10" : "bg-navy/10"} ${cols}`}>
      {OFFICES.map((o) => (
        <li key={o.k} data-office className={`flex flex-col p-6 ${dark ? "bg-ink" : "bg-white"}`}>
          <div className="flex items-baseline justify-between gap-3">
            <span className={`text-[19px] font-semibold tracking-tight ${dark ? "text-white" : "text-navy"}`}>{o.city}</span>
            <span suppressHydrationWarning className={`tabular font-mono text-[13px] ${dark ? "text-white/50" : "text-mute"}`}>{now ? fmt(now, o.tz) : "--:--"}</span>
          </div>
          <div className={`text-[13.5px] ${dark ? "text-white/55" : "text-mute"}`}>{o.country} · {o.role}</div>
          {"lines" in o && o.lines && <address className={`mt-4 text-[13.5px] not-italic leading-relaxed ${dark ? "text-white/70" : "text-navy/80"}`}>{o.lines.map((l) => <div key={l}>{l}</div>)}</address>}
        </li>
      ))}
    </ul>
  );
}

export function useLocalTime(tz: string) {
  const now = useNow(15000);
  return now ? fmt(now, tz) : null;
}
