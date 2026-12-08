import { RATING } from "@/content/home";
import Stars from "@/components/ui/Stars";

export function initials(name: string) {
  return name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
}

export function TestiIntro({ dark = false, center = false }: { dark?: boolean; center?: boolean }) {
  return (
    <div data-in className={center ? "mx-auto max-w-[760px] text-center" : "max-w-[560px]"}>
      <div className={`text-[13px] font-medium uppercase tracking-[0.18em] ${dark ? "text-glow" : "text-brand"}`}>Client voices</div>
      <h2 className={`mt-4 text-balance text-[40px] font-semibold leading-[1.05] tracking-[-0.035em] sm:text-[52px] ${dark ? "text-white" : "text-navy"}`}>
        Trusted by the teams <span className="font-display font-normal italic">who run on it.</span>
      </h2>
      <div className={`mt-6 flex items-center gap-3 ${center ? "justify-center" : ""}`}>
        <Stars className="size-5" />
        <span className={`text-[15px] ${dark ? "text-white/70" : "text-mute"}`}><b className={dark ? "text-white" : "text-navy"}>{RATING.score}/5</b> from {RATING.reviews} client reviews</span>
      </div>
    </div>
  );
}
