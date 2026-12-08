import FioriShell, { Card, Status } from "./FioriShell";

export default function Workforce() {
  const depts: [string, number][] = [["Site Operations", 512], ["Engineering", 218], ["Projects (PMO)", 164], ["Procurement", 96], ["Finance", 88], ["HSE", 74], ["HR & Admin", 62], ["IT", 70]];
  const max = 512;
  const sa = 38.6;
  return (
    <FioriShell title="Workforce Analytics" crumbs="SuccessFactors Employee Central · Al Rimal Construction Co. · as of 08 Dec 2026" user="HR">
      <div className="grid h-full grid-cols-3 grid-rows-[auto_auto_1fr] gap-4 px-8 py-5">
        <div className="col-span-3 grid grid-cols-4 gap-4">
          {[["Headcount", 1284, "", "+46 this quarter", "text-fiori-pos"], ["Open requisitions", 42, "", "18 SAP-critical roles", "text-fiori-sub"], ["Attrition (12m)", 7.9, "%", "−1.4 pts vs PY", "text-fiori-pos"], ["Avg. time to hire", 34, "days", "Target 30", "text-fiori-crit"]].map(([l, v, u, d, t]) => (
            <Card key={l as string} className="px-5 py-4">
              <div className="text-[12.5px] text-fiori-sub">{l}</div>
              <div className="mt-1 flex items-end gap-1.5"><span data-count={v} data-dec={(v as number) % 1 ? 1 : 0} className="tabular text-[34px] font-light leading-none">{v}</span><span className="mb-1 text-[12px] font-semibold">{u}</span></div>
              <div className={`mt-1.5 text-[12px] font-medium ${t}`}>{d}</div>
            </Card>
          ))}
        </div>

        <Card title="Headcount by Department" sub="Active employees" className="col-span-1 flex flex-col">
          <div className="mt-3 space-y-2.5 px-5 pb-4">
            {depts.map(([d, n]) => (
              <div key={d} data-row className="grid grid-cols-[120px_1fr_40px] items-center gap-3 text-[12.5px]">
                <span className="truncate">{d}</span>
                <div className="h-3 rounded-full bg-[#eff1f2]"><div data-grow-x className="h-full rounded-full bg-fiori-brand" style={{ width: `${(n / max) * 100}%` }} /></div>
                <span className="tabular text-right text-fiori-sub">{n}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Saudization (Nitaqat)" sub="Entity: Construction · large band" className="flex flex-col items-center">
          <div className="relative mt-4 size-[190px]">
            <svg viewBox="0 0 160 160" className="size-full -rotate-90">
              <circle cx="80" cy="80" r="70" fill="none" stroke="#eff1f2" strokeWidth="14" />
              <circle data-draw cx="80" cy="80" r="70" fill="none" stroke="#188918" strokeWidth="14" strokeLinecap="round" pathLength={1} strokeDasharray={`${sa / 100} 2`} />
            </svg>
            <div className="absolute inset-0 grid place-items-center text-center">
              <div><div className="tabular text-[36px] font-light leading-none"><span data-count={sa} data-dec={1}>{sa}</span>%</div><div className="mt-1 text-[12px] text-fiori-sub">Saudi nationals</div></div>
            </div>
          </div>
          <div className="mt-3"><Status tone="pos">High Green band</Status></div>
          <div className="mt-2 px-6 text-center text-[12px] text-fiori-sub">Platinum threshold 41.0% · 32 more Saudi hires needed</div>
        </Card>

        <Card title="Pending Approvals" sub="Time off, transfers, offers" action="Open inbox" className="flex flex-col">
          <div className="mt-2 px-2">
            {[
              ["AM", "Ahmed Al-Mutairi", "Annual leave · 14–28 Dec", "crit", "Due today"],
              ["PS", "Priya Sharma", "Offer · SAP PS Consultant", "info", "New"],
              ["OK", "Omar Khalid", "Transfer · Jeddah → Riyadh", "neutral", "2 days"],
              ["LR", "Lina Al-Rashid", "Iqama renewal · 21 Dec", "neg", "Expiring"],
              ["JM", "John Mathews", "Overtime · Week 49", "neutral", "3 days"],
            ].map(([i, n, d, t, s]) => (
              <div data-row key={n} className="flex items-center gap-3 rounded-[4px] px-3 py-2 text-[12.5px] odd:bg-[#fafbfc]">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#e1f4ff] text-[11px] font-semibold text-fiori-brand">{i}</span>
                <div className="min-w-0 flex-1"><div className="font-semibold">{n}</div><div className="truncate text-fiori-sub">{d}</div></div>
                <Status tone={t as "crit"}>{s}</Status>
              </div>
            ))}
          </div>
        </Card>
        <Card title="Hiring Pipeline · SAP & project roles" sub="Recruiting · last 90 days" action="Open requisitions" className="col-span-3 flex flex-col">
          <div className="mt-4 flex flex-1 items-center gap-3 px-5 pb-5">
            {[["Applied", 412], ["Screened", 168], ["Interviewed", 74], ["Offered", 19], ["Hired", 12]].map(([l, v], i) => (
              <div key={l as string} data-row className="flex-1">
                <div className="flex items-baseline justify-between text-[12.5px]"><span className="text-fiori-sub">{l}</span><span className="tabular text-[18px] font-light">{v}</span></div>
                <div className="mt-1.5 h-[46px] overflow-hidden rounded-[4px] bg-[#eff1f2]"><div data-grow-x className="h-full rounded-[4px]" style={{ width: `${Math.max(8, ((v as number) / 412) * 100)}%`, background: `rgba(0,112,242,${1 - i * 0.15})` }} /></div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </FioriShell>
  );
}
