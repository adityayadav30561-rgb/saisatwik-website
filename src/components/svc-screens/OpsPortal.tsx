import { AppShell, Badge, Card, Kpi, Line, Table, T, type Tone } from "./parts";

const A = "#2563eb";
const JOBS: [string, string, string, string, Tone, string][] = [
  ["JOB-48211", "Chiller service · Tower B", "Riyadh · Olaya", "Faisal A.", "info", "En route · 12 min"],
  ["JOB-48207", "Generator inspection", "Jeddah · Al Hamra", "Imran K.", "pos", "Completed"],
  ["JOB-48205", "Fire pump test", "Dammam · Port", "Yousef S.", "warn", "Parts awaited"],
  ["JOB-48199", "HVAC filter change", "Riyadh · KAFD", "Ali R.", "pos", "Completed"],
  ["JOB-48196", "Lift breakdown", "Riyadh · Malqa", "Unassigned", "neg", "SLA risk · 38 min"],
  ["JOB-48190", "Water tank cleaning", "Khobar · Corniche", "Sameer P.", "info", "On site"],
  ["JOB-48188", "BMS sensor fault", "Riyadh · Olaya", "Faisal A.", "pos", "Completed"],
  ["JOB-48185", "Pump vibration check", "Jubail · Industrial", "Rashid N.", "warn", "Awaiting access"],
  ["JOB-48181", "Emergency lighting test", "Jeddah · Corniche", "Imran K.", "pos", "Completed"],
];
const DOTS = [[22, 30, "pos"], [36, 52, "info"], [48, 40, "neg"], [58, 66, "pos"], [70, 34, "info"], [30, 72, "warn"], [80, 58, "pos"], [64, 22, "pos"]] as const;
const C: Record<string, string> = { pos: T.pos, info: A, neg: T.neg, warn: T.warn };

/** A custom field-service web app: dispatch board, live map and SLA tracking. */
export default function OpsPortal() {
  return (
    <AppShell app="FieldOps" accent={A} active={1} crumb="Operations › Dispatch board" nav={[{ i: "◧", l: "Overview" }, { i: "▤", l: "Dispatch board" }, { i: "◎", l: "Technicians" }, { i: "▣", l: "Assets" }, { i: "◫", l: "Contracts" }, { i: "◔", l: "Reports" }]}>
      <div className="flex h-full flex-col gap-5">
        <div className="flex items-center gap-3"><h3 className="text-[24px] font-semibold tracking-tight">Dispatch board</h3><Badge tone="pos">Live</Badge>
          <span className="ml-auto rounded-[8px] px-4 py-2 text-[13.5px] font-medium text-white" style={{ background: A }}>+ New job</span></div>
        <div className="grid grid-cols-4 gap-4">
          <Kpi l="Open jobs" v={86} d="12 due in the next hour" tone="warn" />
          <Kpi l="First-time fix" v={91.4} dec={1} unit="%" d="▲ 3.2 pts vs last month" />
          <Kpi l="SLA met (30 days)" v={97.2} dec={1} unit="%" d="▲ 1.1 pts" />
          <Kpi l="Technicians on shift" v={42} d="6 available now" />
        </div>
        <div className="grid min-h-0 flex-1 grid-cols-[1.45fr_1fr] gap-5">
          <Card title="Today's jobs" sub="Riyadh, Jeddah, Eastern Province" right={<span style={{ color: A }}>View all</span>}>
            <Table sel={0} cols={[{ h: "Job", w: "100px" }, { h: "Work", w: "1.3fr" }, { h: "Site", w: "1fr" }, { h: "Technician", w: "110px" }, { h: "Status", w: "160px" }]}
              rows={JOBS.map((j) => [<span key="a" className="font-medium" style={{ color: A }}>{j[0]}</span>, j[1], <span key="s" style={{ color: T.sub }}>{j[2]}</span>, j[3], <Badge key="b" tone={j[4]}>{j[5]}</Badge>])} />
          </Card>
          <div className="flex min-h-0 flex-col gap-5">
            <Card title="Live map" sub="42 technicians" className="flex-1">
              <div className="relative mx-5 mb-5 flex-1 overflow-hidden rounded-[10px]" style={{ background: "#eef2f7" }}>
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
                  {[15, 35, 55, 75].map((y) => <path key={y} d={`M0,${y} C30,${y - 8} 60,${y + 10} 100,${y - 4}`} stroke="#d5dde8" strokeWidth={1.2} fill="none" vectorEffect="non-scaling-stroke" />)}
                  {[20, 50, 78].map((x) => <path key={x} d={`M${x},0 C${x + 6},40 ${x - 6},60 ${x + 4},100`} stroke="#d5dde8" strokeWidth={1.2} fill="none" vectorEffect="non-scaling-stroke" />)}
                </svg>
                {DOTS.map(([x, y, t], i) => <span data-row key={i} className="absolute size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full ring-4 ring-white" style={{ left: `${x}%`, top: `${y}%`, background: C[t] }} />)}
              </div>
            </Card>
            <Card title="Jobs closed per hour" className="h-[170px]"><div className="flex-1 px-5 pb-4"><Line pts={[0.2, 0.35, 0.3, 0.55, 0.62, 0.5, 0.74, 0.7, 0.86]} color={A} /></div></Card>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
