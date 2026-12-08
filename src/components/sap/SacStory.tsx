import { SAC, SacShell, Widget } from "./parts/Sac";

const M = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
const REV = [38, 41, 47, 44, 52, 58, 55, 61, 66, 63, 70, 74];
const BUD = [40, 42, 45, 47, 50, 53, 56, 59, 62, 65, 68, 71];
const PROJ: [string, number, number][] = [["Riyadh Metro Depot", 412, 398], ["Jeddah Tower Podium", 288, 301], ["NEOM Labour Village", 236, 219], ["Dammam Port Yard", 174, 181], ["Qassim Hospital", 141, 128], ["Abha Ring Road", 96, 104]];

function Kpi({ l, v, d, up }: { l: string; v: string; d: string; up: boolean }) {
  return (
    <Widget title={l} sub="SAR · YTD Dec 2026">
      <div className="flex items-end gap-3"><span className="text-[38px] font-light leading-none tabular">{v}</span><span className="mb-1 text-[14px]" style={{ color: up ? SAC.pos : SAC.neg }}>{up ? "▲" : "▼"} {d}</span></div>
      <div className="mt-1 text-[12px]" style={{ color: SAC.sub }}>vs. Budget 2026</div>
    </Widget>
  );
}

/** SAP Analytics Cloud story: project portfolio performance for a construction group (live on S/4HANA). */
export default function SacStory() {
  const w = 560, h = 190, x = (i: number) => 52 + i * ((w - 66) / 11), y = (v: number) => h - 20 - (v / 80) * (h - 34);
  return (
    <SacShell file="Stories › Group Project Performance" mode="View" tools={["Refresh", "Bookmark", "Comment", "Share"]} tabs={["Overview", "Projects", "Cash", "Variance"]}>
      <div className="flex shrink-0 items-center gap-2 bg-white px-4 py-2 text-[12.5px]" style={{ boxShadow: "0 1px 0 #e5e5e5" }}>
        {[["Year", "2026"], ["Company Code", "1000 Al Rimal KSA"], ["Region", "All"], ["Version", "Actual, Budget"]].map(([k, v]) => <span key={k} className="rounded-[3px] border px-2.5 py-1" style={{ borderColor: "#d9d9d9" }}><span style={{ color: SAC.sub }}>{k}: </span>{v}</span>)}
        <span className="ml-auto" style={{ color: SAC.sub }}>Live data · S4P · refreshed 10:42</span>
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-4 grid-rows-[118px_1fr_1fr] gap-3 p-3">
        <Kpi l="Revenue" v="649 M" d="+4.8%" up /><Kpi l="Gross Margin" v="14.2%" d="-0.6 pp" up={false} /><Kpi l="Backlog" v="2.31 B" d="+11%" up /><Kpi l="Overdue Receivables" v="58.4 M" d="+7.2 M" up={false} />
        <Widget title="Revenue vs. Budget" sub="SAR Millions, by month" className="col-span-2">
          <svg viewBox={`0 0 ${w} ${h}`} className="h-full w-full">
            {[0, 20, 40, 60, 80].map((g) => <g key={g}><line x1="34" x2={w - 6} y1={y(g)} y2={y(g)} stroke="#eee" /><text x="24" y={y(g) + 4} textAnchor="end" fontSize="10" fill={SAC.sub}>{g}</text></g>)}
            {REV.map((v, i) => <rect key={i} data-grow-y x={x(i) - 13} y={y(v)} width="26" height={y(0) - y(v)} fill={SAC.c1} style={{ transformOrigin: `0 ${y(0)}px` }} />)}
            <polyline data-draw pathLength={1} points={BUD.map((v, i) => `${x(i)},${y(v)}`).join(" ")} fill="none" stroke={SAC.c2} strokeWidth="2.2" />
            {BUD.map((v, i) => <circle key={i} cx={x(i)} cy={y(v)} r="3" fill={SAC.c2} />)}
            {M.map((m, i) => <text key={i} x={x(i)} y={h - 5} textAnchor="middle" fontSize="10" fill={SAC.sub}>{m}</text>)}
          </svg>
        </Widget>
        <Widget title="Cost by Category" sub="Actual YTD, SAR M" className="row-span-1">
          <div className="flex h-full items-center gap-4">
            <svg viewBox="0 0 42 42" className="h-[130px] w-[130px] -rotate-90">{[[34, SAC.c1], [26, SAC.c2], [18, SAC.c3], [13, SAC.c5], [9, SAC.c6]].reduce<{ o: number; el: React.ReactNode[] }>((a, [p, c], i) => { a.el.push(<circle key={i} r="15.9" cx="21" cy="21" fill="none" stroke={c as string} strokeWidth="6" strokeDasharray={`${p} ${100 - (p as number)}`} strokeDashoffset={-a.o} />); a.o += p as number; return a; }, { o: 0, el: [] }).el}</svg>
            <ul className="space-y-1 text-[12px]">{[["Subcontract", SAC.c1], ["Material", SAC.c2], ["Labour", SAC.c3], ["Equipment", SAC.c5], ["Overheads", SAC.c6]].map(([l, c]) => <li key={l} className="flex items-center gap-1.5"><span className="size-2.5" style={{ background: c }} />{l}</li>)}</ul>
          </div>
        </Widget>
        <Widget title="Cash Position" sub="SAR M, next 13 weeks">
          <svg viewBox="0 0 260 150" className="h-full w-full">
            <path data-draw pathLength={1} d="M6 60 L26 66 L46 58 L66 74 L86 82 L106 70 L126 92 L146 88 L166 104 L186 96 L206 112 L226 106 L250 118" fill="none" stroke={SAC.c3} strokeWidth="2.2" />
            <line x1="6" x2="250" y1="110" y2="110" stroke={SAC.neg} strokeDasharray="4 3" /><text x="250" y="128" textAnchor="end" fontSize="10" fill={SAC.neg}>Min. liquidity 40 M</text>
          </svg>
        </Widget>
        <Widget title="Planned vs. Actual Cost by Project" sub="SAR M · sorted by plan" className="col-span-2">
          <div className="space-y-[7px] text-[12.5px]">
            {PROJ.map(([n, p, a]) => (
              <div key={n} className="grid grid-cols-[150px_1fr_44px] items-center gap-2">
                <span className="truncate">{n}</span>
                <span className="relative h-[16px]"><span data-grow-x className="absolute inset-y-0 left-0" style={{ width: `${(p / 420) * 100}%`, background: "#c3d9ef" }} /><span data-grow-x className="absolute inset-y-[4px] left-0" style={{ width: `${(a / 420) * 100}%`, background: a > p ? SAC.c4 : SAC.c1 }} /></span>
                <span className="text-right tabular" style={{ color: a > p ? SAC.neg : SAC.text }}>{a}</span>
              </div>
            ))}
          </div>
        </Widget>
        <Widget title="Margin by Business Unit" sub="Gross margin %" className="col-span-2">
          <div className="flex h-full items-end gap-5 px-2 pb-1">
            {[["Infrastructure", 12.1], ["Buildings", 15.8], ["MEP", 18.4], ["Facilities Mgmt", 22.6], ["Precast", 9.7]].map(([l, v]) => (
              <div key={l as string} className="flex flex-1 flex-col items-center gap-1 text-[12px]"><span className="tabular">{v}%</span><span data-grow-y className="w-full max-w-[46px]" style={{ height: (v as number) * 4.6, background: SAC.c5, transformOrigin: "bottom" }} /><span className="truncate" style={{ color: SAC.sub }}>{l}</span></div>
            ))}
          </div>
        </Widget>
      </div>
    </SacShell>
  );
}
