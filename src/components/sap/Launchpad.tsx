import FioriShell, { Status } from "./FioriShell";
import Icon from "./Icons";

function Tile({ title, sub, children, wide = false, footer, accent }: { title: string; sub?: string; children?: React.ReactNode; wide?: boolean; footer?: string; accent?: string }) {
  return (
    <div data-row className={`flex h-[150px] flex-col rounded-2xl bg-white p-4 shadow-[0_0_0_1px_rgba(0,0,0,0.04),0_2px_6px_rgba(34,53,72,0.08)] ${wide ? "col-span-2" : ""}`}>
      <div className="text-[14px] font-semibold leading-snug">{title}</div>
      {sub && <div className="text-[12px] leading-snug text-fiori-sub">{sub}</div>}
      <div className="mt-auto">{children}</div>
      {footer && <div className={`mt-1 text-[11.5px] ${accent ?? "text-fiori-sub"}`}>{footer}</div>}
    </div>
  );
}
function Kpi({ value, dec = 0, unit, tone = "text-fiori-text", arrow }: { value: number; dec?: number; unit?: string; tone?: string; arrow?: "up" | "down" }) {
  return (
    <div className={`flex items-end gap-1.5 ${tone}`}>
      <span data-count={value} data-dec={dec} className="tabular text-[36px] font-light leading-none">{value.toLocaleString("en-IN", { minimumFractionDigits: dec })}</span>
      {arrow && <Icon n={arrow} className="mb-1 size-4" stroke={2.4} />}
      {unit && <span className="mb-1 text-[12px] font-semibold">{unit}</span>}
    </div>
  );
}

export default function Launchpad() {
  const bars = [38, 52, 44, 61, 58, 72, 66, 81, 77, 90, 84, 96];
  return (
    <FioriShell title="My Home" user="FA">
      <div className="h-full px-8 py-5">
        <div className="flex items-end justify-between">
          <div>
            <div className="text-[13px] text-fiori-sub">Tuesday, 8 December · Al Rimal Construction Co.</div>
            <div className="text-[24px] font-semibold tracking-tight">Good morning, Faisal</div>
          </div>
          <div className="flex gap-2 text-[12.5px]">
            <span className="rounded-lg bg-white px-3 py-1.5 font-semibold text-fiori-brand shadow-sm">Project Controller</span>
            <span className="rounded-lg px-3 py-1.5 text-fiori-sub">Finance</span>
            <span className="rounded-lg px-3 py-1.5 text-fiori-sub">Procurement</span>
          </div>
        </div>

        <div className="mt-5 text-[15px] font-semibold">To-Dos <span className="font-normal text-fiori-sub">(7)</span></div>
        <div className="mt-2 grid grid-cols-3 gap-4">
          {[
            { t: "Approve budget update", d: "WBS RMD-014.03 · +4.2M SAR", s: <Status tone="crit">Due today</Status> },
            { t: "Release purchase order 4500018832", d: "Gulf Steel Trading · 1.86M SAR", s: <Status tone="info">2 days left</Status> },
            { t: "Resolve rejected e-invoice", d: "INV-90031 · ZATCA code BR-KSA-37", s: <Status tone="neg">Rejected</Status> },
          ].map((x) => (
            <div data-row key={x.t} className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-[0_0_0_1px_rgba(0,0,0,0.04),0_2px_6px_rgba(34,53,72,0.08)]">
              <div className="grid size-10 place-items-center rounded-xl bg-[#e1f4ff] text-fiori-brand"><Icon n="check" className="size-5" /></div>
              <div className="min-w-0 flex-1">
                <div className="truncate text-[13.5px] font-semibold">{x.t}</div>
                <div className="truncate text-[12px] text-fiori-sub">{x.d}</div>
              </div>
              {x.s}
            </div>
          ))}
        </div>

        <div className="mt-5 text-[15px] font-semibold">Apps</div>
        <div className="mt-2 grid grid-cols-7 gap-4">
          <Tile title="Project Cost Overview" sub="Riyadh Depot · Actual" footer="Plan 92.0M SAR">
            <Kpi value={84.2} dec={1} unit="M SAR" tone="text-fiori-pos" arrow="up" />
          </Tile>
          <Tile title="Overdue Receivables" sub="Company code 1010" footer="▲ 3.1% vs last week" accent="text-fiori-neg">
            <Kpi value={12.6} dec={1} unit="M SAR" tone="text-fiori-neg" />
          </Tile>
          <Tile title="Cash Position" sub="All banks · next 12 weeks" wide footer="Forecast · SAR M">
            <div className="flex h-[70px] items-end gap-1.5">
              {bars.map((b, i) => (
                <div key={i} data-grow-y className={`flex-1 rounded-t-[3px] ${i > 8 ? "bg-[#89d1ff]" : "bg-fiori-brand"}`} style={{ height: `${b}%` }} />
              ))}
            </div>
          </Tile>
          <Tile title="eDocument Cockpit" sub="ZATCA clearance · today" footer="6 rejected" accent="text-fiori-neg">
            <Kpi value={2431} />
          </Tile>
          <Tile title="Monitor Purchase Orders" sub="Open, awaiting GR" footer="31 overdue" accent="text-fiori-crit">
            <Kpi value={148} />
          </Tile>
          <Tile title="Days Sales Outstanding" sub="Rolling 90 days" footer="Target 45">
            <Kpi value={47} unit="days" tone="text-fiori-crit" arrow="down" />
          </Tile>

          {[
            ["Project Builder", "layers"], ["Manage Journal Entries", "doc"], ["Approve Purchase Requisitions", "cart"],
            ["Manage Employees", "users"], ["Freight Orders", "truck"], ["Supplier Evaluation", "chart"], ["Tax Compliance", "shield"],
          ].map(([t, i]) => (
            <Tile key={t} title={t}>
              <div className="flex items-end justify-between">
                <Icon n={i} className="size-8 text-fiori-sub" stroke={1.4} />
                {t.startsWith("Approve") && <span className="text-[30px] font-light leading-none text-fiori-text">18</span>}
              </div>
            </Tile>
          ))}
        </div>

        <div className="mt-5 text-[15px] font-semibold">Insights</div>
        <div className="mt-2 grid grid-cols-3 gap-4">
          <div data-row className="rounded-2xl bg-white p-4 shadow-[0_0_0_1px_rgba(0,0,0,0.04),0_2px_6px_rgba(34,53,72,0.08)]">
            <div className="flex justify-between text-[13px]"><b>Project margin by region</b><span className="text-fiori-sub">%</span></div>
            {[["Riyadh", 18.4, 92], ["Jeddah", 14.1, 70], ["Dammam", 11.7, 58], ["Dubai", 9.2, 46]].map(([l, v, w]) => (
              <div key={l as string} className="mt-2 grid grid-cols-[70px_1fr_40px] items-center gap-2 text-[12px]"><span className="text-fiori-sub">{l}</span><div className="h-2 rounded-full bg-[#eff1f2]"><div data-grow-x className="h-full rounded-full bg-fiori-brand" style={{ width: `${w}%` }} /></div><span className="tabular text-right">{v}</span></div>
            ))}
          </div>
          <div data-row className="rounded-2xl bg-white p-4 shadow-[0_0_0_1px_rgba(0,0,0,0.04),0_2px_6px_rgba(34,53,72,0.08)]">
            <div className="flex justify-between text-[13px]"><b>Spend by category</b><span className="text-fiori-sub">YTD · SAR M</span></div>
            <div className="mt-3 flex h-[78px] items-end gap-3">
              {[["Steel", 86], ["Civil", 64], ["MEP", 52], ["Equip.", 41], ["Services", 33], ["IT", 14]].map(([l, h]) => (
                <div key={l as string} className="flex flex-1 flex-col items-center gap-1"><div data-grow-y className="w-full rounded-t bg-[#5d36ff]/80" style={{ height: `${(h as number) * 0.72}px` }} /><span className="text-[10.5px] text-fiori-sub">{l}</span></div>
              ))}
            </div>
          </div>
          <div data-row className="rounded-2xl bg-white p-4 shadow-[0_0_0_1px_rgba(0,0,0,0.04),0_2px_6px_rgba(34,53,72,0.08)]">
            <div className="flex justify-between text-[13px]"><b>ECC → S/4HANA cutover</b><Status tone="pos">On track</Status></div>
            {[["Data migration (LTMC)", 100], ["Integration tests", 86], ["User acceptance", 62], ["Cutover rehearsal", 25]].map(([l, w]) => (
              <div key={l as string} className="mt-2 grid grid-cols-[140px_1fr_36px] items-center gap-2 text-[12px]"><span className="text-fiori-sub">{l}</span><div className="h-2 rounded-full bg-[#eff1f2]"><div data-grow-x className="h-full rounded-full bg-fiori-pos" style={{ width: `${w}%` }} /></div><span className="tabular text-right">{w}%</span></div>
            ))}
          </div>
        </div>
      </div>
    </FioriShell>
  );
}
