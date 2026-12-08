import type { Head } from "@/content/sap-pages";

/** Section heading in the homepage style: uppercase eyebrow, serif headline with a quieter second half, short intro. */
export default function Intro({ eyebrow, h2, intro, dark = false, className = "" }: { eyebrow: string; h2: Head; intro?: string; dark?: boolean; className?: string }) {
  return (
    <div data-intro className={`max-w-[760px] ${className}`}>
      <div className={`mb-4 text-[13px] font-medium uppercase tracking-[0.18em] ${dark ? "text-glow" : "text-brand"}`}>{eyebrow}</div>
      <h2 className={`text-balance text-[38px] leading-[1.05] sm:text-[52px] ${dark ? "text-white" : "text-navy"}`}>{h2[0]} <span className="accent">{h2[1]}</span></h2>
      {intro && <p className={`mt-5 text-[17px] leading-relaxed ${dark ? "text-white/60" : "text-mute"}`}>{intro}</p>}
    </div>
  );
}
