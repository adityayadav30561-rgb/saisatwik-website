import { AppShell, Avatar, Badge, T } from "./parts";

const A = "#db2777";
type C = { n: string; r: string; x: string; c: string; tag?: string };
const COLS: { t: string; n: number; items: C[] }[] = [
  { t: "Sourced", n: 46, items: [{ n: "Vikram Rao", r: "SAP FICO · 9 yrs", x: "Hyderabad · 30 days", c: "#2563eb" }, { n: "Ayesha Siddiqui", r: "SAP FICO · 7 yrs", x: "Riyadh · immediate", c: "#059669" }, { n: "Rohit Jain", r: "SAP FICO · 6 yrs", x: "Pune · 60 days", c: "#d97706" }] },
  { t: "Screened", n: 14, items: [{ n: "Khalid Al-Harbi", r: "SAP FICO · 8 yrs", x: "Riyadh · Saudi national", c: "#7c3aed", tag: "S/4 certified" }, { n: "Deepa Menon", r: "SAP FICO · 11 yrs", x: "Dubai · 30 days", c: "#0891b2" }] },
  { t: "Client interview", n: 5, items: [{ n: "Sameer Qureshi", r: "SAP FICO · 10 yrs", x: "Jeddah · 15 days", c: "#db2777", tag: "Round 2 Sun" }, { n: "Ananya Gupta", r: "SAP FICO · 8 yrs", x: "Bengaluru · 30 days", c: "#2563eb" }] },
  { t: "Offer", n: 2, items: [{ n: "Faisal Al-Otaibi", r: "SAP FICO · 9 yrs", x: "Riyadh · immediate", c: "#059669", tag: "Offer accepted" }] },
  { t: "Joined", n: 1, items: [{ n: "Mohammed Ilyas", r: "SAP FICO · 12 yrs", x: "Riyadh · started 1 Dec", c: "#334155" }] },
];

/** A recruitment pipeline for one client requisition: kanban stages with candidate cards and time to fill. */
export default function HiringPipeline() {
  return (
    <AppShell app="Talent" accent={A} active={1} crumb="Client: Al Rimal Group › REQ-1182 · SAP FICO Consultant × 3" nav={[{ i: "◧", l: "Requisitions" }, { i: "▤", l: "Pipeline" }, { i: "◎", l: "Candidates" }, { i: "✉", l: "Interviews" }, { i: "◔", l: "Reports" }, { i: "◫", l: "Onboarding" }]}>
      <div className="flex h-full flex-col gap-5">
        <div className="flex items-center gap-3"><h3 className="text-[24px] font-semibold tracking-tight">SAP FICO Consultant</h3><Badge tone="info">3 positions · contract 12 months</Badge>
          <span className="ml-auto flex gap-5 text-[13px]" style={{ color: T.sub }}><span>Opened 16 Nov</span><span>First shortlist in 4 days</span><span>Filled 1 of 3</span></span></div>
        <div className="grid min-h-0 flex-1 grid-cols-5 gap-4">
          {COLS.map((col) => (
            <div key={col.t} className="flex min-h-0 flex-col rounded-[12px] p-3" style={{ background: "#f1f5f9" }}>
              <div className="flex items-center px-1 pb-3"><span className="font-semibold">{col.t}</span><span className="ml-2 rounded-full bg-white px-2 text-[12px]" style={{ color: T.sub }}>{col.n}</span></div>
              <div className="space-y-3">
                {col.items.map((c) => (
                  <div data-row key={c.n} className="rounded-[10px] border bg-white p-3.5" style={{ borderColor: T.line }}>
                    <div className="flex items-center gap-2.5"><Avatar n={c.n} c={c.c} /><div className="min-w-0"><div className="truncate font-semibold">{c.n}</div><div className="truncate text-[12.5px]" style={{ color: T.sub }}>{c.r}</div></div></div>
                    <div className="mt-2.5 text-[12.5px]" style={{ color: T.sub }}>{c.x}</div>
                    {c.tag && <div className="mt-2"><Badge tone={c.tag.includes("accepted") ? "pos" : "info"}>{c.tag}</Badge></div>}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
