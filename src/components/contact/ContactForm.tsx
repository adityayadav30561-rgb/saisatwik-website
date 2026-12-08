"use client";
import { useActionState, useEffect, useId, useState } from "react";
import Link from "next/link";
import { sendEnquiry, type ContactState } from "@/app/contact/actions";
import { CALENDLY, COUNTRIES, TOPICS, TOPIC_KEYS } from "@/content/contact";
import { CONTACT } from "@/content/more";

type Props = {
  dark?: boolean;
  /** How the topic is chosen: a dropdown, or chips grouped by area. */
  topicStyle?: "select" | "chips";
  /** Controlled topic (for pages whose intent cards preselect it). */
  topic?: string;
  onTopic?: (k: string) => void;
  submitLabel?: string;
};

/** Reads ?topic= once, so links like /contact/?topic=readiness-check arrive preselected. */
export function useTopicParam(initial = "consultation") {
  const [topic, setTopic] = useState(initial);
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("topic");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from the URL after hydration
    if (t && TOPIC_KEYS.includes(t)) setTopic(t);
  }, []);
  return [topic, setTopic] as const;
}

export default function ContactForm({ dark = false, topicStyle = "select", topic: ctrl, onTopic, submitLabel = "Send enquiry" }: Props) {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendEnquiry, { ok: false });
  const [own, setOwn] = useTopicParam();
  const topic = ctrl ?? own;
  const setTopic = onTopic ?? setOwn;
  const [len, setLen] = useState(0);
  const id = useId();
  const v = state.values ?? {};
  const e = state.errors ?? {};

  const label = `mb-1.5 block text-[13.5px] font-medium ${dark ? "text-white/80" : "text-navy"}`;
  const field = `w-full rounded-[10px] px-4 py-3 text-[15.5px] outline-none transition placeholder:text-[14.5px] ${dark
    ? "bg-white/[0.06] text-white ring-1 ring-white/15 placeholder:text-white/35 focus:bg-white/[0.09] focus:ring-2 focus:ring-glow"
    : "bg-white text-navy ring-1 ring-navy/15 placeholder:text-navy/35 focus:ring-2 focus:ring-brand"}`;
  const err = (k: keyof typeof e) => e[k] && <p id={`${id}-${k}-e`} className={`mt-1.5 text-[13px] ${dark ? "text-[#fca5a5]" : "text-[#b91c1c]"}`}>{e[k]}</p>;
  const aria = (k: keyof typeof e) => (e[k] ? { "aria-invalid": true, "aria-describedby": `${id}-${k}-e` } : {});

  if (state.ok) {
    return (
      <div role="status" className={`rounded-[16px] p-8 ${dark ? "bg-white/[0.06] ring-1 ring-white/10" : "bg-paper ring-1 ring-navy/10"}`}>
        <div className="grid size-11 place-items-center rounded-full bg-mint/20 text-[18px] text-[#059669]">✓</div>
        <h3 className={`mt-5 font-display text-[30px] leading-tight ${dark ? "text-white" : "text-navy"}`}>Thank you. We have your message.</h3>
        <p className={`mt-3 text-[16px] leading-relaxed ${dark ? "text-white/65" : "text-mute"}`}>A consultant replies within one working day. If it is urgent, call <a href={`tel:${CONTACT.tel}`} className="whitespace-nowrap underline underline-offset-4">{CONTACT.phone}</a>.</p>
        <a href={CALENDLY} target="_blank" rel="noopener" className={`mt-6 inline-flex rounded-full px-5 py-3 text-[14.5px] font-medium ${dark ? "bg-white text-navy" : "bg-navy text-white"}`}>Or pick a time for the call now ↗</a>
      </div>
    );
  }

  return (
    <form action={action} noValidate className="space-y-5">
      {/* Honeypot: hidden from people and assistive tech; bots that fill it are dropped server-side. */}
      <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>

      {topicStyle === "chips" ? (
        <fieldset>
          <legend className={label}>What is this about?</legend>
          <div className="mt-1 flex flex-wrap gap-2">
            {TOPICS.map((t) => (
              <label key={t.k} className={`cursor-pointer rounded-full px-3.5 py-2 text-[13.5px] ring-1 transition has-[:focus-visible]:ring-2 ${topic === t.k
                ? (dark ? "bg-white text-navy ring-white" : "bg-navy text-white ring-navy")
                : (dark ? "text-white/75 ring-white/15 hover:ring-white/40" : "text-navy/75 ring-navy/15 hover:ring-navy/40")} ${dark ? "has-[:focus-visible]:ring-glow" : "has-[:focus-visible]:ring-brand"}`}>
                <input type="radio" name="topic" value={t.k} checked={topic === t.k} onChange={() => setTopic(t.k)} className="sr-only" />{t.label}
              </label>
            ))}
          </div>
          {err("topic")}
        </fieldset>
      ) : (
        <div>
          <label htmlFor={`${id}-topic`} className={label}>What is this about?</label>
          <select id={`${id}-topic`} name="topic" value={topic} onChange={(ev) => setTopic(ev.target.value)} className={`${field} appearance-none bg-[length:12px] bg-[right_1rem_center] bg-no-repeat pr-10`} style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='m3 4.5 3 3 3-3' fill='none' stroke='%23${dark ? "ffffff" : "10244f"}' stroke-width='1.6'/%3E%3C/svg%3E")` }} {...aria("topic")}>
            {["General", "SAP", "Software", "Teams", "Product"].map((g) => (
              <optgroup key={g} label={g} className="text-navy">{TOPICS.filter((t) => t.group === g).map((t) => <option key={t.k} value={t.k}>{t.label}</option>)}</optgroup>
            ))}
          </select>
          {err("topic")}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className={label}>Full name</label>
          <input id={`${id}-name`} name="name" required autoComplete="name" defaultValue={v.name} className={field} {...aria("name")} />
          {err("name")}
        </div>
        <div>
          <label htmlFor={`${id}-email`} className={label}>Work email</label>
          <input id={`${id}-email`} name="email" type="email" required autoComplete="email" inputMode="email" defaultValue={v.email} className={field} {...aria("email")} />
          {err("email")}
        </div>
        <div>
          <label htmlFor={`${id}-company`} className={label}>Company <span className="font-normal opacity-60">(optional)</span></label>
          <input id={`${id}-company`} name="company" autoComplete="organization" defaultValue={v.company} className={field} />
        </div>
        <div>
          <label htmlFor={`${id}-country`} className={label}>Country</label>
          <select id={`${id}-country`} name="country" required defaultValue={v.country ?? ""} className={`${field} appearance-none`} {...aria("country")}>
            <option value="" disabled>Choose…</option>
            {COUNTRIES.map((c) => <option key={c} className="text-navy">{c}</option>)}
          </select>
          {err("country")}
        </div>
      </div>
      <div>
        <label htmlFor={`${id}-phone`} className={label}>Phone or WhatsApp <span className="font-normal opacity-60">(optional)</span></label>
        <input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" inputMode="tel" defaultValue={v.phone} className={field} />
      </div>
      <div>
        <div className="flex items-baseline justify-between"><label htmlFor={`${id}-message`} className={label}>Tell us a little <span className="font-normal opacity-60">(optional)</span></label><span className={`text-[12px] tabular ${dark ? "text-white/40" : "text-mute"}`}>{len} / 2000</span></div>
        <textarea id={`${id}-message`} name="message" rows={4} maxLength={2000} defaultValue={v.message} onChange={(ev) => setLen(ev.target.value.length)} placeholder="Systems you run today, what you want to change, any deadline." className={`${field} resize-y`} {...aria("message")} />
        {err("message")}
      </div>

      {state.message && <p role="alert" className={`rounded-[10px] px-4 py-3 text-[14px] ${dark ? "bg-[#7f1d1d]/40 text-[#fecaca]" : "bg-[#fef2f2] text-[#991b1b]"}`}>{state.message}</p>}

      <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={pending} className={`inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-[15.5px] font-medium transition disabled:opacity-60 ${dark ? "bg-white text-navy hover:bg-glow hover:text-white" : "bg-brand text-white hover:bg-navy"}`}>
          {pending ? "Sending…" : <>{submitLabel} <span aria-hidden>→</span></>}
        </button>
        <p className={`text-[12.5px] leading-relaxed sm:max-w-[260px] sm:text-right ${dark ? "text-white/45" : "text-mute"}`}>We use your details only to reply. <Link href="/privacy-policy/" className="whitespace-nowrap underline underline-offset-2">Privacy policy</Link></p>
      </div>
    </form>
  );
}
