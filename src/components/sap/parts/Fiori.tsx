/**
 * Fiori 2.0 (Belize) building blocks for S/4HANA apps, matched to docs/sap-reference/ref-fiori-list-report.png:
 * filter bar with value-help inputs, collapsible header handle, table toolbar, dense table, object page header.
 */

export function FilterField({ label, token, value, select = false }: { label: string; token?: string; value?: string; select?: boolean }) {
  return (
    <div className="min-w-0">
      <div className="text-[14px] text-[#666]">{label}</div>
      <div className="mt-1.5 flex h-[34px] items-center gap-2 border border-[#bfbfbf] bg-white px-1.5">
        {token && <span className="inline-flex items-center gap-1.5 truncate rounded-[2px] border border-[#bfbfbf] bg-[#f2f2f2] px-1.5 py-[1px] text-[13px] text-[#32363a]">{token}<span className="grid size-[13px] shrink-0 place-items-center rounded-full border border-[#6a6d70] text-[8px] leading-none text-[#6a6d70]">✕</span></span>}
        {value && <span className="truncate px-1 text-[14px]">{value}</span>}
        {select
          ? <svg viewBox="0 0 24 24" className="ml-auto size-[16px] shrink-0 text-[#0a6ed1]" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m6 9 6 6 6-6" /></svg>
          : <svg viewBox="0 0 16 16" className="ml-auto size-[15px] shrink-0 text-[#0a6ed1]" fill="none" stroke="currentColor" strokeWidth="1.2"><rect x="2.5" y="5.5" width="8" height="8" /><path d="M5.5 5.5v-3h8v8h-3" /></svg>}
      </div>
    </div>
  );
}
export function Box({ on = false }: { on?: boolean }) {
  return <span className={`grid size-[17px] place-items-center border ${on ? "border-[#0a6ed1] text-[#0a6ed1]" : "border-[#bfbfbf]"} bg-white text-[12px] leading-none`}>{on && "✓"}</span>;
}
export const Sort = () => <svg viewBox="0 0 12 12" className="size-[12px] shrink-0 text-[#6a6d70]" fill="none" stroke="currentColor"><path d="M2 4h8M3 7h6M4.5 10h3" /></svg>;
const Chevron = ({ className = "size-5" }: { className?: string }) => <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m6 9 6 6 6-6" /></svg>;

/** Variant title + Go, then a row of filter fields, then the collapse handle. */
export function FilterBar({ fields, cols = 5, adapt = 2 }: { fields: React.ReactNode; cols?: number; adapt?: number }) {
  return (
    <>
      <div className="shrink-0 bg-[#eef3f8] px-6 pb-5 pt-4">
        <div className="flex items-center gap-3 text-[24px] text-[#32363a]">Standard *<Chevron className="size-5 text-[#0a6ed1]" />
          <span className="ml-auto flex gap-5 text-[14px] text-[#0a6ed1]"><span>Adapt Filters ({adapt})</span><span className="rounded-[3px] bg-[#0a6ed1] px-4 py-1.5 text-white">Go</span></span>
        </div>
        <div className="mt-4 grid gap-5" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0,1fr))` }}>{fields}</div>
      </div>
      <div className="relative h-px shrink-0 bg-[#c7d4e2]"><span className="absolute left-1/2 top-1/2 grid h-[22px] w-[38px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[3px] border border-[#b5c7da] bg-[#dbe6f2] text-[#0a6ed1]"><svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m6 15 6-6 6 6" /></svg></span></div>
    </>
  );
}

export type Col = { h: string; w: string; align?: "r" | "c"; sort?: boolean };
export type TCell = React.ReactNode;

/** Table title with count and variant, toolbar actions, and a dense responsive table. */
export function FioriTable({ title, count, variant, actions = [], cols, rows, selected = -1, select = true, rowH = 11 }: {
  title: string; count: number; variant?: string; actions?: string[]; cols: Col[]; rows: TCell[][]; selected?: number; select?: boolean; rowH?: number;
}) {
  const tpl = { gridTemplateColumns: `${select ? "44px " : ""}${cols.map((c) => c.w).join(" ")}` };
  return (
    <div className="min-h-0 flex-1 bg-[#fafafa] px-6 pt-5">
      <div className="flex items-center gap-4 pb-3">
        <span className="text-[21px] text-[#32363a]">{title} ({count})</span>
        {variant && <><span className="h-6 w-px bg-[#d9d9d9]" /><span className="flex items-center gap-2 text-[21px] text-[#0a6ed1]">{variant}<Chevron /></span></>}
        <span className="ml-auto flex items-center gap-5 text-[14px] text-[#0a6ed1]">{actions.map((a) => <span key={a}>{a}</span>)}<span className="text-[#6a6d70]">⚙</span></span>
      </div>
      <div className="border border-[#e5e5e5] bg-white text-[14.5px]">
        <div className="grid items-center border-b border-[#d9d9d9] bg-[#f7f7f7] text-[#32363a]" style={tpl}>
          {select && <span className="grid place-items-center py-3"><Box /></span>}
          {cols.map((c, i) => <span key={i} className={`flex items-center gap-1 truncate border-l border-[#e5e5e5] px-3 py-3 ${c.align === "r" ? "justify-end" : "justify-between"}`}>{c.h}{c.sort && <Sort />}</span>)}
        </div>
        {rows.map((r, i) => (
          <div data-row key={i} className={`grid items-center border-b border-[#e5e5e5] ${i === selected ? "bg-[#e5f0fa]" : ""}`} style={tpl}>
            {select && <span className="grid place-items-center" style={{ paddingBlock: rowH }}><Box on={i === selected} /></span>}
            {r.map((c, j) => <span key={j} className={`truncate px-3 ${cols[j].align === "r" ? "text-right tabular" : cols[j].align === "c" ? "text-center" : ""}`} style={!select && j === 0 ? { paddingBlock: rowH } : undefined}>{c}</span>)}
          </div>
        ))}
      </div>
    </div>
  );
}

export const Lnk = ({ children }: { children: React.ReactNode }) => <span className="text-[#0a6ed1]">{children}</span>;

/** Object page header: title, subtitle, key facts on the right, attributes, then the anchor bar. */
export function ObjectHeader({ title, sub, kpis = [], attrs = [], anchors = [], active = 0, actions = [] }: {
  title: string; sub?: string; kpis?: { l: string; v: string; u?: string; tone?: "pos" | "crit" | "neg" }[]; attrs?: [string, React.ReactNode][]; anchors?: string[]; active?: number; actions?: string[];
}) {
  const tone = { pos: "text-[#2b7d2b]", crit: "text-[#e9730c]", neg: "text-[#bb0000]" };
  return (
    <div className="shrink-0 border-b border-[#d9d9d9] bg-white">
      <div className="flex items-start gap-8 px-8 pt-5">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-3 text-[24px] text-[#32363a]">{title}</div>
          {sub && <div className="mt-1 text-[14px] text-[#6a6d70]">{sub}</div>}
        </div>
        {actions.length > 0 && <div className="flex gap-2 text-[14px]">{actions.map((a, i) => <span key={a} className={`rounded-[3px] px-3.5 py-1.5 ${i === 0 ? "bg-[#0a6ed1] text-white" : "text-[#0a6ed1]"}`}>{a}</span>)}</div>}
      </div>
      <div className="flex items-start gap-14 px-8 pb-4 pt-4">
        {attrs.length > 0 && <div className="grid grid-cols-[auto_auto] gap-x-4 gap-y-1.5 text-[14px]">{attrs.map(([l, v]) => <div key={l} className="contents"><span className="text-[#6a6d70]">{l}:</span><span>{v}</span></div>)}</div>}
        {kpis.map((k) => (
          <div key={k.l}><div className="text-[13px] text-[#6a6d70]">{k.l}</div><div className={`mt-1 text-[26px] font-light leading-none tabular ${k.tone ? tone[k.tone] : "text-[#32363a]"}`}>{k.v}{k.u && <span className="ml-1 text-[13px] font-normal text-[#6a6d70]">{k.u}</span>}</div></div>
        ))}
      </div>
      {anchors.length > 0 && (
        <div className="flex gap-8 border-t border-[#e5e5e5] px-8 text-[14px]">
          {anchors.map((a, i) => <span key={a} className={`py-3 ${i === active ? "border-b-[3px] border-[#0a6ed1] pb-[9px] text-[#0a6ed1]" : "text-[#6a6d70]"}`}>{a}</span>)}
        </div>
      )}
    </div>
  );
}

/** Section title inside an object page body. */
export const SectionTitle = ({ children }: { children: React.ReactNode }) => <div className="mb-3 text-[18px] text-[#32363a]">{children}</div>;
