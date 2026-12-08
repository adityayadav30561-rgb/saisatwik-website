export function LocIntro({ dark = true }: { dark?: boolean }) {
  return (
    <div data-in className="max-w-[640px]">
      <div className={`text-[13px] font-medium uppercase tracking-[0.18em] ${dark ? "text-glow" : "text-brand"}`}>Where we work</div>
      <h2 className={`mt-4 text-balance text-[40px] font-semibold leading-[1.05] tracking-[-0.035em] sm:text-[52px] ${dark ? "text-white" : "text-navy"}`}>
        On the ground in the <span className="font-display font-normal italic">Gulf and India.</span>
      </h2>
      <p className={`mt-5 text-[17px] leading-relaxed ${dark ? "text-white/60" : "text-mute"}`}>
        SAP EPPM and S/4HANA teams for Saudi Arabia, the UAE and Qatar, delivered from our hub in Greater Noida with consultants on site when the project needs them.
      </p>
    </div>
  );
}
