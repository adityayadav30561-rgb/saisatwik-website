import Icon from "./Icons";

export default function FioriShell({ title, crumbs, user = "FA", children, tabs, activeTab = 0 }: {
  title: string; crumbs?: string; user?: string; children: React.ReactNode; tabs?: string[]; activeTab?: number;
}) {
  return (
    <div className="flex h-full w-full flex-col bg-fiori-bg font-sans text-fiori-text">
      <div className="flex h-[52px] shrink-0 items-center gap-4 border-b border-fiori-line bg-white px-5 shadow-[0_1px_0_rgba(0,0,0,0.02)]">
        <Icon n="menu" className="size-5 text-fiori-sub" />
        <div className="flex items-center gap-2">
          <div className="grid size-7 place-items-center rounded-md bg-gradient-to-br from-[#0a6ed1] to-[#0040b0] text-[11px] font-bold text-white">S/4</div>
          <span className="text-[15px] font-semibold">{title}</span>
          <svg viewBox="0 0 24 24" className="size-4 text-fiori-sub" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6" /></svg>
        </div>
        <div className="ml-auto flex h-9 w-[420px] items-center gap-2 rounded-full bg-[#eff1f2] px-4 text-[13px] text-fiori-sub">
          <Icon n="search" className="size-4" /> Search in: Apps
        </div>
        <Icon n="spark" className="size-5 text-fiori-brand" />
        <div className="relative"><Icon n="bell" className="size-5 text-fiori-sub" /><span className="absolute -right-1.5 -top-1.5 grid size-4 place-items-center rounded-full bg-fiori-neg text-[9px] font-bold text-white">4</span></div>
        <div className="grid size-8 place-items-center rounded-full bg-[#7858ff] text-[12px] font-semibold text-white">{user}</div>
      </div>
      {(crumbs || tabs) && (
        <div className="shrink-0 border-b border-fiori-line bg-white px-8">
          {crumbs && <div className="pt-3 text-[12px] text-fiori-brand">{crumbs}</div>}
          {tabs && (
            <div className="mt-2 flex gap-7 text-[14px]">
              {tabs.map((t, i) => (
                <div key={t} className={`pb-2.5 pt-1 ${i === activeTab ? "border-b-[3px] border-fiori-brand font-semibold text-fiori-brand" : "text-fiori-sub"}`}>{t}</div>
              ))}
            </div>
          )}
        </div>
      )}
      <div className="relative min-h-0 flex-1 overflow-hidden">{children}</div>
    </div>
  );
}

export function Card({ title, sub, children, className = "", action }: { title?: string; sub?: string; children: React.ReactNode; className?: string; action?: string }) {
  return (
    <div className={`rounded-2xl bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.04),0_2px_6px_rgba(34,53,72,0.08)] ${className}`}>
      {title && (
        <div className="flex items-start justify-between px-5 pt-4">
          <div>
            <div className="text-[15px] font-semibold">{title}</div>
            {sub && <div className="text-[12px] text-fiori-sub">{sub}</div>}
          </div>
          {action && <div className="text-[12px] font-medium text-fiori-brand">{action}</div>}
        </div>
      )}
      {children}
    </div>
  );
}

export function Status({ tone, children }: { tone: "pos" | "crit" | "neg" | "info" | "neutral"; children: React.ReactNode }) {
  const map = {
    pos: "bg-[#f5fae5] text-[#256f14] ring-[#bae2a5]",
    crit: "bg-[#fff8d6] text-[#a93e00] ring-[#ffdf72]",
    neg: "bg-[#ffeaf4] text-[#aa0808] ring-[#ffa3ad]",
    info: "bg-[#e1f4ff] text-[#0064d9] ring-[#9acaff]",
    neutral: "bg-[#eff1f2] text-[#3d4b5c] ring-[#d5dadd]",
  } as const;
  return <span className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11.5px] font-semibold ring-1 ${map[tone]}`}>{children}</span>;
}
