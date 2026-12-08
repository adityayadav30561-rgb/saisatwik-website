import { AppShell, Badge, Card, Kpi, Meter, Table, T, type Tone } from "./parts";

const A = "#7c3aed";
const APPS: [string, string, string, string, number, Tone, string][] = [
  ["Customer portal", ".NET 6 → .NET 8", "Wave 1", "App service", 100, "pos", "Live"],
  ["Payroll interface", "Java 8 → Java 21", "Wave 1", "Containers", 100, "pos", "Live"],
  ["Document archive", "SQL 2014 → managed SQL", "Wave 2", "PaaS DB", 82, "info", "UAT"],
  ["Field service app", "Node 14 → Node 22", "Wave 2", "Containers", 64, "info", "Testing"],
  ["Reporting server", "SSRS → Power BI", "Wave 3", "SaaS", 30, "warn", "Build"],
  ["HR self-service", "PHP 7.2 → PHP 8.3", "Wave 2", "App service", 70, "info", "Testing"],
  ["Vendor portal", "Angular 8 → Angular 18", "Wave 2", "App service", 55, "info", "Build"],
  ["Fleet tracking API", "VM → containers", "Wave 3", "Containers", 20, "warn", "Build"],
  ["Legacy FTP jobs", "Cron → functions", "Wave 3", "Serverless", 12, "none", "Planned"],
];

/** Cloud application upgrade programme: waves, version moves, test progress and cutover dates. */
export default function UpgradePlan() {
  return (
    <AppShell app="Cloud Plan" accent={A} active={3} crumb="Al Rimal Group › Application upgrade programme" nav={[{ i: "◧", l: "Overview" }, { i: "◈", l: "Architecture" }, { i: "▤", l: "Workloads" }, { i: "⇄", l: "Migration waves" }, { i: "◔", l: "Cost" }, { i: "◎", l: "Security" }]}>
      <div className="flex h-full flex-col gap-5">
        <div className="flex items-center gap-3"><h3 className="text-[24px] font-semibold tracking-tight">Upgrade waves</h3><Badge tone="info">Wave 2 in progress</Badge></div>
        <div className="grid grid-cols-4 gap-4">
          <Kpi l="Applications in scope" v={24} d="14 upgraded" />
          <Kpi l="Unsupported runtimes left" v={6} d="▼ from 19" />
          <Kpi l="Regression tests passed" v={96.8} dec={1} unit="%" d="1,212 of 1,252" />
          <Kpi l="Hosting cost change" v={-27} unit="%" d="vs on-premise baseline" />
        </div>
        <div className="grid min-h-0 flex-1 grid-cols-[1.6fr_1fr] gap-5">
          <Card title="Applications" sub="Wave plan">
            <Table sel={2} cols={[{ h: "Application", w: "1.1fr" }, { h: "Upgrade", w: "1.3fr" }, { h: "Wave", w: "70px" }, { h: "Target", w: "110px" }, { h: "Progress", w: "120px" }, { h: "Status", w: "100px" }]}
              rows={APPS.map((a) => [<span key="n" className="font-medium">{a[0]}</span>, <span key="u" style={{ color: T.sub }}>{a[1]}</span>, a[2], a[3], <Meter key="m" v={a[4]} color={A} />, <Badge key="b" tone={a[5]}>{a[6]}</Badge>])} />
          </Card>
          <Card title="Cutover calendar">
            <div className="space-y-3 px-5 pb-5">
              {[["Fri 11 Dec · 22:00", "Document archive", "Freeze, final sync, DNS switch"], ["Fri 18 Dec · 22:00", "Field service app", "Blue/green release"], ["Thu 14 Jan", "Reporting server", "Parallel run starts"], ["Thu 28 Jan", "Legacy FTP jobs", "Decommission servers"]].map(([d, a, s]) => (
                <div data-row key={a} className="rounded-[10px] border px-4 py-3" style={{ borderColor: T.line }}><div className="text-[12.5px] font-medium" style={{ color: A }}>{d}</div><div className="font-semibold">{a}</div><div className="text-[12.5px]" style={{ color: T.sub }}>{s}</div></div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
