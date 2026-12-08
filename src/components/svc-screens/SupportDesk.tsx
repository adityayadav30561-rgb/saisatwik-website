import { AppShell, Badge, Bars, Card, Kpi, Table, T, type Tone } from "./parts";

const A = "#0891b2";
const TICKETS: [string, string, string, string, Tone, string][] = [
  ["#58214", "Refund not received for order 10478", "Email", "Hind", "warn", "Due in 40 min"],
  ["#58213", "Cannot log in after app update", "Chat", "Arjun", "info", "In progress"],
  ["#58211", "Change delivery address", "Voice", "Sara", "pos", "Resolved"],
  ["#58208", "Invoice copy for VAT", "Email", "Bilal", "pos", "Resolved"],
  ["#58205", "Router keeps disconnecting", "Voice", "Tier 2", "neg", "Escalated"],
  ["#58202", "Wrong item delivered", "Chat", "Arjun", "info", "Replacement booked"],
  ["#58199", "Update billing email", "Email", "Hind", "pos", "Resolved"],
  ["#58196", "Store opening hours Ramadan", "WhatsApp", "Bot → Sara", "pos", "Resolved"],
  ["#58203", "Warranty claim status", "WhatsApp", "Meera", "info", "Waiting on customer"],
];

/** A customer support operations dashboard: SLA, CSAT, channel volume and the live ticket queue. */
export default function SupportDesk() {
  return (
    <AppShell app="Service Desk" accent={A} active={0} crumb="Client: Al Rimal Retail › Live operations" nav={[{ i: "◧", l: "Live operations" }, { i: "▤", l: "Tickets" }, { i: "☎", l: "Voice" }, { i: "✉", l: "Email" }, { i: "◔", l: "Quality" }, { i: "◫", l: "Knowledge base" }]}>
      <div className="flex h-full flex-col gap-5">
        <div className="flex items-center gap-3"><h3 className="text-[24px] font-semibold tracking-tight">Live operations</h3><Badge tone="pos">28 agents online</Badge>
          <span className="ml-auto text-[13px]" style={{ color: T.sub }}>Shift B · 14:00–22:00 GST</span></div>
        <div className="grid grid-cols-5 gap-4">
          <Kpi l="SLA met today" v={96.4} dec={1} unit="%" d="Target 95%" />
          <Kpi l="CSAT (7 days)" v={4.6} dec={1} unit="/ 5" d="▲ 0.2" />
          <Kpi l="First response" v={42} unit="sec" d="Chat · target 60 s" />
          <Kpi l="Avg. handle time" v={5.8} dec={1} unit="min" d="Voice" />
          <Kpi l="In queue" v={17} d="3 near SLA" tone="warn" />
        </div>
        <div className="grid min-h-0 flex-1 grid-cols-[1.5fr_1fr] gap-5">
          <Card title="Ticket queue" right={<span style={{ color: A }}>Open queue</span>}>
            <Table sel={0} cols={[{ h: "Ticket", w: "80px" }, { h: "Subject", w: "1.6fr" }, { h: "Channel", w: "90px" }, { h: "Agent", w: "80px" }, { h: "Status", w: "170px" }]}
              rows={TICKETS.map((t) => [<span key="i" className="font-medium" style={{ color: A }}>{t[0]}</span>, t[1], <span key="c" style={{ color: T.sub }}>{t[2]}</span>, t[3], <Badge key="b" tone={t[4]}>{t[5]}</Badge>])} />
          </Card>
          <div className="flex min-h-0 flex-col gap-5">
            <Card title="Contacts per hour" sub="All channels"><div className="px-5 pb-4"><Bars vals={[42, 58, 71, 66, 80, 92, 77, 64]} color={A} labels={["14", "15", "16", "17", "18", "19", "20", "21"]} h={120} /></div></Card>
            <Card title="Channel mix" className="flex-1">
              <div className="space-y-3 px-5 pb-5">
                {[["Voice", 38], ["Chat", 27], ["Email", 21], ["WhatsApp", 14]].map(([c, v]) => <div data-row key={c} className="grid grid-cols-[80px_1fr_40px] items-center gap-3 text-[13.5px]"><span>{c}</span><div className="h-2.5 rounded-full" style={{ background: T.line }}><div data-grow-x className="h-full rounded-full" style={{ width: `${v}%`, background: A }} /></div><span className="text-right tabular-nums">{v}%</span></div>)}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
