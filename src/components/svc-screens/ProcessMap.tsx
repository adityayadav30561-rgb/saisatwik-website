import { AppShell, Badge, T } from "./parts";

const A = "#ea580c";
const LANES = ["Requester", "Procurement", "Warehouse", "Finance"];
type Box = { lane: number; x: number; t: string; d?: string; kind?: "start" | "end" | "gate"; pain?: string; auto?: boolean };
const BOXES: Box[] = [
  { lane: 0, x: 20, t: "Need", kind: "start" },
  { lane: 0, x: 110, t: "Raise request", d: "Catalogue in app", auto: true },
  { lane: 1, x: 300, t: "Within budget?", kind: "gate" },
  { lane: 1, x: 430, t: "Create PO", d: "Auto from approved request", auto: true },
  { lane: 2, x: 630, t: "Goods receipt", d: "Scan on mobile", auto: true },
  { lane: 3, x: 630, t: "Invoice capture", d: "Today: manual keying", pain: "4.5 days" },
  { lane: 3, x: 830, t: "3-way match", d: "Auto-post if within tolerance", auto: true },
  { lane: 3, x: 1030, t: "Paid", kind: "end" },
];
const LH = 168;
const cx = (b: Box) => b.x + (b.kind === "start" || b.kind === "end" ? 24 : b.kind === "gate" ? 44 : 85);
const cy = (b: Box) => b.lane * LH + LH / 2;

/** To-be process map (procure to pay) in swimlanes, with automation marked and the remaining bottleneck flagged. */
export default function ProcessMap() {
  return (
    <AppShell app="Roadmap" accent={A} active={3} crumb="Al Rimal Group › Processes › Procure to pay (to-be)" nav={[{ i: "◧", l: "Vision & goals" }, { i: "▤", l: "Roadmap" }, { i: "◎", l: "Initiatives" }, { i: "⇄", l: "Process maps" }, { i: "◔", l: "Benefits" }, { i: "⚑", l: "Risks" }]}>
      <div className="flex h-full flex-col gap-5">
        <div className="flex items-center gap-3"><h3 className="text-[24px] font-semibold tracking-tight">Procure to pay · to-be</h3><Badge tone="warn">1 open bottleneck</Badge>
          <span className="ml-auto flex gap-4 text-[13px]" style={{ color: T.sub }}><span>Cycle time 11.2 → 3.5 days</span><span>Touchpoints 14 → 6</span></span></div>
        <div className="relative min-h-0 flex-1 overflow-hidden rounded-[12px] border bg-white" style={{ borderColor: T.line }}>
          {LANES.map((l, i) => (
            <div key={l} className="absolute inset-x-0 flex border-b" style={{ top: i * LH, height: LH, borderColor: T.line }}>
              <span className="flex w-[44px] items-center justify-center border-r text-[12.5px] font-semibold [writing-mode:vertical-rl] rotate-180" style={{ borderColor: T.line, background: T.bg, color: T.sub }}>{l}</span>
            </div>
          ))}
          <svg className="absolute inset-0 h-full w-full" style={{ left: 44 }}>
            <defs><marker id="pm-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#94a3b8" /></marker></defs>
            {[[0, 1], [1, 2], [2, 3], [3, 4], [3, 5], [4, 6], [5, 6], [6, 7]].map(([a, b]) => {
              const A1 = BOXES[a], B1 = BOXES[b]; const x1 = cx(A1), y1 = cy(A1), x2 = cx(B1), y2 = cy(B1);
              return <path data-draw key={`${a}-${b}`} pathLength={1} strokeDasharray={1} d={`M${x1},${y1} L${(x1 + x2) / 2},${y1} L${(x1 + x2) / 2},${y2} L${x2},${y2}`} fill="none" stroke="#94a3b8" strokeWidth={1.6} markerEnd="url(#pm-arr)" />;
            })}
          </svg>
          {BOXES.map((b) => {
            const top = b.lane * LH;
            if (b.kind === "start" || b.kind === "end") return <div data-row key={b.t} className="absolute grid size-12 place-items-center rounded-full text-[11.5px] font-semibold" style={{ left: 44 + b.x, top: top + LH / 2 - 24, border: `${b.kind === "end" ? 4 : 2}px solid ${T.ink}`, background: "#fff" }}>{b.t}</div>;
            if (b.kind === "gate") return <div data-row key={b.t} className="absolute grid size-[88px] place-items-center" style={{ left: 44 + b.x, top: top + LH / 2 - 44 }}><span className="absolute size-[62px] rotate-45 border-2 bg-white" style={{ borderColor: T.ink }} /><span className="relative w-[70px] text-center text-[11.5px] font-semibold leading-tight">{b.t}</span></div>;
            return (
              <div data-row key={b.t} className="absolute w-[170px] rounded-[10px] border-2 bg-white px-3 py-2.5" style={{ left: 44 + b.x, top: top + LH / 2 - 32, borderColor: b.pain ? T.neg : b.auto ? T.pos : T.line }}>
                <div className="text-[13px] font-semibold">{b.t}</div><div className="text-[11.5px]" style={{ color: T.sub }}>{b.d}</div>
                {b.pain && <span className="absolute -right-2 -top-3 rounded-full px-2 py-0.5 text-[11px] font-semibold text-white" style={{ background: T.neg }}>Bottleneck · {b.pain}</span>}
                {b.auto && <span className="absolute -right-2 -top-3 rounded-full px-2 py-0.5 text-[11px] font-semibold text-white" style={{ background: T.pos }}>Automated</span>}
              </div>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
