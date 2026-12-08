import { AppShell, Badge, Card, Kpi, Line, Table, T, type Tone } from "./parts";

const A = "#0891b2";
const AGENTS: [string, number, number, number, Tone, string][] = [
  ["Arjun M.", 142, 61, 14, "pos", "On call"],
  ["Hind A.", 128, 58, 12, "info", "Wrap-up"],
  ["Bilal S.", 131, 49, 9, "pos", "On call"],
  ["Meera P.", 117, 52, 11, "none", "Break"],
  ["Yousef K.", 109, 44, 7, "pos", "On call"],
];

/** An outbound telemarketing campaign: dials, connects, conversions, scripts and agent status. */
export default function Campaign() {
  return (
    <AppShell app="Service Desk" accent={A} active={2} crumb="Client: Al Rimal Telecom › Campaigns › Fibre upgrade (consented leads)" nav={[{ i: "◧", l: "Live operations" }, { i: "▤", l: "Tickets" }, { i: "☎", l: "Campaigns" }, { i: "✉", l: "Email" }, { i: "◔", l: "Quality" }, { i: "◫", l: "Scripts" }]}>
      <div className="flex h-full flex-col gap-5">
        <div className="flex items-center gap-3"><h3 className="text-[24px] font-semibold tracking-tight">Fibre upgrade campaign</h3><Badge tone="pos">Running</Badge><Badge tone="info">Opt-in list · DNC checked</Badge></div>
        <div className="grid grid-cols-4 gap-4">
          <Kpi l="Dials today" v={1874} d="Dialer: progressive" />
          <Kpi l="Right-party contacts" v={812} d="43% contact rate" />
          <Kpi l="Upgrades sold" v={96} d="11.8% of contacts" />
          <Kpi l="QA score" v={92} unit="/ 100" d="Calls sampled: 64" />
        </div>
        <div className="grid min-h-0 flex-1 grid-cols-[1.4fr_1fr] gap-5">
          <Card title="Agents" sub="Today">
            <Table cols={[{ h: "Agent", w: "1fr" }, { h: "Dials", w: "70px", r: true }, { h: "Contacts", w: "80px", r: true }, { h: "Sales", w: "60px", r: true }, { h: "Status", w: "120px" }]}
              rows={AGENTS.map((a) => [<span key="n" className="font-medium">{a[0]}</span>, a[1], a[2], a[3], <Badge key="b" tone={a[4]}>{a[5]}</Badge>])} />
          </Card>
          <div className="flex min-h-0 flex-col gap-5">
            <Card title="Conversions by hour" className="h-[200px]"><div className="flex-1 px-5 pb-4"><Line pts={[0.2, 0.3, 0.45, 0.4, 0.6, 0.72, 0.66, 0.8]} color={A} /></div></Card>
            <Card title="Call script · step 3 of 6" className="flex-1">
              <div className="px-5 pb-5 text-[13.5px] leading-relaxed"><div className="rounded-[10px] p-3" style={{ background: T.bg }}>“Your current plan is 50 Mbps. In your building, fibre at 300 Mbps is available for SAR 20 more per month, with free installation this month. Would you like me to book a technician?”</div>
                <div className="mt-3 flex gap-2 text-[12.5px]">{["Yes → booking", "Price objection", "Call back later"].map((b) => <span key={b} className="rounded-full border px-3 py-1" style={{ borderColor: T.line }}>{b}</span>)}</div></div>
            </Card>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
