import FioriShell, { Card } from "./FioriShell";
import { ObjectHeader } from "./parts/Fiori";

// Cumulative SAR m by month (Jan–Dec 2026): planned value, earned value, actual cost; EV/AC to date (Nov).
const PV = [4, 11, 21, 34, 49, 66, 84, 103, 121, 140, 158, 172];
const EV = [3.6, 10.2, 19.4, 30.8, 44.1, 59.0, 74.6, 90.8, 107.2, 123.5, 139.4];
const AC = [3.9, 11.0, 21.2, 33.9, 48.6, 64.8, 82.1, 99.6, 117.0, 134.2, 151.0];
const W = 820, Hh = 300, max = 180;
const pts = (a: number[]) => a.map((v, i) => `${30 + (i * (W - 50)) / 11},${Hh - 20 - (v / max) * (Hh - 40)}`).join(" ");

const WBS: [string, string, number, number, number][] = [
  ["RMD-2601-01", "Enabling works & mobilisation", 12.4, 12.1, 12.6],
  ["RMD-2601-02", "Depot shed – substructure", 31.8, 28.4, 30.9],
  ["RMD-2601-03", "Depot shed – steel structure", 38.2, 30.6, 34.0],
  ["RMD-2601-04", "Stabling yard track works", 29.6, 22.1, 24.8],
  ["RMD-2601-05", "Overhead catenary system", 24.0, 18.7, 20.1],
  ["RMD-2601-06", "Systems integration & testing", 22.0, 27.5, 28.6],
];

/** EPPM / PS: "Monitor Projects" object page with earned value (S-curve) and cost by WBS. */
export default function ProjectCost() {
  return (
    <FioriShell title="Monitor Projects">
      <div className="flex h-full flex-col">
        <ObjectHeader title="Riyadh Metro Depot Expansion" sub="RMD-2601 · Profit Center 1100 · Project Manager: Faisal Al-Harbi"
          actions={["Edit", "Project Brief", "Share"]}
          attrs={[["Status", <span key="s" className="text-[#0a6ed1]">Released (REL)</span>], ["Start / Finish", "05.01.2026 – 30.06.2027"], ["Data as of", "30.11.2026"]]}
          kpis={[{ l: "Budget", v: "172.0", u: "M SAR" }, { l: "Actual Cost", v: "151.0", u: "M SAR" }, { l: "Earned Value", v: "139.4", u: "M SAR" }, { l: "CPI", v: "0.92", tone: "crit" }, { l: "SPI", v: "0.88", tone: "neg" }, { l: "EAC", v: "186.9", u: "M SAR", tone: "neg" }]}
          anchors={["Financials", "Schedule", "Cost by WBS", "Commitments", "Risks", "Documents"]} />
        <div className="grid min-h-0 flex-1 grid-cols-[1.25fr_1fr] gap-4 bg-[#f7f7f7] p-5">
          <Card title="Earned Value (cumulative)" sub="M SAR · Jan–Dec 2026" action="Fullscreen">
            <svg viewBox={`0 0 ${W} ${Hh}`} className="w-full px-3 pt-2">
              {[0, 45, 90, 135, 180].map((g) => { const y = Hh - 20 - (g / max) * (Hh - 40); return <g key={g}><line x1="30" x2={W - 20} y1={y} y2={y} stroke="#eceef0" /><text x="24" y={y + 4} fontSize="11" textAnchor="end" fill="#6a6d70">{g}</text></g>; })}
              {["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"].map((m, i) => <text key={i} x={30 + (i * (W - 50)) / 11} y={Hh - 4} fontSize="11" textAnchor="middle" fill="#6a6d70">{m}</text>)}
              <polyline data-draw pathLength={1} strokeDasharray="1" points={pts(PV)} fill="none" stroke="#5899da" strokeWidth="2.5" />
              <polyline data-draw pathLength={1} strokeDasharray="1" points={pts(EV)} fill="none" stroke="#2b7d2b" strokeWidth="2.5" />
              <polyline data-draw pathLength={1} strokeDasharray="1" points={pts(AC)} fill="none" stroke="#bb0000" strokeWidth="2.5" />
              <line x1={30 + (10 * (W - 50)) / 11} x2={30 + (10 * (W - 50)) / 11} y1="14" y2={Hh - 20} stroke="#32363a" strokeDasharray="3 3" />
              <text x={34 + (10 * (W - 50)) / 11} y="24" fontSize="11" fill="#32363a">Status date</text>
            </svg>
            <div className="flex gap-6 px-5 pb-4 text-[12.5px]"><span><b className="text-[#5899da]">━</b> Planned Value</span><span><b className="text-[#2b7d2b]">━</b> Earned Value</span><span><b className="text-[#bb0000]">━</b> Actual Cost</span></div>
          </Card>
          <Card title="Cost by WBS Element" sub="M SAR · to date">
            <div className="px-4 pb-3 text-[13.5px]">
              <div className="grid grid-cols-[110px_1fr_64px_64px_64px_52px] border-b border-[#e5e5e5] py-2 text-[#6a6d70]"><span>WBS</span><span>Description</span><span className="text-right">PV</span><span className="text-right">EV</span><span className="text-right">AC</span><span className="text-right">CPI</span></div>
              {WBS.map(([w, d, pv, ev, ac]) => { const cpi = ev / ac; return (
                <div data-row key={w} className="grid grid-cols-[110px_1fr_64px_64px_64px_52px] items-center border-b border-[#f0f0f0] py-[9px]">
                  <span className="text-[#0a6ed1]">{w.slice(-6)}</span><span className="truncate pr-2">{d}</span>
                  <span className="text-right tabular">{pv.toFixed(1)}</span><span className="text-right tabular">{ev.toFixed(1)}</span><span className="text-right tabular">{ac.toFixed(1)}</span>
                  <span className={`text-right tabular ${cpi < 0.9 ? "text-[#bb0000]" : cpi < 0.97 ? "text-[#e9730c]" : "text-[#2b7d2b]"}`}>{cpi.toFixed(2)}</span>
                </div>
              ); })}
              <div className="mt-3 flex items-center gap-2 text-[13px] text-[#e9730c]">▲ 3 WBS elements below CPI threshold 0.95</div>
            </div>
          </Card>
        </div>
      </div>
    </FioriShell>
  );
}
