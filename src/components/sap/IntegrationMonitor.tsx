import { H, HCard, HStatus, HTable, HorizonShell } from "./parts/Cloud";

const NAV = [{ n: "home", t: "Home" }, { n: "flow", t: "Design" }, { n: "list", t: "Test" }, { n: "chart", t: "Monitor" }, { n: "gear", t: "Settings" }];
const M: [string, "pos" | "neg" | "crit", string, string, string][] = [
  ["S4 → ZATCA e-invoice clearance (DRC)", "pos", "08.12.2026 10:14:06", "1.9 s", "INV 90001842"],
  ["SuccessFactors → S4 employee replication", "pos", "08.12.2026 10:12:40", "4.2 s", "12 employees"],
  ["Bank statement import (MT940) – SNB", "pos", "08.12.2026 10:05:00", "2.6 s", "Acct 4471…09"],
  ["Subcontractor portal → S4 service entry sheet", "neg", "08.12.2026 10:02:51", "0.8 s", "SES 1000004412"],
  ["S4 → ZATCA e-invoice clearance (DRC)", "pos", "08.12.2026 09:58:22", "2.1 s", "INV 90001841"],
  ["Primavera P6 → S4 PS progress update", "crit", "08.12.2026 09:45:10", "31.0 s", "RMD-2601 (retry 2/5)"],
  ["S4 → supplier PO confirmation (EDI)", "pos", "08.12.2026 09:40:33", "1.2 s", "PO 4500018832"],
  ["Site inspections app → S4 quality notification", "pos", "08.12.2026 09:31:07", "0.9 s", "QN 200004118"],
  ["S4 → ZATCA e-invoice reporting (simplified)", "pos", "08.12.2026 09:30:00", "3.4 s", "Batch 118 invoices"],
];

/** Integration Suite: Monitor Message Processing, list and message detail. */
export default function IntegrationMonitor() {
  return (
    <HorizonShell product="Integration Suite" nav={NAV} active={3} crumbs="Monitor › Integrations and APIs ›" title="Monitor Message Processing" sub="Past hour · All artifacts · Tenant alrimal-prod" actions={["Retry", "Download Log"]}>
      <div className="grid h-full grid-cols-[1fr_380px] gap-4 p-6">
        <HCard>
          <div className="flex gap-3 px-4 pb-1 pt-4">{[["All", 214], ["Completed", 205], ["Retry", 6], ["Failed", 3]].map(([l, n], i) => <span key={l} className={`rounded-[8px] px-3 py-1.5 text-[13.5px] ${i === 0 ? "bg-[#ebf8ff] font-bold" : ""}`} style={{ color: i === 3 ? H.neg : i === 2 ? H.crit : i === 1 ? H.pos : H.brand }}>{l} ({n})</span>)}</div>
          <HTable selected={3} cols={[{ h: "Artifact", w: "1.7fr" }, { h: "Status", w: "120px" }, { h: "Last Updated", w: "170px" }, { h: "Duration", w: "90px", align: "r" }, { h: "Business key", w: "1fr" }]}
            rows={M.map((m) => [m[0], <HStatus key="s" tone={m[1]}>{m[1] === "pos" ? "Completed" : m[1] === "neg" ? "Failed" : "Retry"}</HStatus>, <span key="t" className="tabular">{m[2]}</span>, m[3], <span key="k" style={{ color: H.sub }}>{m[4]}</span>])} />
        </HCard>
        <HCard title="Subcontractor portal → S4 service entry sheet" sub="Failed · 08.12.2026 10:02:51">
          <div className="px-4 pb-4 text-[13.5px]">
            <div className="rounded-[8px] bg-[#ffeaf4] px-3 py-2.5" style={{ color: H.neg }}>HTTP 400 from S4P: Purchase order item 4500018790/00020 is blocked for posting (ME 080)</div>
            <div className="mt-4 font-bold">Processing steps</div>
            {[["Start", "pos"], ["Map portal JSON → SES (A2X)", "pos"], ["Get PO item via OData", "pos"], ["Post service entry sheet", "neg"], ["Notify subcontractor", "none"]].map(([s, t]) => (
              <div data-row key={s} className="flex items-center gap-2.5 border-b py-2" style={{ borderColor: "#eaecee" }}><span className="size-2.5 rounded-full" style={{ background: t === "pos" ? H.pos : t === "neg" ? H.neg : "#bcc3ca" }} />{s}</div>
            ))}
            <div className="mt-4 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5"><span style={{ color: H.sub }}>Message ID</span><span className="truncate font-mono text-[12px]">AGfR3k2…Q8w</span><span style={{ color: H.sub }}>Sender</span><span>subcontractor-portal</span><span style={{ color: H.sub }}>Receiver</span><span>S4P (via Cloud Connector)</span></div>
          </div>
        </HCard>
      </div>
    </HorizonShell>
  );
}
