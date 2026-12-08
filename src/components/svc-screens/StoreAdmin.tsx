import { AppShell, Badge, Card, Kpi, Line, Table, T, type Tone } from "./parts";

const A = "#0d9488";
const ORDERS: [string, string, string, string, Tone, string][] = [
  ["#10482", "Noura S.", "Riyadh", "SAR 1,240", "pos", "Paid · Mada"],
  ["#10481", "Ahmed K.", "Dubai", "AED 860", "info", "Packed"],
  ["#10480", "Fatima R.", "Jeddah", "SAR 395", "warn", "Cash on delivery"],
  ["#10479", "Omar H.", "Doha", "QAR 1,105", "pos", "Delivered"],
  ["#10478", "Layla M.", "Riyadh", "SAR 2,050", "neg", "Return requested"],
];
const TOP = [["Oud gift set", "#7c2d12", 412], ["Arabic coffee kit", "#a16207", 365], ["Linen thobe", "#334155", 298], ["Date selection box", "#713f12", 251]] as const;

/** A custom e-commerce back office: sales, orders, funnel and best sellers. */
export default function StoreAdmin() {
  return (
    <AppShell app="Souq Admin" accent={A} active={0} crumb="Store › Dashboard" nav={[{ i: "◧", l: "Dashboard" }, { i: "▤", l: "Orders" }, { i: "▣", l: "Products" }, { i: "◎", l: "Customers" }, { i: "%", l: "Promotions" }, { i: "◔", l: "Analytics" }]}>
      <div className="flex h-full flex-col gap-5">
        <div className="flex items-center gap-3"><h3 className="text-[24px] font-semibold tracking-tight">Today</h3><span style={{ color: T.sub }}>Tue 8 Dec · all storefronts</span>
          <span className="ml-auto flex gap-2 text-[13px]">{["Web", "iOS", "Android"].map((x) => <span key={x} className="rounded-full border px-3 py-1" style={{ borderColor: T.line }}>{x}</span>)}</span></div>
        <div className="grid grid-cols-4 gap-4">
          <Kpi l="Revenue" v={184.3} dec={1} unit="K SAR" d="▲ 18% vs last Tuesday" />
          <Kpi l="Orders" v={642} d="▲ 9%" />
          <Kpi l="Conversion" v={3.8} dec={1} unit="%" d="▲ 0.4 pts" />
          <Kpi l="Avg. order" v={287} unit="SAR" d="▼ 2%" tone="neg" />
        </div>
        <div className="grid min-h-0 flex-1 grid-cols-[1.4fr_1fr] gap-5">
          <div className="flex min-h-0 flex-col gap-5">
            <Card title="Revenue by hour" sub="Today vs last Tuesday" className="h-[230px]"><div className="relative flex-1 px-5 pb-4"><div className="absolute inset-x-5 bottom-4 top-0"><Line pts={[0.05, 0.08, 0.15, 0.3, 0.42, 0.38, 0.55, 0.68, 0.62, 0.8, 0.88]} color={A} /></div><div className="absolute inset-x-5 bottom-4 top-0"><Line pts={[0.04, 0.07, 0.12, 0.22, 0.3, 0.33, 0.4, 0.5, 0.52, 0.6, 0.66]} color="#94a3b8" fill={false} /></div></div></Card>
            <Card title="Latest orders" className="min-h-0 flex-1">
              <Table cols={[{ h: "Order", w: "80px" }, { h: "Customer", w: "1fr" }, { h: "City", w: "90px" }, { h: "Total", w: "100px", r: true }, { h: "Status", w: "160px" }]}
                rows={ORDERS.map((o) => [<span key="o" className="font-medium" style={{ color: A }}>{o[0]}</span>, o[1], <span key="c" style={{ color: T.sub }}>{o[2]}</span>, o[3], <Badge key="b" tone={o[4]}>{o[5]}</Badge>])} />
            </Card>
          </div>
          <div className="flex min-h-0 flex-col gap-5">
            <Card title="Checkout funnel">
              <div className="space-y-3 px-5 pb-5">
                {[["Sessions", 16900, 100], ["Product views", 9120, 54], ["Added to cart", 2380, 14], ["Checkout", 1010, 6], ["Paid", 642, 3.8]].map(([l, n, p]) => (
                  <div key={l as string} data-row><div className="flex justify-between text-[13px]"><span>{l}</span><span className="tabular-nums" style={{ color: T.sub }}>{(n as number).toLocaleString("en-IN")}</span></div>
                    <div className="mt-1 h-2.5 rounded-full" style={{ background: T.line }}><div data-grow-x className="h-full rounded-full" style={{ width: `${p}%`, background: A }} /></div></div>
                ))}
              </div>
            </Card>
            <Card title="Best sellers" className="min-h-0 flex-1">
              <div className="space-y-3 px-5 pb-5">
                {TOP.map(([n, c, q]) => <div data-row key={n} className="flex items-center gap-3"><span className="size-10 rounded-[8px]" style={{ background: `linear-gradient(135deg, ${c}, ${c}99)` }} /><span className="flex-1 font-medium">{n}</span><span className="tabular-nums" style={{ color: T.sub }}>{q} sold</span></div>)}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
