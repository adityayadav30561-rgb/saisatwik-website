import { B1, B1Window } from "./parts/B1";

function W({ t, children, className = "" }: { t: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`flex min-h-0 flex-col border bg-white ${className}`} style={{ borderColor: B1.line }}>
      <div className="flex h-[28px] shrink-0 items-center border-b px-3 text-[13px] font-semibold" style={{ background: B1.head, borderColor: B1.line }}>{t}<span className="ml-auto font-normal text-[#6a737c]">⋯</span></div>
      <div className="min-h-0 flex-1 p-3">{children}</div>
    </div>
  );
}

const MONTHS = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const SALES = [1.42, 1.61, 1.38, 1.77, 1.94, 1.21];

/** SAP Business One cockpit: the home screen with KPI, chart, count and list widgets. */
export default function B1Cockpit() {
  return (
    <B1Window company="Gulf Build Supplies LLC">
      <div className="flex h-full gap-3">
        <div className="w-[210px] shrink-0 border bg-white text-[13px]" style={{ borderColor: B1.line }}>
          <div className="flex border-b text-[12.5px]" style={{ borderColor: B1.line }}>{["Modules", "Drag & Relate", "My Menu"].map((t, i) => <span key={t} className="flex-1 py-1.5 text-center" style={{ background: i ? B1.head : "#fff", fontWeight: i ? 400 : 600 }}>{t}</span>)}</div>
          {["Administration", "Financials", "Opportunities", "Sales - A/R", "Purchasing - A/P", "Business Partners", "Banking", "Inventory", "Resources", "Production", "MRP", "Service", "Human Resources", "Project Management", "Reports"].map((m, i) => (
            <div key={m} className="flex items-center gap-2 px-3 py-[5px]" style={{ background: i === 3 ? B1.sel : undefined }}><span className="size-3.5 rounded-[2px]" style={{ background: ["#5a8fc2", "#e0a12c", "#6aa84f"][i % 3] }} />{m}</div>
          ))}
        </div>
        <div className="grid min-h-0 flex-1 grid-cols-3 grid-rows-[110px_1fr_1fr] gap-3">
          {[["Sales This Month (AED)", "1.21 M", "62% of target"], ["Open A/R (AED)", "3.84 M", "418 k over 60 days"], ["Inventory Value (AED)", "5.62 M", "2 warehouses"]].map(([l, v, s]) => (
            <W key={l} t={l}><div className="text-[30px] font-light leading-none tabular">{v}</div><div className="mt-1.5 text-[12px] text-[#6a737c]">{s}</div></W>
          ))}
          <W t="Sales Analysis – last 6 months (AED M)" className="col-span-2">
            <div className="flex h-full items-end gap-4 px-2">
              {SALES.map((s, i) => <div key={i} className="flex flex-1 flex-col items-center gap-1 text-[12px]"><span className="tabular">{s.toFixed(2)}</span><span data-grow-y className="w-full max-w-[54px]" style={{ height: s * 80, background: i === 5 ? "#f0a400" : "#5a8fc2", transformOrigin: "bottom" }} /><span className="text-[#6a737c]">{MONTHS[i]}</span></div>)}
            </div>
          </W>
          <W t="Counts">
            <ul className="space-y-2 text-[13px]">{[["Open Sales Quotations", 37], ["Open Sales Orders", 52], ["Deliveries to Invoice", 14], ["Purchase Orders Awaiting Receipt", 23], ["Items Below Minimum Stock", 9], ["Approval Requests", 4]].map(([l, n]) => <li key={l} className="flex justify-between"><span className="text-[#1a5fa8] underline-offset-2">{l}</span><span className="font-semibold tabular">{n}</span></li>)}</ul>
          </W>
          <W t="Top 5 Customers (YTD, AED)" className="col-span-2">
            <div className="grid grid-cols-[1fr_120px_1fr] gap-y-1.5 text-[13px]">
              {[["Emirates Modular Contracting LLC", 2.41], ["Al Fajr Building Contracting", 1.88], ["Sharjah Precast Industries", 1.52], ["Coastline Interiors LLC", 0.97], ["Nakheel Site Services", 0.74]].map(([n, v]) => [
                <span key={n as string} className="truncate">{n}</span>, <span key={n + "v"} className="text-right tabular">{(v as number).toFixed(2)} M</span>,
                <span key={n + "b"} className="ml-3 self-center"><span data-grow-x className="block h-[9px]" style={{ width: `${((v as number) / 2.41) * 100}%`, background: "#6aa84f" }} /></span>,
              ])}
            </div>
          </W>
          <W t="Messages / Alerts">
            <ul className="space-y-2 text-[12.5px]">{[["Approval: SO 30527 exceeds credit limit", "!"], ["Item CM-OPC-50 below minimum (240 bags)", "!"], ["A/P invoice 11842 due tomorrow", "i"], ["Exchange rate for USD not updated", "i"]].map(([t, k]) => <li key={t} className="flex gap-2"><span className="grid size-4 shrink-0 place-items-center rounded-full text-[10px] font-bold text-white" style={{ background: k === "!" ? "#d0451b" : "#5a8fc2" }}>{k}</span>{t}</li>)}</ul>
          </W>
        </div>
      </div>
    </B1Window>
  );
}
