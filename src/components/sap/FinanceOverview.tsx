import FioriShell, { Card, Status } from "./FioriShell";

const cash = [52, 55, 51, 58, 63, 60, 67, 71, 69, 76, 82, 79, 88];
function linePath(d: number[], w: number, h: number, min: number, max: number) {
  return d.map((v, i) => `${i ? "L" : "M"}${(i / (d.length - 1)) * w},${h - ((v - min) / (max - min)) * h}`).join(" ");
}

export default function FinanceOverview() {
  const lp = linePath(cash, 560, 170, 40, 95);
  return (
    <FioriShell title="Financial Overview" crumbs="Company code 1010 · Al Rimal Construction Co. · FY 2026 · SAR" user="NK">
      <div className="grid h-full grid-cols-4 grid-rows-[auto_330px_1fr] gap-4 px-8 py-5">
        {[
          { l: "Revenue YTD", v: 1284.6, u: "M", d: "+11.4% vs PY", t: "text-fiori-pos" },
          { l: "EBITDA margin", v: 14.8, u: "%", d: "+1.2 pts", t: "text-fiori-pos" },
          { l: "Days Sales Outstanding", v: 47, u: "days", d: "Target 45", t: "text-fiori-crit" },
          { l: "Open payables", v: 212.9, u: "M", d: "31 invoices blocked", t: "text-fiori-neg" },
        ].map((k) => (
          <Card key={k.l} className="px-5 py-4">
            <div data-row className="text-[12.5px] text-fiori-sub">{k.l}</div>
            <div className="mt-1 flex items-end gap-1.5"><span data-count={k.v} data-dec={k.v % 1 ? 1 : 0} className="tabular text-[34px] font-light leading-none">{k.v}</span><span className="mb-1 text-[12px] font-semibold">{k.u}</span></div>
            <div className={`mt-1.5 text-[12px] font-medium ${k.t}`}>{k.d}</div>
          </Card>
        ))}

        <Card title="Cash Position" sub="Actual + forecast, 13 weeks · SAR M" action="Open app" className="col-span-2 flex flex-col">
          <div className="relative mx-5 mt-3 flex-1">
            <svg viewBox="0 0 560 190" className="h-full w-full overflow-visible" preserveAspectRatio="none">
              {[0, 1, 2, 3].map((i) => <line key={i} x1="0" x2="560" y1={i * 56} y2={i * 56} stroke="#eef0f3" />)}
              <defs><linearGradient id="cashg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#0a6ed1" stopOpacity="0.22" /><stop offset="1" stopColor="#0a6ed1" stopOpacity="0" /></linearGradient></defs>
              <path d={`${lp} L560,170 L0,170 Z`} fill="url(#cashg)" />
              <path d={lp} pathLength={1} strokeDasharray="1" data-draw fill="none" stroke="#0a6ed1" strokeWidth="2.5" />
              <line x1={(8 / 12) * 560} x2={(8 / 12) * 560} y1="0" y2="170" stroke="#556b82" strokeDasharray="4 4" />
              <text x={(8 / 12) * 560 + 6} y="12" fontSize="11" fill="#556b82">Forecast →</text>
            </svg>
          </div>
          <div className="flex gap-6 px-5 pb-4 text-[12px] text-fiori-sub"><span>SNB ●●● 4401 · <b className="text-fiori-text">41.2M</b></span><span>Al Rajhi ●●● 0193 · <b className="text-fiori-text">28.7M</b></span><span>Emirates NBD ●●● 7720 · <b className="text-fiori-text">18.4M</b></span></div>
        </Card>

        <Card title="Overdue Receivables" sub="By days overdue · SAR M" className="flex flex-col">
          <div className="mt-4 space-y-3.5 px-5">
            {[["1–30 days", 5.4, 100, "bg-[#e76500]"], ["31–60 days", 3.9, 72, "bg-[#e76500]"], ["61–90 days", 2.1, 39, "bg-[#d20a0a]"], ["> 90 days", 1.2, 22, "bg-[#aa0808]"]].map(([l, v, w, c]) => (
              <div key={l as string} data-row>
                <div className="flex justify-between text-[12.5px]"><span>{l}</span><span className="tabular font-semibold">{v}</span></div>
                <div className="mt-1 h-2.5 rounded-full bg-[#eff1f2]"><div data-grow-x className={`h-full rounded-full ${c}`} style={{ width: `${w}%` }} /></div>
              </div>
            ))}
          </div>
          <div className="mt-auto px-5 pb-4 text-[12px] text-fiori-sub">Top: Saudi Electricity Co. · 2.8M</div>
        </Card>

        <Card title="Profit by Segment" sub="YTD · SAR M" className="flex flex-col">
          <div className="mt-3 flex flex-1 items-end gap-5 px-6 pb-2">
            {[["Rail", 96, 82], ["Utilities", 74, 66], ["Oil & Gas", 61, 70], ["Public", 42, 38]].map(([l, a, p]) => (
              <div key={l as string} className="flex flex-1 flex-col items-center gap-1.5">
                <div className="flex h-[196px] w-full items-end justify-center gap-1">
                  <div data-grow-y className="w-4 rounded-t bg-fiori-brand" style={{ height: `${a}%` }} />
                  <div data-grow-y className="w-4 rounded-t bg-[#c7e4ff]" style={{ height: `${p}%` }} />
                </div>
                <span className="text-[11.5px] text-fiori-sub">{l}</span>
              </div>
            ))}
          </div>
          <div className="flex gap-4 px-5 pb-4 text-[11.5px] text-fiori-sub"><span>■ Actual</span><span className="text-[#89b9f0]">■ Plan</span></div>
        </Card>

        <Card title="Journal Entries to Verify" sub="General ledger workflow · 9 open" action="Show all" className="col-span-4">
          <div className="mt-2 px-2 pb-2">
            {[
              ["100004512", "Accrual – subcontractor billing Dec", "4.20M", "N. Khan", <Status key="a" tone="crit">Awaiting approval</Status>],
              ["100004509", "FX revaluation USD/SAR", "0.38M", "System", <Status key="b" tone="info">Auto-posted</Status>],
              ["100004503", "Retention release – Gulf Steel", "1.12M", "S. Rahman", <Status key="c" tone="pos">Verified</Status>],
              ["100004498", "Intercompany recharge – UAE branch", "2.65M", "N. Khan", <Status key="d" tone="crit">Awaiting approval</Status>],
              ["100004494", "Depreciation run – November", "3.07M", "System", <Status key="e" tone="info">Auto-posted</Status>],
              ["100004490", "Advance payment – Siemens Mobility", "6.40M", "F. Al-Harbi", <Status key="f" tone="neg">Query raised</Status>],
            ].map((r) => (
              <div data-row key={r[0] as string} className="grid grid-cols-[120px_1fr_90px_110px_150px] items-center rounded-[4px] px-3 py-2 text-[12.5px] odd:bg-[#fafbfc]">
                <span className="font-mono text-fiori-brand">{r[0]}</span><span>{r[1]}</span><span className="tabular text-right font-semibold">{r[2]}</span><span className="pl-4 text-fiori-sub">{r[3]}</span><span className="text-right">{r[4]}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </FioriShell>
  );
}
