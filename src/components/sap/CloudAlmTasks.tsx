import { H, HCard, HStatus, HTable, HorizonShell } from "./parts/Cloud";

const NAV = [{ n: "home", t: "Overview" }, { n: "cal", t: "Projects and Setup" }, { n: "list", t: "Tasks" }, { n: "doc", t: "Requirements" }, { n: "flow", t: "Process Hierarchy" }, { n: "shield", t: "Test Preparation" }, { n: "chart", t: "Project Analytics" }];
const PH: [string, number][] = [["Prepare", 100], ["Explore", 100], ["Realize", 58], ["Deploy", 0], ["Run", 0]];
const T: [string, string, string, string, string, "pos" | "crit" | "neg" | "info" | "none"][] = [
  ["Configure project system profiles & settlement", "Realize · Sprint 4", "Finance & Projects", "S. Iqbal", "12.12.2026", "info"],
  ["Build: ZATCA clearance via DRC (KSA)", "Realize · Sprint 4", "Tax & Compliance", "M. Qureshi", "15.12.2026", "info"],
  ["Data migration: open POs, load 2 (mock)", "Realize · Sprint 4", "Data", "N. Rahman", "16.12.2026", "crit"],
  ["Unit test: subcontract procure-to-pay", "Realize · Sprint 4", "Procurement", "R. Thomas", "18.12.2026", "none"],
  ["Integration: Primavera P6 ⇄ PS progress", "Realize · Sprint 5", "Integration", "J. Mathew", "08.01.2027", "neg"],
  ["Role design & SoD check (finance)", "Realize · Sprint 5", "Security", "A. Siddiqui", "10.01.2027", "none"],
  ["Fit-to-standard sign-off: plant maintenance", "Explore", "Asset Management", "K. Al-Zahrani", "28.11.2026", "pos"],
  ["Key user training plan", "Deploy", "Change & Training", "H. Al-Shehri", "02.02.2027", "none"],
];
const LBL = { pos: "Done", info: "In Progress", crit: "At Risk", neg: "Blocked", none: "Open" };

/** SAP Cloud ALM: implementation project tasks by SAP Activate phase. */
export default function CloudAlmTasks() {
  return (
    <HorizonShell product="Cloud ALM" nav={NAV} active={2} crumbs="Project: S/4HANA Greenfield – Al Rimal ›" title="Tasks" sub="SAP Activate · go-live 01.04.2027 · 412 tasks" actions={["Create", "Assign", "Export"]}>
      <div className="flex h-full flex-col gap-4 p-6">
        <div className="grid shrink-0 grid-cols-5 gap-3">
          {PH.map(([p, v], i) => (
            <div key={p} className={`rounded-[12px] bg-white px-4 py-3 shadow-[0_0_2px_rgba(34,53,72,.2)] ${i === 2 ? "ring-2" : ""}`} style={i === 2 ? { ["--tw-ring-color" as string]: H.brand } : undefined}>
              <div className="flex justify-between text-[13.5px]"><span className="font-bold">{p}</span><span style={{ color: H.sub }}>{v}%</span></div>
              <div className="mt-2 h-[6px] rounded-full bg-[#eaecee]"><div data-grow-x className="h-full rounded-full" style={{ width: `${v}%`, background: v === 100 ? H.pos : H.brand }} /></div>
            </div>
          ))}
        </div>
        <HCard className="min-h-0 flex-1">
          <HTable selected={4} cols={[{ h: "Title", w: "1.8fr" }, { h: "Phase / Sprint", w: "170px" }, { h: "Workstream", w: "160px" }, { h: "Assigned To", w: "130px" }, { h: "Due", w: "110px", align: "r" }, { h: "Status", w: "130px", align: "r" }]}
            rows={T.map((t) => [<span key="t" style={{ color: H.brand }}>{t[0]}</span>, t[1], t[2], t[3], <span key="d" className="tabular">{t[4]}</span>, <HStatus key="s" tone={t[5]}>{LBL[t[5]]}</HStatus>])} />
        </HCard>
      </div>
    </HorizonShell>
  );
}
