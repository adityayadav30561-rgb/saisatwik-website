export function SectionIntro({ dark = false, center = false }: { dark?: boolean; center?: boolean }) {
  return (
    <div data-intro className={`max-w-[760px] ${center ? "mx-auto text-center" : ""}`}>
      <div className={`mb-4 text-[13px] font-medium uppercase tracking-[0.18em] ${dark ? "text-glow" : "text-brand"}`}>SAP, shown working</div>
      <h2 className={`text-balance text-[40px] font-semibold leading-[1.05] tracking-[-0.035em] sm:text-[54px] ${dark ? "text-white" : "text-navy"}`}>
        The screens your teams will <span className="font-display font-normal italic">actually</span> use.
      </h2>
      <p className={`mt-5 text-[17px] leading-relaxed ${dark ? "text-white/60" : "text-mute"}`}>
        We configure SAP around how project-driven companies in the GCC and India really run: capital projects, multi-entity finance, ZATCA e-invoicing and a regulated workforce.
      </p>
    </div>
  );
}
export const DATA_NOTE = "Screens show illustrative sample data.";
