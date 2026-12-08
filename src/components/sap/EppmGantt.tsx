import FioriShell, { Status } from "./FioriShell";

// Timeline: Jul 2026 → Jun 2027 (12 months). Positions in months from Jul 2026.
const MONTHS = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun"];
type Row = { id: string; name: string; lvl: number; owner?: string; s: number; e: number; pc: number; kind?: "sum" | "crit" | "ms" };
const ROWS: Row[] = [
  { id: "RMD-014", name: "Riyadh Metro Depot Expansion", lvl: 0, owner: "F. Al-Harbi", s: 0, e: 12, pc: 46, kind: "sum" },
  { id: "014.01", name: "Design & Engineering", lvl: 1, owner: "Arcadis", s: 0, e: 4.2, pc: 100, kind: "sum" },
  { id: "014.01.1", name: "Detailed design package", lvl: 2, s: 0, e: 3, pc: 100 },
  { id: "014.01.2", name: "Design approval (RCRC)", lvl: 2, s: 4.2, e: 4.2, pc: 100, kind: "ms" },
  { id: "014.02", name: "Procurement", lvl: 1, owner: "S. Rahman", s: 2, e: 7.5, pc: 71, kind: "sum" },
  { id: "014.02.1", name: "Long-lead rails & switches", lvl: 2, s: 2, e: 6, pc: 85, kind: "crit" },
  { id: "014.02.2", name: "Traction power equipment", lvl: 2, s: 3, e: 7.5, pc: 58 },
  { id: "014.03", name: "Civil Works", lvl: 1, owner: "Al Rimal", s: 3.5, e: 10, pc: 38, kind: "sum" },
  { id: "014.03.1", name: "Earthworks & piling", lvl: 2, s: 3.5, e: 6.5, pc: 92 },
  { id: "014.03.2", name: "Maintenance shed structure", lvl: 2, s: 5.5, e: 9.5, pc: 24, kind: "crit" },
  { id: "014.03.3", name: "Stabling yard track-laying", lvl: 2, s: 7, e: 10, pc: 0 },
  { id: "014.04", name: "Systems & Commissioning", lvl: 1, owner: "Siemens Mob.", s: 8.5, e: 12, pc: 0, kind: "sum" },
  { id: "014.04.1", name: "Integrated testing", lvl: 2, s: 9.5, e: 11.5, pc: 0, kind: "crit" },
  { id: "014.04.2", name: "Handover to operator", lvl: 2, s: 11.8, e: 11.8, pc: 0, kind: "ms" },
];
const TODAY = 5.25; // 8 Dec 2026

export default function EppmGantt() {
  const W = 760; const m = W / 12; const RH = 40;
  return (
    <FioriShell title="Project Planning" crumbs="Portfolio: Rail Infrastructure KSA  /  RMD-014" tabs={["Schedule", "Cost Plan", "Resources", "Risks", "Documents"]} user="FA">
      <div className="flex h-full flex-col px-8 py-5">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3"><span className="text-[22px] font-semibold tracking-tight">Riyadh Metro Depot Expansion</span><Status tone="info">In Execution</Status></div>
            <div className="text-[12.5px] text-fiori-sub">Project RMD-014 · Profit center 1010-RAIL · Baseline v3 approved 14 Sep 2026</div>
          </div>
          <div className="flex gap-7 text-right">
            {[["Budget", 412.5, "M SAR", ""], ["Actual cost", 186.3, "M SAR", ""], ["Committed", 94.1, "M SAR", ""], ["CPI", 0.97, "", "text-fiori-crit"], ["SPI", 0.94, "", "text-fiori-crit"]].map(([l, v, u, c]) => (
              <div key={l as string}>
                <div className="text-[11.5px] text-fiori-sub">{l}</div>
                <div className={`text-[20px] font-light tabular ${c}`}><span data-count={v} data-dec={(v as number) < 2 ? 2 : 1}>{v}</span> <span className="text-[11px] font-semibold">{u}</span></div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 flex min-h-0 flex-1 overflow-hidden rounded-2xl bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.04),0_2px_6px_rgba(34,53,72,0.08)]">
          <div className="w-[560px] shrink-0 border-r border-fiori-line">
            <div className="grid h-[44px] grid-cols-[1fr_110px_60px] items-center border-b border-fiori-line px-4 text-[11.5px] font-semibold text-fiori-sub">
              <span>WBS element / Activity</span><span>Responsible</span><span className="text-right">POC</span>
            </div>
            {ROWS.map((r) => (
              <div data-row key={r.id} style={{ height: RH }} className={`grid grid-cols-[1fr_110px_60px] items-center border-b border-[#f1f3f5] px-4 text-[12.5px] ${r.kind === "sum" && r.lvl === 0 ? "bg-[#f5faff]" : ""}`}>
                <span className="flex items-center gap-2 truncate" style={{ paddingLeft: r.lvl * 18 }}>
                  {r.kind === "sum" ? <span className="text-fiori-sub">▾</span> : <span className="w-2" />}
                  <span className="font-mono text-[11px] text-fiori-sub">{r.id}</span>
                  <span className={r.kind === "sum" ? "font-semibold" : ""}>{r.name}</span>
                </span>
                <span className="truncate text-fiori-sub">{r.owner ?? ""}</span>
                <span className="text-right tabular">{r.kind === "ms" ? (r.pc ? "✓" : "◇") : `${r.pc}%`}</span>
              </div>
            ))}
          </div>
          <div className="relative flex-1 overflow-hidden">
            <div className="flex h-[44px] border-b border-fiori-line text-[11px] text-fiori-sub">
              {MONTHS.map((mo, i) => (
                <div key={mo} style={{ width: m }} className="flex flex-col justify-center border-r border-[#f1f3f5] pl-2">
                  <span className="font-semibold text-fiori-text">{mo}</span><span>{i < 6 ? "2026" : "2027"}</span>
                </div>
              ))}
            </div>
            <div className="absolute inset-y-[44px] left-0 flex">
              {MONTHS.map((mo) => <div key={mo} style={{ width: m }} className="h-full border-r border-[#f4f5f7]" />)}
            </div>
            <div className="absolute bottom-0 top-[30px] z-10 w-[2px] bg-fiori-brand" style={{ left: TODAY * m }}>
              <span className="absolute -left-[22px] -top-0 rounded bg-fiori-brand px-1.5 text-[10px] font-semibold text-white">Today</span>
            </div>
            {ROWS.map((r, i) => {
              const top = 44 + i * RH;
              if (r.kind === "ms") return (
                <div key={r.id} data-row className="absolute" style={{ top: top + 12, left: r.s * m - 8 }}>
                  <div className={`size-4 rotate-45 ${r.pc ? "bg-fiori-text" : "border-2 border-fiori-text bg-white"}`} />
                </div>
              );
              const sum = r.kind === "sum";
              return (
                <div key={r.id} className="absolute" style={{ top: top + (sum ? 15 : 11), left: r.s * m, width: (r.e - r.s) * m }}>
                  <div data-grow-x className={`relative overflow-hidden ${sum ? "h-[10px] rounded-[2px] bg-[#3d4b5c]" : `h-[18px] rounded-md ${r.kind === "crit" ? "bg-[#ffd0d4] ring-1 ring-fiori-neg" : "bg-[#c7e4ff]"}`}`}>
                    {!sum && <div className={`h-full ${r.kind === "crit" ? "bg-fiori-neg" : "bg-fiori-brand"}`} style={{ width: `${r.pc}%` }} />}
                  </div>
                </div>
              );
            })}
            <div className="absolute bottom-3 right-4 flex gap-4 rounded-lg bg-white/90 px-3 py-1.5 text-[11px] text-fiori-sub shadow-sm">
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-5 rounded-sm bg-fiori-brand" />Progress</span>
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-5 rounded-sm bg-fiori-neg" />Critical path</span>
              <span className="flex items-center gap-1.5"><span className="size-2.5 rotate-45 bg-fiori-text" />Milestone</span>
            </div>
          </div>
        </div>
      </div>
    </FioriShell>
  );
}
