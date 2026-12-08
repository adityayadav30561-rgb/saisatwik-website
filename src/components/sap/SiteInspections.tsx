import FioriShell, { Card, Status } from "./FioriShell";
import { ObjectHeader } from "./parts/Fiori";

const CHECK: [string, "pos" | "neg" | "crit"][] = [
  ["Bolt torque – connections grid C/4–C/9", "pos"], ["Base plate grout complete", "pos"], ["Column plumbness within 1:600", "pos"],
  ["Secondary steel – purlin cleats", "crit"], ["Fire protection primer DFT ≥ 75 µm", "neg"], ["Temporary bracing removed per sequence", "pos"],
  ["Edge protection & harness anchor points", "pos"], ["Crane exclusion zone signage", "pos"],
];

/** BTP extension: a custom "Site Inspections" app (CAP + Fiori elements) running inside the customer's launchpad. */
export default function SiteInspections() {
  return (
    <FioriShell title="Site Inspections">
      <div className="flex h-full flex-col">
        <ObjectHeader title="Inspection INS-26-1187 · Steel erection bays 1–6" sub="Riyadh Metro Depot · WBS RMD-2601-03 · Inspector: Rahul Krishnan · 08.12.2026 09:12"
          actions={["Create Quality Notification", "Edit", "PDF"]}
          attrs={[["Location", "24.7743° N, 46.8611° E (GPS)"], ["Subcontractor", "Jubail Steel Fabricators"], ["Synced to S/4HANA", <span key="s" className="text-[#2b7d2b]">QN 200004118</span>]]}
          kpis={[{ l: "Checks", v: "34" }, { l: "Passed", v: "31", tone: "pos" }, { l: "Non-conformances", v: "2", tone: "neg" }, { l: "Photos", v: "18" }]}
          anchors={["Checklist", "Photos", "Non-conformances", "Sign-off"]} />
        <div className="grid min-h-0 flex-1 grid-cols-[1.15fr_1fr] gap-4 bg-[#f7f7f7] p-5">
          <Card title="Checklist" sub="Template STEEL-ERECT-03 · 34 items">
            {CHECK.map(([t, s]) => (
              <div data-row key={t} className={`flex items-center justify-between border-b border-[#eee] px-4 py-[9px] text-[14px] ${s === "neg" ? "bg-[#fff1f0]" : ""}`}><span>{t}</span><Status tone={s}>{s === "pos" ? "Pass" : s === "neg" ? "Fail" : "Observation"}</Status></div>
            ))}
          </Card>
          <div className="flex min-h-0 flex-col gap-4">
            <Card title="Photos" sub="18 · geotagged">
              <div className="grid grid-cols-4 gap-2 p-4">
                {["#8a8f98", "#9aa3ad", "#6f7782", "#a3a9b0", "#7d858f", "#959ca6", "#858c95", "#aab0b6"].map((c, i) => (
                  <div key={i} className="relative aspect-[4/3] overflow-hidden rounded-[2px]" style={{ background: `linear-gradient(160deg, ${c}, #4d545c)` }}>
                    <svg viewBox="0 0 40 30" className="absolute inset-0 size-full opacity-60"><path d={`M0 ${22 - (i % 3) * 3} L12 ${12 + (i % 2) * 4} L22 18 L30 ${8 + (i % 4)} L40 14 L40 30 L0 30Z`} fill="#3c4249" /><path d="M6 4v22M14 4v22M22 4v22M30 4v22M2 8h36" stroke="#c7ccd1" strokeWidth=".7" /></svg>
                    {i === 4 && <span className="absolute right-1 top-1 rounded-[2px] bg-[#bb0000] px-1 text-[10px] text-white">NC</span>}
                  </div>
                ))}
              </div>
            </Card>
            <Card title="Non-conformance" sub="NC-26-0412 · raised from item 5" className="min-h-0 flex-1">
              <div className="space-y-2 px-4 pb-4 pt-1 text-[14px]">
                <div><span className="text-[#6a6d70]">Finding: </span>Primer DFT measured 52–61 µm on columns C/6, C/7 (spec ≥ 75 µm)</div>
                <div><span className="text-[#6a6d70]">Action: </span>Re-coat and re-measure before fire protection</div>
                <div><span className="text-[#6a6d70]">Due: </span>11.12.2026 · <span className="text-[#e9730c]">Open</span></div>
                <div><span className="text-[#6a6d70]">Back-charge: </span>Supplier claim prepared in S/4HANA</div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </FioriShell>
  );
}
