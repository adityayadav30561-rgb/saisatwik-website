export function ServicesIntro({ dark = false }: { dark?: boolean }) {
  return (
    <div data-in-head className="max-w-[720px]">
      <div className={`text-[13px] font-medium uppercase tracking-[0.18em] ${dark ? "text-glow" : "text-brand"}`}>Beyond SAP</div>
      <h2 className={`mt-4 text-balance text-[40px] font-semibold leading-[1.05] tracking-[-0.035em] sm:text-[52px] ${dark ? "text-white" : "text-navy"}`}>
        Everything around your ERP, <span className="font-display font-normal italic">from one team.</span>
      </h2>
      <p className={`mt-5 text-[17px] leading-relaxed ${dark ? "text-white/60" : "text-mute"}`}>Apps, cloud, business applications, consulting, support teams and talent, all under the same delivery standards as our SAP work.</p>
    </div>
  );
}
