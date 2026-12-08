import { CustomerLogo } from "../FioriShell";

/**
 * SAP cloud services (BTP cockpit, Integration Suite, Cloud ALM, SuccessFactors) use the newer Horizon theme:
 * white shell bar, #0064d9 accents, rounded 12px cards on a #f5f6f7 page, a collapsible side navigation.
 * No SAP logo is drawn; the product name sits where the logo would be.
 */
export const H = { brand: "#0064d9", text: "#1d2d3e", sub: "#556b82", line: "#d9d9d9", bg: "#f5f6f7", pos: "#256f3a", crit: "#e76500", neg: "#aa0808", info: "#0064d9" };

const ico: Record<string, string> = {
  home: "M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z", grid: "M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 0h6v6h-6z",
  box: "M12 3l8 4v10l-8 4-8-4V7zM4 7l8 4 8-4M12 11v10", users: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0m1-10a3 3 0 1 0 0-6m2 16a6 6 0 0 0-3-5",
  key: "M15 7a4 4 0 1 1-3.9 5H3v3h3v3h3v-3h2.1A4 4 0 0 1 15 7z", plug: "M9 3v5m6-5v5M7 8h10v3a5 5 0 0 1-10 0zm5 8v5",
  chart: "M4 20V10m6 10V4m6 16v-8m4 8H2", list: "M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01", flow: "M5 6h6v4H5zm8 8h6v4h-6zM8 10v4h8",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z", heart: "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z",
  bell: "M6 16V11a6 6 0 1 1 12 0v5l2 2H4zm4 3a2 2 0 0 0 4 0", search: "M11 4a7 7 0 1 1 0 14 7 7 0 0 1 0-14zm9 16-4.3-4.3",
  help: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zm-2.5-11.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17h.01", cal: "M4 6h16v14H4zM4 10h16M8 3v4m8-4v4",
  doc: "M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6", cube: "M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12 4 7.5", gear: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm8-3 2-1-2-4-2 1-2-1V5h-4v2l-2 1-2-1-2 4 2 1v2l-2 1 2 4 2-1 2 1v2h4v-2l2-1 2 1 2-4-2-1z",
};
export function HIcon({ n, className = "size-[18px]" }: { n: string; className?: string }) {
  return <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={ico[n] ?? ico.grid} /></svg>;
}

export function HorizonShell({ product, nav, active, crumbs, title, sub, actions = [], children, logo = false }: {
  product: string; nav?: { n: string; t: string }[]; active?: number; crumbs?: string; title?: string; sub?: React.ReactNode; actions?: string[]; children: React.ReactNode; logo?: boolean;
}) {
  return (
    <div className="sap-ui flex h-full w-full flex-col text-[14px]" style={{ background: H.bg, color: H.text }}>
      <div className="flex h-[52px] shrink-0 items-center gap-4 border-b bg-white px-4 shadow-[0_0_2px_rgba(34,53,72,.15)]" style={{ borderColor: H.line }}>
        <span className="grid size-8 place-items-center rounded-[8px]" style={{ color: H.sub }}><HIcon n="list" /></span>
        {logo ? <CustomerLogo /> : null}
        <span className="text-[16px] font-bold">{product}</span>
        <span className="ml-4 flex h-[34px] w-[380px] items-center gap-2 rounded-full border px-3 text-[13.5px]" style={{ borderColor: "#bcc3ca", color: H.sub }}><HIcon n="search" className="size-4" />Search</span>
        <span className="ml-auto flex items-center gap-5" style={{ color: H.sub }}><HIcon n="bell" /><HIcon n="help" /><span className="grid size-8 place-items-center rounded-full bg-[#d4e8fd] text-[12px] font-bold" style={{ color: H.brand }}>FA</span></span>
      </div>
      <div className="flex min-h-0 flex-1">
        {nav && (
          <div className="w-[236px] shrink-0 border-r bg-white py-2" style={{ borderColor: H.line }}>
            {nav.map((x, i) => (
              <div key={x.t} className={`mx-2 my-[2px] flex h-[40px] items-center gap-3 rounded-[8px] px-3 text-[14px] ${i === active ? "bg-[#ebf8ff] font-semibold" : ""}`} style={{ color: i === active ? H.brand : H.text }}>
                <HIcon n={x.n} />{x.t}
              </div>
            ))}
          </div>
        )}
        <div className="flex min-w-0 flex-1 flex-col">
          {(title || crumbs) && (
            <div className="shrink-0 bg-white px-8 pb-4 pt-4 shadow-[0_1px_0_rgba(34,53,72,.12)]">
              {crumbs && <div className="text-[13px]" style={{ color: H.brand }}>{crumbs}</div>}
              <div className="mt-1 flex items-center gap-4">
                <div className="min-w-0 flex-1"><div className="text-[22px] font-bold">{title}</div>{sub && <div className="mt-0.5 text-[13.5px]" style={{ color: H.sub }}>{sub}</div>}</div>
                {actions.map((a, i) => <span key={a} className={`rounded-[8px] px-3.5 py-[7px] text-[14px] ${i === 0 ? "text-white" : "border"}`} style={i === 0 ? { background: H.brand } : { borderColor: "#bcc3ca", color: H.brand }}>{a}</span>)}
              </div>
            </div>
          )}
          <div className="relative min-h-0 flex-1 overflow-hidden">{children}</div>
        </div>
      </div>
    </div>
  );
}

export function HCard({ title, sub, children, className = "", right }: { title?: string; sub?: string; children: React.ReactNode; className?: string; right?: React.ReactNode }) {
  return (
    <div className={`rounded-[12px] bg-white shadow-[0_0_2px_rgba(34,53,72,.2),0_2px_4px_rgba(34,53,72,.12)] ${className}`}>
      {title && <div className="flex items-start justify-between px-4 pb-2 pt-3.5"><div><div className="text-[15px] font-bold">{title}</div>{sub && <div className="text-[12.5px]" style={{ color: H.sub }}>{sub}</div>}</div>{right}</div>}
      {children}
    </div>
  );
}

export function HStatus({ tone, children }: { tone: "pos" | "crit" | "neg" | "info" | "none"; children: React.ReactNode }) {
  const c = { pos: H.pos, crit: H.crit, neg: H.neg, info: H.info, none: H.sub }[tone];
  const bg = { pos: "#f5fae5", crit: "#fff3b8", neg: "#ffeaf4", info: "#e1f4ff", none: "#eff1f2" }[tone];
  return <span className="inline-flex items-center gap-1 rounded-[4px] px-1.5 py-[1px] text-[12.5px] font-semibold" style={{ color: c, background: bg }}>{children}</span>;
}

/** Horizon table: light header, generous rows, hairlines. */
export function HTable({ cols, rows, selected = -1 }: { cols: { h: string; w: string; align?: "r" | "c" }[]; rows: React.ReactNode[][]; selected?: number }) {
  const tpl = { gridTemplateColumns: cols.map((c) => c.w).join(" ") };
  return (
    <div className="text-[14px]">
      <div className="grid items-center border-b px-4 py-2.5 text-[13px] font-semibold" style={{ ...tpl, borderColor: H.line, color: H.sub }}>
        {cols.map((c) => <span key={c.h} className={`truncate pr-3 ${c.align === "r" ? "text-right" : c.align === "c" ? "text-center" : ""}`}>{c.h}</span>)}
      </div>
      {rows.map((r, i) => (
        <div data-row key={i} className={`grid items-center border-b px-4 py-[11px] ${i === selected ? "bg-[#ebf8ff]" : ""}`} style={{ ...tpl, borderColor: "#eaecee" }}>
          {r.map((c, j) => <span key={j} className={`truncate pr-3 ${cols[j].align === "r" ? "text-right tabular" : cols[j].align === "c" ? "text-center" : ""}`}>{c}</span>)}
        </div>
      ))}
    </div>
  );
}

/** SuccessFactors header: customer logo, module picker, people search, avatar; Horizon page underneath. */
export function SfShell({ module, children }: { module: string; children: React.ReactNode }) {
  return (
    <div className="sap-ui flex h-full w-full flex-col text-[14px]" style={{ background: H.bg, color: H.text }}>
      <div className="flex h-[56px] shrink-0 items-center gap-5 border-b bg-white px-5 shadow-[0_0_2px_rgba(34,53,72,.15)]" style={{ borderColor: H.line }}>
        <CustomerLogo />
        <span className="flex items-center gap-1.5 text-[16px] font-bold">{module}<svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6" /></svg></span>
        <span className="mx-auto flex h-[36px] w-[460px] items-center gap-2 rounded-full border px-4 text-[13.5px]" style={{ borderColor: "#bcc3ca", color: H.sub }}><HIcon n="search" className="size-4" />Search for actions or people</span>
        <span className="flex items-center gap-5" style={{ color: H.sub }}><HIcon n="bell" /><HIcon n="help" /><span className="grid size-9 place-items-center rounded-full bg-[#5d36ff] text-[12px] font-bold text-white">NA</span></span>
      </div>
      <div className="relative min-h-0 flex-1 overflow-hidden">{children}</div>
    </div>
  );
}
