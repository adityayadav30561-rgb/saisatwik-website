import { AppShell, Badge, T } from "./parts";

const A = "#ea580c";
const Q = ["Q1 2027", "Q2 2027", "Q3 2027", "Q4 2027", "Q1 2028", "Q2 2028"];
const LANES: { l: string; c: string; items: [string, number, number, string?][] }[] = [
  { l: "Customer", c: "#2563eb", items: [["Customer portal & self-service", 0, 2], ["Mobile app for field sales", 2, 4], ["Loyalty programme", 4, 6]] },
  { l: "Operations", c: "#059669", items: [["Procure-to-pay redesign", 0, 2, "Quick win"], ["Warehouse scanning", 1, 3], ["Planning & forecasting", 3, 6]] },
  { l: "Technology", c: A, items: [["ERP upgrade", 0, 3], ["Integration platform", 2, 4], ["Cloud move: legacy apps", 3, 5]] },
  { l: "Data", c: "#7c3aed", items: [["Data governance", 0, 1], ["Management dashboards", 1, 3], ["Forecasting models", 4, 6]] },
  { l: "People", c: "#db2777", items: [["Change network & champions", 0, 6], ["Training academy", 2, 5]] },
];

/** A digital transformation roadmap: initiatives by lane across six quarters, with value and dependencies. */
export default function Roadmap() {
  return (
    <AppShell app="Roadmap" accent={A} active={1} crumb="Al Rimal Group › Transformation roadmap 2027–28" nav={[{ i: "◧", l: "Vision & goals" }, { i: "▤", l: "Roadmap" }, { i: "◎", l: "Initiatives" }, { i: "◔", l: "Benefits" }, { i: "⚑", l: "Risks" }, { i: "◫", l: "Governance" }]}>
      <div className="flex h-full flex-col gap-5">
        <div className="flex items-center gap-3"><h3 className="text-[24px] font-semibold tracking-tight">Roadmap 2027–28</h3><Badge tone="info">Draft for steering committee</Badge>
          <span className="ml-auto flex gap-4 text-[13px]" style={{ color: T.sub }}><span>14 initiatives</span><span>SAR 18.4 M budget</span><span>Payback 26 months</span></span></div>
        <div className="min-h-0 flex-1 overflow-hidden rounded-[12px] border bg-white" style={{ borderColor: T.line }}>
          <div className="grid grid-cols-[150px_repeat(6,1fr)] border-b text-[12.5px] font-medium" style={{ borderColor: T.line, color: T.sub, background: T.bg }}>
            <span className="px-5 py-3">Lane</span>{Q.map((q) => <span key={q} className="border-l px-4 py-3" style={{ borderColor: T.line }}>{q}</span>)}
          </div>
          {LANES.map((ln) => (
            <div key={ln.l} className="relative grid grid-cols-[150px_repeat(6,1fr)] border-b" style={{ borderColor: T.line, height: `${ln.items.length * 46 + 20}px` }}>
              <span className="flex items-start gap-2 px-5 py-4 font-semibold"><span className="mt-1 size-2.5 rounded-full" style={{ background: ln.c }} />{ln.l}</span>
              {Q.map((q) => <span key={q} className="border-l" style={{ borderColor: T.line }} />)}
              {ln.items.map(([t, s, e, tag], i) => (
                <div key={t} className="absolute" style={{ top: 12 + i * 46, left: `calc(150px + (100% - 150px) * ${s / 6} + 6px)`, width: `calc((100% - 150px) * ${(e - s) / 6} - 12px)` }}>
                  <div data-grow-x className="flex h-[36px] items-center gap-2 rounded-[8px] px-3 text-[13px] font-medium" style={{ background: `${ln.c}18`, color: ln.c, boxShadow: `inset 3px 0 0 ${ln.c}` }}>
                    <span className="truncate">{t}</span>{tag && <span className="ml-auto rounded-full bg-white px-2 py-0.5 text-[11px]">{tag}</span>}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
