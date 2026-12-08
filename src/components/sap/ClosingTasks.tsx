import FioriShell, { Card } from "./FioriShell";
import { ObjectHeader } from "./parts/Fiori";

const T: [number, string, string, string, string, "pos" | "crit" | "neg" | "n"][] = [
  [0, "Pre-closing", "", "", "", "pos"],
  [1, "Post accruals – subcontractor work done", "1000", "R. Thomas", "01.12.2026", "pos"],
  [1, "GR/IR clearing & price differences", "1000", "N. Rahman", "01.12.2026", "pos"],
  [0, "Project settlement", "", "", "", "crit"],
  [1, "Calculate WIP / results analysis (KKAK)", "1000", "S. Iqbal", "02.12.2026", "pos"],
  [1, "Settle WBS elements to P&L (CJ88)", "1000", "S. Iqbal", "02.12.2026", "neg"],
  [1, "Settle WBS elements to P&L (CJ88)", "1100", "S. Iqbal", "02.12.2026", "crit"],
  [0, "Intercompany", "", "", "", "crit"],
  [1, "Match & reconcile intercompany balances", "1000/2000", "M. Qureshi", "03.12.2026", "crit"],
  [1, "Post IC elimination entries", "Group", "M. Qureshi", "04.12.2026", "n"],
  [0, "Closing", "", "", "", "n"],
  [1, "Foreign currency valuation (AED, USD)", "All", "R. Thomas", "04.12.2026", "n"],
  [1, "Run depreciation (AFAB)", "All", "J. Mathew", "04.12.2026", "pos"],
  [1, "Close posting period 011/2026", "All", "Controller", "05.12.2026", "n"],
];
const ST = { pos: ["Completed", "text-[#2b7d2b]", "✔"], crit: ["In Process", "text-[#e9730c]", "▶"], neg: ["Error", "text-[#bb0000]", "✖"], n: ["Not Started", "text-[#6a6d70]", "○"] } as const;

/** FI: financial close task list for period 11/2026 with status by task and owner. */
export default function ClosingTasks() {
  return (
    <FioriShell title="Process Closing Tasks">
      <div className="flex h-full flex-col">
        <ObjectHeader title="Month-End Close · Period 011/2026" sub="Task list FC-KSA-MONTHLY · Key date 30.11.2026"
          actions={["Process", "Reschedule", "Show Logs"]}
          kpis={[{ l: "Completed", v: "64", u: "%" }, { l: "Tasks", v: "42" }, { l: "Errors", v: "1", tone: "neg" }, { l: "Overdue", v: "2", tone: "crit" }, { l: "Day of close", v: "D+3", u: "of D+5" }]}
          anchors={["Task List", "Dependencies", "Timeline", "Logs"]} />
        <div className="grid min-h-0 flex-1 grid-cols-[1fr_330px] gap-4 bg-[#f7f7f7] p-5">
          <Card>
            <div className="grid grid-cols-[1fr_110px_130px_120px_140px] border-b border-[#d9d9d9] bg-[#f7f7f7] px-4 py-2.5 text-[14px]"><span>Task</span><span>Co. Code</span><span>Responsible</span><span className="text-right">Planned End</span><span className="pl-6">Status</span></div>
            {T.map(([lvl, t, cc, who, d, s], i) => {
              const [lab, cls, ic] = ST[s];
              return (
                <div data-row key={i} className={`grid grid-cols-[1fr_110px_130px_120px_140px] items-center border-b border-[#eee] px-4 text-[14px] ${lvl === 0 ? "bg-[#fafafa] py-[7px] font-semibold" : "py-[7px]"} ${s === "neg" && lvl ? "bg-[#fff1f0]" : ""}`}>
                  <span className="truncate" style={{ paddingLeft: lvl * 22 }}>{lvl === 0 ? "▾ " : ""}{t}</span><span>{cc}</span><span>{who}</span><span className="text-right tabular">{d}</span>
                  <span className={`pl-6 ${cls}`}>{lvl ? <>{ic} {lab}</> : ""}</span>
                </div>
              );
            })}
          </Card>
          <div className="flex flex-col gap-4">
            <Card title="Progress by Phase">
              <div className="space-y-3 px-4 pb-4 pt-2 text-[13px]">
                {[["Pre-closing", 100], ["Project settlement", 67], ["Intercompany", 25], ["Closing", 20]].map(([l, v]) => (
                  <div key={l as string}><div className="flex justify-between"><span>{l}</span><span className="tabular text-[#6a6d70]">{v}%</span></div><div className="mt-1 h-[8px] bg-[#eef0f1]"><div data-grow-x className="h-full bg-[#5899da]" style={{ width: `${v}%` }} /></div></div>
                ))}
              </div>
            </Card>
            <Card title="Error Log" sub="CJ88 · 1000 · 02.12.2026 18:42">
              <div className="space-y-2 px-4 pb-4 pt-2 text-[13px]">
                <div className="text-[#bb0000]">✖ KD506: No settlement rule for RMD-2601-06</div>
                <div className="text-[#e9730c]">▲ 2 WBS elements with status SETC skipped</div>
                <div className="text-[#2b7d2b]">✔ 31 WBS elements settled, 9,412,880.40 SAR</div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </FioriShell>
  );
}
