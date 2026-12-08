import Icon from "./Icons";

/**
 * Fiori launchpad shell in the Belize look of real customer systems (reference: SAP "Network Activity Overview").
 * The logo slot carries the fictional customer's logo, as real tenants do; no SAP marks are drawn.
 */
export function CustomerLogo() {
  return (
    <div className="flex items-center gap-1.5">
      <svg viewBox="0 0 28 20" className="h-[22px] w-[30px]"><path d="M0 18 C6 6 12 6 16 12 C19 8 23 8 28 14 L28 20 L0 20Z" fill="#c8892f" /><path d="M0 20 C8 12 15 12 28 18 L28 20Z" fill="#8f5a1c" /></svg>
      <span className="text-[13px] font-bold leading-[1.05] tracking-[0.06em] text-[#5a3a12]">AL RIMAL<br /><span className="text-[8.5px] font-semibold tracking-[0.2em] text-[#8f5a1c]">CONSTRUCTION</span></span>
    </div>
  );
}

export default function FioriShell({ title, crumbs, children, tabs, activeTab = 0 }: {
  title: string; crumbs?: string; user?: string; children: React.ReactNode; tabs?: string[]; activeTab?: number;
}) {
  return (
    <div className="sap-ui flex h-full w-full flex-col bg-fiori-bg text-fiori-text">
      <div className="relative flex h-[56px] shrink-0 items-center overflow-hidden px-5 text-[#346187]" style={{ background: "linear-gradient(90deg,#b6cce3 0%,#c9dbed 45%,#bdd1e7 100%)" }}>
        <div className="absolute inset-y-0 left-[38%] w-[34%] -skew-x-[28deg] bg-white/20" />
        <div className="relative flex items-center gap-7">
          <Icon n="user" className="size-[22px]" stroke={1.5} />
          <svg viewBox="0 0 24 24" className="size-[22px]" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="m15 5-7 7 7 7" /></svg>
          <Icon n="home" className="size-[22px]" stroke={1.5} />
          <CustomerLogo />
        </div>
        <div className="absolute left-1/2 flex -translate-x-1/2 items-center gap-2 text-[22px] font-light">{title}<svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="m6 9 6 6 6-6" /></svg></div>
        <div className="relative ml-auto flex items-center gap-7">
          <Icon n="search" className="size-[20px]" stroke={1.6} />
          <div className="relative"><Icon n="bell" className="size-[20px]" stroke={1.6} /><span className="absolute -right-2 -top-1.5 grid size-4 place-items-center rounded-full bg-[#bb0000] text-[9px] font-bold text-white">4</span></div>
          <Icon n="more" className="size-[22px]" stroke={2.6} />
        </div>
      </div>
      {(crumbs || tabs) && (
        <div className="shrink-0 border-b border-[#d9d9d9] bg-[#eef3f8] px-8">
          {crumbs && <div className="pt-3 text-[13px] text-fiori-brand">{crumbs}</div>}
          {tabs && (
            <div className="mt-2 flex gap-8 text-[14px]">
              {tabs.map((t, i) => (
                <div key={t} className={`pb-2.5 pt-1 ${i === activeTab ? "border-b-[3px] border-fiori-brand text-fiori-brand" : "text-fiori-sub"}`}>{t}</div>
              ))}
            </div>
          )}
        </div>
      )}
      <div className="relative min-h-0 flex-1 overflow-hidden">{children}</div>
    </div>
  );
}

/** Belize card: square-ish corners, hairline border, header in regular weight. */
export function Card({ title, sub, children, className = "", action }: { title?: string; sub?: string; children: React.ReactNode; className?: string; action?: string }) {
  return (
    <div className={`rounded-[4px] bg-white shadow-[0_0_0_1px_#dcdcdc,0_1px_2px_rgba(0,0,0,0.06)] ${className}`}>
      {title && (
        <div className="flex items-start justify-between border-b border-[#ececec] px-4 pb-2.5 pt-3">
          <div>
            <div className="text-[15px]">{title}</div>
            {sub && <div className="text-[12.5px] text-fiori-sub">{sub}</div>}
          </div>
          {action && <div className="text-[13px] text-fiori-brand">{action}</div>}
        </div>
      )}
      {children}
    </div>
  );
}

/** Object status: coloured text with an icon, as Fiori 2.0 shows it, not a pill. */
export function Status({ tone, children }: { tone: "pos" | "crit" | "neg" | "info" | "neutral"; children: React.ReactNode }) {
  const map = { pos: "text-[#2b7d2b]", crit: "text-[#e9730c]", neg: "text-[#bb0000]", info: "text-[#0a6ed1]", neutral: "text-[#6a6d70]" } as const;
  const dot = { pos: "✔", crit: "▲", neg: "✖", info: "ℹ", neutral: "•" } as const;
  return <span className={`inline-flex items-center gap-1.5 text-[13px] ${map[tone]}`}><span className="text-[11px]">{dot[tone]}</span>{children}</span>;
}
