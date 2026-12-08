import { WORK_CREDIT } from "@/content/home";
export function WorkIntro({ dark = false, center = false }: { dark?: boolean; center?: boolean }) {
  return (
    <div data-in-head className={`max-w-[760px] ${center ? "mx-auto text-center" : ""}`}>
      <div className={`text-[13px] font-medium uppercase tracking-[0.18em] ${dark ? "text-glow" : "text-brand"}`}>Our work</div>
      <h2 className={`mt-4 text-balance text-[40px] font-semibold leading-[1.05] tracking-[-0.035em] sm:text-[52px] ${dark ? "text-white" : "text-navy"}`}>
        Apps and software, <span className="font-display font-normal italic">shown as shipped.</span>
      </h2>
      <p className={`mt-5 text-[17px] leading-relaxed ${dark ? "text-white/60" : "text-mute"}`}>Real screens from products in use today, not concept art.</p>
    </div>
  );
}
export function Credit({ dark = false }: { dark?: boolean }) {
  return <p className={`text-[12px] ${dark ? "text-white/40" : "text-mute"}`}>{WORK_CREDIT}.</p>;
}
