import Link from "next/link";
import { MAVRO } from "@/content/home";

export function MavroCopy({ dark = false }: { dark?: boolean }) {
  return (
    <div data-in-head>
      <div className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[12.5px] font-medium ring-1 ${dark ? "bg-white/5 text-white/70 ring-white/15" : "bg-brand/5 text-brand ring-brand/20"}`}>Our product · MAVRO</div>
      <h2 className={`mt-5 text-balance text-[40px] font-semibold leading-[1.05] tracking-[-0.035em] sm:text-[50px] ${dark ? "text-white" : "text-navy"}`}>
        {MAVRO.tagline.replace("for Indian businesses", "")}<span className="font-display font-normal italic">for Indian businesses.</span>
      </h2>
      <p className={`mt-5 max-w-[520px] text-[17px] leading-relaxed ${dark ? "text-white/60" : "text-mute"}`}>{MAVRO.body}</p>
      <ul className="mt-6 space-y-2.5">
        {MAVRO.points.map((p) => (
          <li key={p} className={`flex items-center gap-3 text-[15px] ${dark ? "text-white/80" : "text-navy"}`}><span className="grid size-5 place-items-center rounded-full bg-mint/20 text-[11px] text-[#059669]">✓</span>{p}</li>
        ))}
      </ul>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href={MAVRO.url} className={`rounded-full px-6 py-3.5 text-[15px] font-medium transition ${dark ? "bg-white text-ink hover:bg-glow hover:text-white" : "bg-navy text-white hover:bg-brand"}`}>Explore MAVRO ↗</Link>
        <Link href="https://mavro.tech/contact/" className={`rounded-full px-6 py-3.5 text-[15px] font-medium ring-1 transition ${dark ? "text-white ring-white/20 hover:bg-white/10" : "text-navy ring-navy/15 hover:bg-navy/5"}`}>Request a demo</Link>
      </div>
    </div>
  );
}
