/**
 * Classic SAP GUI for Windows (Belize theme) building blocks, matched to docs/sap-reference/ref-sap-gui-mm02.png:
 * bold italic title row, application toolbar, hairline-bordered input fields, grey-blue group boxes,
 * a status bar with the transaction code, and the ALV grid used by every classic report.
 */

export function GuiIn({ v = "", w = 120, ro = false, mono = true, req = false }: { v?: string; w?: number; ro?: boolean; mono?: boolean; req?: boolean }) {
  return (
    <span className={`relative inline-flex h-[23px] shrink-0 items-center border px-1.5 text-[13px] ${ro ? "border-[#bcc8d6] bg-[#eaeff5]" : "border-[#8c9db3] bg-white"} ${mono ? "font-mono tracking-tight" : ""}`} style={{ width: w }}>
      {req && !v && <span className="absolute left-1 top-1/2 -translate-y-1/2 text-[12px] text-[#2c5f9e]">✓</span>}{v}
    </span>
  );
}
export function GuiRow({ l, children, w = 150 }: { l: string; children?: React.ReactNode; w?: number }) {
  return <div className="flex h-[27px] items-center gap-2"><span className="shrink-0 truncate text-[13px] text-[#222]" style={{ width: w }}>{l}</span>{children}</div>;
}
export function GuiGroup({ t, children, className = "" }: { t: string; children: React.ReactNode; className?: string }) {
  return (
    <div data-row className={`border border-[#b9c8d9] bg-[#f7f9fc] ${className}`}>
      <div className="border-b border-[#b9c8d9] bg-[#dfe8f2] px-2.5 py-[3px] text-[13px] text-[#1f2f44]">{t}</div>
      <div className="px-2.5 py-2">{children}</div>
    </div>
  );
}
export function TbBtn({ icon, t }: { icon: string; t?: string }) {
  return <span className="flex items-center gap-1.5 whitespace-nowrap text-[13px] text-[#1f2f44]"><span className="text-[15px] text-[#2c5f9e]">{icon}</span>{t}</span>;
}
export function GuiTabs({ tabs, active = 0 }: { tabs: string[]; active?: number }) {
  return (
    <div className="flex items-end gap-[2px] pl-2 text-[13px]">
      {tabs.map((t, i) => (
        <span key={t} className={`whitespace-nowrap rounded-t-[3px] border border-b-0 px-3 ${i === active ? "border-[#9fb0c5] bg-white py-[5px] font-semibold" : "border-[#b9c8d9] bg-[#dbe4ee] py-[3px] text-[#33465f]"}`}>{i === active && "◉ "}{t}</span>
      ))}
    </div>
  );
}

/** Window chrome: title row, application toolbar, body, status bar (message left, tcode and system right). */
export function GuiWindow({ title, tcode, toolbar, status, statusTone = "pos", system = "S4P (1) 100", children }: {
  title: string; tcode: string; toolbar?: React.ReactNode; status?: string; statusTone?: "pos" | "warn" | "neg"; system?: string; children: React.ReactNode;
}) {
  const tone = { pos: "text-[#2b7d2b]", warn: "text-[#e9730c]", neg: "text-[#bb0000]" }[statusTone];
  const mark = { pos: "✔", warn: "⚠", neg: "✖" }[statusTone];
  return (
    <div className="sap-ui relative flex h-full w-full flex-col bg-[#eef2f7] text-[#222]">
      <div className="flex h-[46px] shrink-0 items-center gap-3 border-b border-[#c9d4e1] bg-gradient-to-b from-white to-[#eaf0f6] px-3">
        <span className="grid h-[26px] w-[34px] place-items-center rounded-[2px] border border-[#9fb0c5] bg-[#f5d98b] text-[13px]">▤</span>
        <span className="truncate text-[21px] font-bold italic text-[#1b2f55]">{title}</span>
      </div>
      {toolbar && <div className="flex h-[36px] shrink-0 items-center gap-6 border-b border-[#c9d4e1] bg-[#f4f7fb] px-4">{toolbar}</div>}
      <div className="relative min-h-0 flex-1 overflow-hidden">{children}</div>
      <div className="flex h-[30px] shrink-0 items-center justify-end gap-3 border-t border-[#c9d4e1] bg-[#f4f7fb] px-4 text-[13px] text-[#33465f]">
        {status && <span className={`mr-auto ${tone}`}>{mark} {status}</span>}
        <span>▷</span><span className="font-mono">{tcode}</span><span>▾</span><span className="text-[#6a6d70]">{system}</span>
      </div>
    </div>
  );
}

export type AlvCol = { h: string; w: number; align?: "r" | "c"; key?: boolean; mono?: boolean };
type Cell = string | { v: string; tone?: "pos" | "neg" | "warn" | "link"; icon?: "green" | "yellow" | "red" };
const LIGHT = { green: "#2b9b2b", yellow: "#f0ab00", red: "#d0262c" };

/** ALV grid: toolbar of icon buttons, grey header, white rows, yellow subtotal rows (Σ), selected row tinted. */
export function Alv({ cols, rows, totals, selected = -1, toolbar = true, className = "" }: {
  cols: AlvCol[]; rows: (Cell[] | { total: Cell[]; level?: 1 | 2 })[]; totals?: Cell[]; selected?: number; toolbar?: boolean; className?: string;
}) {
  const grid = { gridTemplateColumns: `22px ${cols.map((c) => `${c.w}px`).join(" ")}` };
  const cell = (c: Cell, col: AlvCol, j: number, bold = false) => {
    const o = typeof c === "string" ? { v: c } : c;
    const tone = o.tone === "pos" ? "text-[#2b7d2b]" : o.tone === "neg" ? "text-[#bb0000]" : o.tone === "warn" ? "text-[#e9730c]" : o.tone === "link" ? "text-[#0a6ed1] underline decoration-[#0a6ed1]/40" : "";
    return (
      <span key={j} className={`flex h-full items-center gap-1.5 truncate border-l border-[#e1e7ee] px-1.5 ${col.align === "r" ? "justify-end tabular" : col.align === "c" ? "justify-center" : ""} ${col.mono ? "font-mono text-[12.5px]" : ""} ${bold ? "font-semibold" : ""} ${tone}`}>
        {o.icon && <span className="inline-block size-[11px] rounded-full ring-1 ring-black/15" style={{ background: LIGHT[o.icon] }} />}{o.v}
      </span>
    );
  };
  return (
    <div className={`flex min-h-0 flex-col ${className}`}>
      {toolbar && (
        <div className="flex h-[30px] shrink-0 items-center gap-[3px] border border-b-0 border-[#c3cfdc] bg-[#f4f7fb] px-1.5 text-[13px] text-[#2c5f9e]">
          {["⌕", "▲", "▼", "⊻", "Σ", "∑▾", "⎙", "⬇", "▦", "⚙"].map((x, i) => <span key={i} className={`grid h-[22px] min-w-[24px] place-items-center rounded-[2px] border border-transparent px-1 hover:border-[#9fb0c5] ${i === 3 || i === 7 ? "mr-2" : ""}`}>{x}</span>)}
        </div>
      )}
      <div className="min-h-0 flex-1 overflow-hidden border border-[#c3cfdc] bg-white text-[13px]">
        <div className="grid h-[26px] items-stretch border-b border-[#c3cfdc] bg-[#e7edf4] font-semibold text-[#1f2f44]" style={grid}>
          <span className="bg-[#dbe4ee]" />
          {cols.map((c, j) => <span key={j} className={`flex items-center truncate border-l border-[#c9d4e1] px-1.5 ${c.align === "r" ? "justify-end" : c.align === "c" ? "justify-center" : ""}`}>{c.h}</span>)}
        </div>
        {rows.map((r, i) => {
          if (!Array.isArray(r)) {
            return (
              <div data-row key={i} className={`grid h-[24px] items-stretch border-b border-[#e8d79a] ${r.level === 2 ? "bg-[#fff3c4]" : "bg-[#fff8dc]"}`} style={grid}>
                <span className="grid place-items-center bg-[#f3e7b5] text-[11px]">Σ</span>
                {r.total.map((c, j) => cell(c, cols[j], j, true))}
              </div>
            );
          }
          return (
            <div data-row key={i} className={`grid h-[24px] items-stretch border-b border-[#eef1f5] ${i === selected ? "bg-[#cfe3f7]" : ""}`} style={grid}>
              <span className={`border-r border-[#e1e7ee] ${i === selected ? "bg-[#8fb8e3]" : "bg-[#eef2f7]"}`} />
              {r.map((c, j) => cell(c, cols[j], j))}
            </div>
          );
        })}
        {totals && (
          <div className="grid h-[25px] items-stretch border-y border-[#d9b84a] bg-[#ffe999]" style={grid}>
            <span className="grid place-items-center bg-[#f5d867] text-[11px]">ΣΣ</span>
            {totals.map((c, j) => cell(c, cols[j], j, true))}
          </div>
        )}
      </div>
    </div>
  );
}
