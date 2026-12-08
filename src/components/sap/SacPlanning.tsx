import { SAC, SacShell } from "./parts/Sac";

type R = { a: string; l: number; act: number; bud: number; fc: number; e?: boolean; sum?: boolean };
const ROWS: R[] = [
  { a: "Revenue", l: 0, act: 612.4, bud: 680.0, fc: 702.5, sum: true },
  { a: "Contract revenue – lump sum", l: 1, act: 418.2, bud: 455.0, fc: 471.0, e: true },
  { a: "Contract revenue – remeasured", l: 1, act: 151.7, bud: 175.0, fc: 182.5 },
  { a: "Variation orders", l: 1, act: 42.5, bud: 50.0, fc: 49.0, e: true },
  { a: "Cost of Sales", l: 0, act: -525.8, bud: -578.0, fc: -601.3, sum: true },
  { a: "Subcontract cost", l: 1, act: -201.3, bud: -220.0, fc: -231.8, e: true },
  { a: "Materials", l: 1, act: -158.6, bud: -172.0, fc: -179.4 },
  { a: "Direct labour", l: 1, act: -104.9, bud: -116.0, fc: -118.6 },
  { a: "Plant & equipment", l: 1, act: -61.0, bud: -70.0, fc: -71.5 },
  { a: "Gross Margin", l: 0, act: 86.6, bud: 102.0, fc: 101.2, sum: true },
  { a: "Overheads", l: 0, act: -48.2, bud: -51.0, fc: -50.4, sum: true },
  { a: "EBIT", l: 0, act: 38.4, bud: 51.0, fc: 50.8, sum: true },
];
const f = (n: number) => n.toLocaleString("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

/** SAP Analytics Cloud planning: P&L forecast in a planning table, changed cells pending publish. */
export default function SacPlanning() {
  return (
    <SacShell file="Stories › FY2027 Budget & Forecast" mode="Publish Data" tools={["Version Management", "Data Actions", "Allocate", "Spread", "Undo"]}>
      <div className="flex shrink-0 items-center gap-2 bg-white px-4 py-2 text-[12.5px]" style={{ boxShadow: "0 1px 0 #e5e5e5" }}>
        {[["Company", "1000 Al Rimal KSA"], ["Profit Center", "Infrastructure"], ["Currency", "SAR M"]].map(([k, v]) => <span key={k} className="rounded-[3px] border px-2.5 py-1" style={{ borderColor: "#d9d9d9" }}><span style={{ color: SAC.sub }}>{k}: </span>{v}</span>)}
        <span className="ml-auto rounded-[3px] px-2.5 py-1 text-[12px]" style={{ background: "#fff3b8" }}>Forecast 2027 (private version) · 3 unpublished changes</span>
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-[1fr_300px] gap-3 p-3">
        <div className="min-h-0 bg-white" style={{ boxShadow: "0 0 0 1px #e5e5e5" }}>
          <div className="px-4 pt-3 text-[14.5px] font-semibold">Profit & Loss — planning table</div>
          <div className="mt-2 grid grid-cols-[1.6fr_repeat(4,1fr)] text-[13px]">
            {["Account", "Actual 2026", "Budget 2027", "Forecast 2027", "Δ Fcst vs Bud"].map((h, i) => <div key={h} className={`border-y px-3 py-2 font-semibold ${i ? "text-right" : ""}`} style={{ borderColor: "#d9d9d9", background: "#f2f2f2" }}>{h}</div>)}
            {ROWS.map((r) => {
              const d = r.fc - r.bud;
              const cell = "border-b px-3 py-[11px] text-right tabular";
              return [
                <div key={r.a} data-row className={`border-b py-[11px] ${r.sum ? "font-semibold" : ""}`} style={{ borderColor: "#eee", paddingLeft: 12 + r.l * 22 }}>{r.l === 0 && r.a !== "Gross Margin" && r.a !== "EBIT" ? "▾ " : ""}{r.a}</div>,
                <div key={r.a + 1} className={`${cell} ${r.sum ? "font-semibold" : ""}`} style={{ borderColor: "#eee" }}>{f(r.act)}</div>,
                <div key={r.a + 2} className={`${cell} ${r.sum ? "font-semibold" : ""}`} style={{ borderColor: "#eee", background: r.sum ? undefined : "#fbfdff" }}>{f(r.bud)}</div>,
                <div key={r.a + 3} className={`${cell} ${r.sum ? "font-semibold" : ""}`} style={{ borderColor: "#eee", background: r.e ? "#fff3b8" : r.sum ? undefined : "#fbfdff", boxShadow: r.e ? "inset 0 0 0 1px #e9b800" : undefined }}>{f(r.fc)}</div>,
                <div key={r.a + 4} className={cell} style={{ borderColor: "#eee", color: d >= 0 ? SAC.pos : SAC.neg }}>{d >= 0 ? "+" : ""}{f(d)}</div>,
              ];
            })}
          </div>
        </div>
        <div className="flex min-h-0 flex-col gap-3">
          <div className="bg-white p-4" style={{ boxShadow: "0 0 0 1px #e5e5e5" }}>
            <div className="text-[14.5px] font-semibold">Version Management</div>
            <ul className="mt-2 space-y-2 text-[13px]">
              {[["Actual", "public", SAC.c3], ["Budget 2027", "public · locked", SAC.c1], ["Forecast 2027", "private · editing", SAC.c2], ["Forecast 2027 – downside", "private", SAC.c5]].map(([v, s, c]) => <li key={v} className="flex items-center gap-2"><span className="size-2.5 rounded-full" style={{ background: c }} /><span className="flex-1">{v}</span><span style={{ color: SAC.sub }}>{s}</span></li>)}
            </ul>
          </div>
          <div className="flex-1 bg-white p-4" style={{ boxShadow: "0 0 0 1px #e5e5e5" }}>
            <div className="text-[14.5px] font-semibold">Data Action: Roll forward backlog</div>
            <div className="mt-1 text-[12.5px]" style={{ color: SAC.sub }}>Copies signed backlog from S/4HANA projects into Forecast, phased by planned progress.</div>
            <div className="mt-3 space-y-1.5 text-[12.5px]">{[["Source", "S4P · PS progress (live)"], ["Target version", "Forecast 2027"], ["Last run", "08.12.2026 09:15 · 1,842 cells"]].map(([k, v]) => <div key={k} className="flex justify-between"><span style={{ color: SAC.sub }}>{k}</span><span>{v}</span></div>)}</div>
            <div className="mt-4 inline-flex rounded-[3px] border px-3 py-1 text-[12.5px] font-semibold" style={{ borderColor: "#0a6ed1", color: "#0a6ed1" }}>Run</div>
          </div>
        </div>
      </div>
    </SacShell>
  );
}
