export function ProcessIntro({ dark = false }: { dark?: boolean }) {
  return (
    <div data-in className="max-w-[680px]">
      <div className={`text-[13px] font-medium uppercase tracking-[0.18em] ${dark ? "text-glow" : "text-brand"}`}>How we deliver</div>
      <h2 className={`mt-4 text-balance text-[40px] font-semibold leading-[1.05] tracking-[-0.035em] sm:text-[52px] ${dark ? "text-white" : "text-navy"}`}>
        Six phases. <span className="font-display font-normal italic">No surprises.</span>
      </h2>
      <p className={`mt-5 text-[17px] leading-relaxed ${dark ? "text-white/60" : "text-mute"}`}>
        We run every SAP programme on SAP Activate, with a signed deliverable at the end of each phase and the same eight governance habits throughout.
      </p>
    </div>
  );
}
