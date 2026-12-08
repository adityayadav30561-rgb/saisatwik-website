import Image from "next/image";
import Glyph from "@/components/ui/Glyph";
import type { Industry } from "@/content/home";

export function IndustriesIntro({ dark = false }: { dark?: boolean }) {
  return (
    <div data-in-head className="max-w-[720px]">
      <div className={`text-[13px] font-medium uppercase tracking-[0.18em] ${dark ? "text-glow" : "text-brand"}`}>Industries</div>
      <h2 className={`mt-4 text-balance text-[40px] font-semibold leading-[1.05] tracking-[-0.035em] sm:text-[52px] ${dark ? "text-white" : "text-navy"}`}>
        Built for how <span className="font-display font-normal italic">your sector</span> actually works.
      </h2>
    </div>
  );
}

/** Photo where we have one; otherwise a generated tile in the industry's tint with its icon. */
export function IndustryVisual({ ind, className = "" }: { ind: Industry; className?: string }) {
  if (ind.img) return <Image src={ind.img} alt={ind.name} fill sizes="(max-width: 768px) 100vw, 33vw" className={`object-cover ${className}`} />;
  return (
    <div className={`absolute inset-0 ${className}`} style={{ background: `radial-gradient(circle at 70% 30%, ${ind.tint}66, transparent 60%), linear-gradient(135deg, #0a1530, #10244f)` }}>
      <div className="grid-bg absolute inset-0 opacity-60" />
      <Glyph n={ind.icon} className="absolute bottom-6 right-6 size-28 text-white/15" stroke={1} />
    </div>
  );
}
