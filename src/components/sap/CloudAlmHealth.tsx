import { H, HCard, HStatus, HTable, HorizonShell } from "./parts/Cloud";

const NAV = [{ n: "home", t: "Overview" }, { n: "heart", t: "Health Monitoring" }, { n: "flow", t: "Integration & Exception" }, { n: "list", t: "Job & Automation" }, { n: "chart", t: "Real User Monitoring" }, { n: "bell", t: "Alerts" }];
const SYS: [string, string, "pos" | "crit" | "neg", string][] = [["S4P", "S/4HANA 2023 · production", "pos", "CPU 41% · DB 72%"], ["BTP alrimal-prod", "Integration Suite · CAP apps", "crit", "1 app degraded"], ["SuccessFactors", "Employee Central · Recruiting", "pos", "All services up"], ["BW1", "BW/4HANA · reporting", "pos", "Loads on time"]];

/** SAP Cloud ALM for operations: health of the landscape, alerts and SLA, as an AMS team watches it. */
export default function CloudAlmHealth() {
  return (
    <HorizonShell product="Cloud ALM" nav={NAV} active={1} crumbs="Operations ›" title="Health Monitoring" sub="Scope: Al Rimal production landscape · last 24 h" actions={["Configure", "Create Incident"]}>
      <div className="grid h-full grid-cols-[1fr_340px] gap-4 p-6">
        <div className="flex min-h-0 flex-col gap-4">
          <div className="grid grid-cols-4 gap-3">
            {SYS.map(([s, d, t, m]) => (
              <HCard key={s} className="px-4 py-3.5">
                <div className="flex items-center justify-between"><span className="text-[16px] font-bold">{s}</span><span className="size-3 rounded-full" style={{ background: t === "pos" ? H.pos : t === "crit" ? H.crit : H.neg }} /></div>
                <div className="truncate text-[12.5px]" style={{ color: H.sub }}>{d}</div><div className="mt-2 text-[13px]">{m}</div>
              </HCard>
            ))}
          </div>
          <HCard title="Open alerts" sub="Grouped by root cause" className="min-h-0 flex-1">
            <HTable selected={0} cols={[{ h: "Alert", w: "1.8fr" }, { h: "System", w: "150px" }, { h: "Priority", w: "110px" }, { h: "Since", w: "120px" }, { h: "Owner", w: "130px" }]}
              rows={[
                ["Primavera P6 → PS interface: 6 messages in retry", "BTP alrimal-prod", <HStatus key="p" tone="neg">High</HStatus>, "09:45", "AMS – Integration"],
                ["Job ZPS_SETTLE_MONTHLY cancelled (KD506)", "S4P", <HStatus key="p" tone="neg">High</HStatus>, "Yesterday", "AMS – Finance"],
                ["subcontractor-portal: 1 of 2 instances down", "BTP alrimal-prod", <HStatus key="p" tone="crit">Medium</HStatus>, "08:20", "AMS – BTP"],
                ["Table growth: CDPOS +18% this month", "S4P", <HStatus key="p" tone="crit">Medium</HStatus>, "3 days", "AMS – Basis"],
                ["Certificate expires in 21 days (ZATCA CSID)", "S4P", <HStatus key="p" tone="crit">Medium</HStatus>, "2 days", "AMS – Tax"],
                ["Dialog response time > 1.2 s (MM transactions)", "S4P", <HStatus key="p" tone="info">Low</HStatus>, "1 day", "AMS – Basis"],
              ]} />
          </HCard>
        </div>
        <div className="flex flex-col gap-4">
          <HCard title="Service level" sub="This month">
            <div className="grid grid-cols-2 gap-4 px-4 pb-4">
              {[["P1 response", "100%", "≤ 30 min"], ["P2 resolution", "96%", "≤ 8 h"], ["Tickets closed", "148", "of 161"], ["Availability", "99.96%", "S4P"]].map(([l, v, s]) => <div key={l}><div className="text-[12.5px]" style={{ color: H.sub }}>{l}</div><div className="text-[24px] font-light leading-tight">{v}</div><div className="text-[12px]" style={{ color: H.sub }}>{s}</div></div>)}
            </div>
          </HCard>
          <HCard title="Tickets by area" className="flex-1">
            <div className="space-y-2.5 px-4 pb-4 text-[13px]">
              {[["Finance & Controlling", 38], ["Projects (PS/EPPM)", 31], ["Procurement", 24], ["Integration", 19], ["Basis & Security", 17], ["SuccessFactors", 12]].map(([l, n]) => (
                <div key={l as string} className="grid grid-cols-[1fr_120px_28px] items-center gap-2"><span>{l}</span><span className="h-[8px] rounded-full bg-[#eaecee]"><span data-grow-x className="block h-full rounded-full" style={{ width: `${((n as number) / 38) * 100}%`, background: H.brand }} /></span><span className="text-right tabular">{n}</span></div>
              ))}
            </div>
          </HCard>
        </div>
      </div>
    </HorizonShell>
  );
}
