import { H, HCard, HStatus, HTable, SfShell } from "./parts/Cloud";

const STAGES: [string, number][] = [["Applied", 64], ["Screened", 22], ["Technical interview", 9], ["Panel interview", 4], ["Offer", 2], ["Hired", 0]];
const C: [string, string, string, number, string, "pos" | "crit" | "info" | "none"][] = [
  ["Omar Al-Mutairi", "Saudi Arabia", "Panel interview", 92, "8 yrs · Primavera P6, SAP PS", "pos"],
  ["Priya Nair", "India", "Offer", 89, "10 yrs · SAP PS/EPPM, rail depots", "pos"],
  ["Abdullah Al-Qahtani", "Saudi Arabia", "Technical interview", 84, "6 yrs · EVM, metro projects", "info"],
  ["Hassan Raza", "Pakistan", "Technical interview", 81, "9 yrs · scheduling, claims", "info"],
  ["Nora Al-Shammari", "Saudi Arabia", "Screened", 78, "4 yrs · cost control, SAP CO", "none"],
  ["Mohammed Ismail", "Egypt", "Screened", 74, "7 yrs · infrastructure planning", "none"],
  ["Sara Al-Dossary", "Saudi Arabia", "Applied", 71, "3 yrs · PMO reporting", "none"],
];

/** SuccessFactors Recruiting: job requisition with stage funnel and candidate list, Saudi-national flag for Nitaqat. */
export default function SfRecruiting() {
  return (
    <SfShell module="Recruiting">
      <div className="flex h-full flex-col">
        <div className="shrink-0 bg-white px-8 pb-4 pt-5 shadow-[0_1px_0_rgba(34,53,72,.12)]">
          <div className="text-[13px]" style={{ color: H.brand }}>Job Requisitions › REQ-2026-0418</div>
          <div className="mt-1 flex items-center gap-4"><div className="text-[24px] font-bold">Senior Planning Engineer – Rail Depot</div><HStatus tone="pos">Open · Approved</HStatus>
            <span className="ml-auto flex gap-2">{["Forward to Hiring Manager", "Move Candidates"].map((a, i) => <span key={a} className={`rounded-[8px] px-3.5 py-[7px] ${i ? "border" : "text-white"}`} style={i ? { borderColor: "#bcc3ca", color: H.brand } : { background: H.brand }}>{a}</span>)}</span>
          </div>
          <div className="mt-1 text-[14px]" style={{ color: H.sub }}>Riyadh · Projects (PMO) · 2 openings · Posted 12.11.2026 on career site and 3 job boards · Hiring manager: Faisal Al-Harbi</div>
        </div>
        <div className="grid min-h-0 flex-1 grid-cols-[1fr_300px] gap-4 p-6">
          <div className="flex min-h-0 flex-col gap-4">
            <div className="grid grid-cols-6 gap-2">
              {STAGES.map(([s, n], i) => (
                <div key={s} className={`rounded-[10px] px-3 py-3 ${i === 3 ? "bg-[#ebf8ff] ring-2" : "bg-white shadow-[0_0_2px_rgba(34,53,72,.2)]"}`} style={i === 3 ? { ["--tw-ring-color" as string]: H.brand } : undefined}>
                  <div className="truncate text-[12.5px]" style={{ color: H.sub }}>{s}</div><div data-count={n} className="mt-1 text-[28px] font-light tabular leading-none">{n}</div>
                </div>
              ))}
            </div>
            <HCard className="min-h-0 flex-1">
              <HTable selected={1} cols={[{ h: "Candidate", w: "1.2fr" }, { h: "Nationality", w: "130px" }, { h: "Stage", w: "170px" }, { h: "Match", w: "90px", align: "r" }, { h: "Highlights", w: "1.4fr" }]}
                rows={C.map((c) => [<span key="n" className="font-semibold" style={{ color: H.brand }}>{c[0]}</span>, c[1], <HStatus key="s" tone={c[5]}>{c[2]}</HStatus>, `${c[3]}%`, <span key="h" style={{ color: H.sub }}>{c[4]}</span>])} />
            </HCard>
          </div>
          <div className="flex flex-col gap-4">
            <HCard title="Nitaqat impact" sub="Construction · large entity">
              <div className="px-4 pb-4 text-[13.5px]">
                <div className="flex justify-between py-1"><span style={{ color: H.sub }}>Current Saudization</span><span className="font-bold">38.6%</span></div>
                <div className="flex justify-between py-1"><span style={{ color: H.sub }}>If 1 Saudi hire</span><span className="font-bold" style={{ color: H.pos }}>38.7%</span></div>
                <div className="flex justify-between py-1"><span style={{ color: H.sub }}>Band</span><span className="font-bold" style={{ color: H.pos }}>Platinum</span></div>
              </div>
            </HCard>
            <HCard title="Interview schedule">
              <div className="space-y-2.5 px-4 pb-4 text-[13.5px]">
                {[["Sun 13 Dec · 10:00", "Omar Al-Mutairi · Panel"], ["Sun 13 Dec · 13:30", "Hassan Raza · Technical"], ["Mon 14 Dec · 11:00", "Abdullah Al-Qahtani · Technical"]].map(([d, n]) => <div key={d}><div className="font-semibold">{d}</div><div style={{ color: H.sub }}>{n}</div></div>)}
              </div>
            </HCard>
          </div>
        </div>
      </div>
    </SfShell>
  );
}
