import { AppShell, Badge, T } from "./parts";

const A = "#7c3aed";
type N = { x: number; y: number; w: number; t: string; s: string; c: string };
const NODES: N[] = [
  { x: 37, y: 266, w: 170, t: "Users", s: "Web · mobile · partners", c: "#334155" },
  { x: 232, y: 266, w: 170, t: "CDN + WAF", s: "Edge, DDoS protection", c: "#0891b2" },
  { x: 437, y: 150, w: 190, t: "Load balancer", s: "Zone-redundant", c: "#2563eb" },
  { x: 437, y: 382, w: 190, t: "API gateway", s: "Auth, rate limits", c: "#2563eb" },
  { x: 651, y: 107, w: 190, t: "App services", s: "Containers · autoscale 3–12", c: A },
  { x: 651, y: 281, w: 190, t: "Integration", s: "Queues → ERP, SAP", c: A },
  { x: 651, y: 455, w: 190, t: "Batch jobs", s: "Scheduled functions", c: A },
  { x: 864, y: 150, w: 190, t: "Database", s: "Managed SQL · HA pair", c: "#059669" },
  { x: 864, y: 382, w: 190, t: "Object storage", s: "Docs, images, backups", c: "#059669" },
];
const LINKS: [number, number][] = [[0, 1], [1, 2], [1, 3], [2, 4], [3, 5], [3, 6], [4, 7], [5, 7], [6, 8], [4, 8]];
const H = 58;
const mid = (n: N, side: "l" | "r") => [side === "l" ? n.x : n.x + n.w, n.y + H / 2] as const;

/** A cloud landing-zone architecture diagram with region, network and the migration status per workload. */
export default function CloudArch() {
  return (
    <AppShell app="Cloud Plan" accent={A} active={1} crumb="Al Rimal Group › Target architecture v2.1" nav={[{ i: "◧", l: "Overview" }, { i: "◈", l: "Architecture" }, { i: "▤", l: "Workloads" }, { i: "⇄", l: "Migration waves" }, { i: "◔", l: "Cost" }, { i: "◎", l: "Security" }]}>
      <div className="flex h-full flex-col gap-5">
        <div className="flex items-center gap-3"><h3 className="text-[24px] font-semibold tracking-tight">Target architecture</h3><Badge tone="pos">Approved by CAB</Badge>
          <span className="ml-auto flex gap-2 text-[13px]">{["Primary region · UAE", "DR region · Bahrain", "RPO 15 min · RTO 2 h"].map((x) => <span key={x} className="rounded-full border bg-white px-3 py-1" style={{ borderColor: T.line }}>{x}</span>)}</span></div>
        <div className="relative min-h-0 flex-1 overflow-hidden rounded-[12px] border bg-white" style={{ borderColor: T.line, backgroundImage: "radial-gradient(#e2e8f0 1px, transparent 1px)", backgroundSize: "20px 20px" }}>
          <div className="absolute left-[420px] top-[40px] h-[520px] w-[680px] rounded-[14px] border-2 border-dashed" style={{ borderColor: "#c4b5fd" }}><span className="absolute -top-3 left-4 bg-white px-2 text-[12.5px] font-medium" style={{ color: A }}>Virtual network · 10.20.0.0/16 · private subnets</span></div>
          <svg className="absolute inset-0 h-full w-full">
            {LINKS.map(([a, b], i) => {
              const [x1, y1] = mid(NODES[a], "r"); const [x2, y2] = mid(NODES[b], "l"); const mx = (x1 + x2) / 2;
              return <path data-draw key={i} pathLength={1} strokeDasharray={1} d={`M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`} fill="none" stroke="#94a3b8" strokeWidth={1.6} />;
            })}
          </svg>
          {NODES.map((n) => (
            <div data-row key={n.t} className="absolute flex items-center gap-3 rounded-[10px] border bg-white px-3 shadow-sm" style={{ left: n.x, top: n.y, width: n.w, height: H, borderColor: T.line }}>
              <span className="h-8 w-1.5 rounded-full" style={{ background: n.c }} />
              <div className="min-w-0"><div className="truncate text-[13.5px] font-semibold">{n.t}</div><div className="truncate text-[11.5px]" style={{ color: T.sub }}>{n.s}</div></div>
            </div>
          ))}
          <div className="absolute bottom-5 left-5 right-5 grid grid-cols-4 gap-3">
            {[["Identity", "SSO with Entra ID / Okta, MFA"], ["Monitoring", "Logs, metrics, alerts to on-call"], ["Backup", "Daily, 35-day retention, DR copy"], ["Cost guardrails", "Budgets and tagging per workload"]].map(([t, s]) => (
              <div data-row key={t} className="rounded-[10px] px-4 py-3" style={{ background: T.bg }}><div className="text-[13px] font-semibold">{t}</div><div className="text-[12px]" style={{ color: T.sub }}>{s}</div></div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
