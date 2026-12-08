import { Bars, Line, T } from "./parts";

const Y = "#f2c811";
const REGIONS = [["Riyadh", 42.8], ["Jeddah", 31.2], ["Dammam", 22.6], ["Dubai", 18.4], ["Doha", 9.7]] as const;

/** A BI report canvas (Power BI style layout, generic): slicers, KPI cards, charts and a matrix. */
export default function BiReport() {
  return (
    <div className="flex h-full w-full flex-col text-[13.5px]" style={{ background: "#eaeaea", color: "#252423", fontFamily: "'Segoe UI', var(--font-body), system-ui, sans-serif" }}>
      <div className="flex h-[48px] shrink-0 items-center gap-4 px-5 text-white" style={{ background: "#252423" }}>
        <span className="grid size-7 place-items-center rounded-[4px] text-[13px] font-bold text-[#252423]" style={{ background: Y }}>▮</span>
        <span className="font-semibold">Group Sales Performance</span><span className="text-white/50">|</span><span className="text-white/70">Data updated 08/12/2026 06:00</span>
        <span className="ml-auto flex gap-5 text-white/80">{["File", "Export", "Share", "Subscribe"].map((x) => <span key={x}>{x}</span>)}</span>
      </div>
      <div className="flex min-h-0 flex-1">
        <div className="min-h-0 flex-1 p-5">
          <div className="flex h-full flex-col gap-4 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <h3 className="text-[22px] font-semibold">Sales overview · FY 2026</h3>
              <span className="ml-auto flex gap-2">{["Year: 2026", "Region: All", "Channel: All"].map((s) => <span key={s} className="border px-3 py-1.5 text-[12.5px]" style={{ borderColor: "#c8c6c4" }}>{s} ▾</span>)}</span>
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[["Revenue", "124.7", "M SAR", "+12.4% YoY"], ["Gross margin", "31.8", "%", "+1.2 pts"], ["Orders", "48.2", "K", "+6.9%"], ["Customers", "3,914", "", "+418 new"]].map(([l, v, u, d]) => (
                <div key={l} className="border-l-4 px-4 py-2.5" style={{ borderColor: Y, background: "#faf9f8" }}>
                  <div className="text-[12.5px]" style={{ color: "#605e5c" }}>{l}</div>
                  <div className="text-[28px] font-semibold leading-tight">{v}<span className="ml-1 text-[14px] font-normal" style={{ color: "#605e5c" }}>{u}</span></div>
                  <div className="text-[12px]" style={{ color: T.pos }}>{d}</div>
                </div>
              ))}
            </div>
            <div className="grid min-h-0 flex-1 grid-cols-[1.3fr_1fr] gap-4">
              <div className="flex flex-col border p-4" style={{ borderColor: "#edebe9" }}>
                <div className="font-semibold">Revenue by month (M SAR)</div>
                <div className="mt-3 flex-1"><Bars vals={[8.1, 8.9, 9.6, 9.2, 10.4, 10.1, 10.8, 11.2, 10.6, 11.9, 12.3, 11.6]} color="#118dff" labels={["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"]} h={190} /></div>
              </div>
              <div className="flex flex-col border p-4" style={{ borderColor: "#edebe9" }}>
                <div className="font-semibold">Revenue by region (M SAR)</div>
                <div className="mt-3 space-y-3">
                  {REGIONS.map(([r, v]) => <div data-row key={r} className="grid grid-cols-[80px_1fr_44px] items-center gap-3"><span>{r}</span><div className="h-5"><div data-grow-x className="h-full" style={{ width: `${(v / 42.8) * 100}%`, background: "#12239e" }} /></div><span className="text-right tabular-nums">{v}</span></div>)}
                </div>
                <div className="mt-4 font-semibold">Margin trend</div>
                <div className="mt-2 h-[70px]"><Line pts={[0.4, 0.45, 0.42, 0.5, 0.55, 0.52, 0.6, 0.63, 0.61, 0.68, 0.7, 0.74]} color="#e66c37" /></div>
              </div>
            </div>
          </div>
        </div>
        <aside className="w-[220px] shrink-0 border-l bg-white p-4" style={{ borderColor: "#c8c6c4" }}>
          <div className="font-semibold">Filters</div>
          {["Product category", "Sales channel", "Customer segment", "Salesperson"].map((f) => <div key={f} className="mt-3 border px-3 py-2.5" style={{ borderColor: "#c8c6c4" }}><div className="text-[12.5px] font-semibold">{f}</div><div className="text-[12px]" style={{ color: "#605e5c" }}>is (All)</div></div>)}
        </aside>
      </div>
      <div className="flex h-[34px] shrink-0 items-center gap-1 border-t bg-white px-4 text-[12.5px]" style={{ borderColor: "#c8c6c4" }}>
        {["Overview", "Regions", "Products", "Customers"].map((p, i) => <span key={p} className={`px-3 py-1 ${i === 0 ? "border-b-2 font-semibold" : ""}`} style={i === 0 ? { borderColor: Y } : { color: "#605e5c" }}>{p}</span>)}
      </div>
    </div>
  );
}
