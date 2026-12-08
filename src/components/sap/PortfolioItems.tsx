import FioriShell from "./FioriShell";
import { FilterBar, FilterField, FioriTable, Lnk } from "./parts/Fiori";

const R: [string, string, string, string, string, number, number, number, string][] = [
  ["PI-2026-014", "Riyadh Metro Depot Expansion", "Rail & Transit", "Execution", "Approved", 172.0, 186.9, 92, "F. Al-Harbi"],
  ["PI-2026-021", "Jubail Desalination Intake Upgrade", "Water & Utilities", "Execution", "Approved", 96.5, 94.2, 88, "S. Al-Otaibi"],
  ["PI-2026-009", "Dammam Logistics Park – Phase 2", "Industrial", "Execution", "Approved", 64.0, 71.8, 74, "N. Rahman"],
  ["PI-2027-003", "NEOM Labour Village Utilities", "Water & Utilities", "Planning", "In Approval", 138.0, 138.0, 81, "M. Qureshi"],
  ["PI-2027-005", "Qassim 132 kV Substation", "Power", "Planning", "In Approval", 58.4, 58.4, 77, "A. Siddiqui"],
  ["PI-2027-008", "Abha Ring Road Bridges", "Roads", "Initiation", "Draft", 210.0, 210.0, 69, "K. Al-Zahrani"],
  ["PI-2026-017", "Al Khobar Corniche Utilities Diversion", "Water & Utilities", "Closing", "Approved", 22.3, 21.6, 85, "R. Thomas"],
  ["PI-2027-011", "Hail Solar Plant BoS Civil Works", "Power", "Initiation", "Draft", 44.0, 44.0, 63, "J. Mathew"],
  ["PI-2026-002", "Madinah Bus Depot Refurbishment", "Rail & Transit", "Execution", "On Hold", 18.9, 23.4, 52, "H. Al-Shehri"],
  ["PI-2027-013", "Tabuk Housing Infra Package B", "Housing", "Initiation", "Draft", 76.2, 76.2, 58, "S. Iqbal"],
];
const ST: Record<string, string> = { Approved: "text-[#2b7d2b]", "In Approval": "text-[#e9730c]", Draft: "text-[#6a6d70]", "On Hold": "text-[#bb0000]" };

/** EPPM Portfolio Management: portfolio items by bucket and phase with budget vs forecast and strategic score. */
export default function PortfolioItems() {
  return (
    <FioriShell title="Manage Portfolio Items">
      <div className="flex h-full flex-col">
        <FilterBar fields={<>
          <FilterField label="Portfolio:" token="Capital Projects KSA 2026–28" />
          <FilterField label="Bucket:" value="All buckets" select />
          <FilterField label="Phase:" value="Initiation, Planning, Execution, Closing" select />
          <FilterField label="Approval Status:" />
          <FilterField label="Fiscal Year:" token="2026" />
        </>} />
        <FioriTable title="Portfolio Items" count={38} variant="Capital programme review" actions={["Create", "Compare Versions", "Submit for Decision", "Export"]} selected={0}
          cols={[{ h: "Item", w: "120px", sort: true }, { h: "Portfolio Item Name", w: "1.6fr" }, { h: "Bucket", w: "1fr" }, { h: "Phase", w: "110px" }, { h: "Decision", w: "120px" }, { h: "Budget", w: "110px", align: "r" }, { h: "Forecast", w: "110px", align: "r" }, { h: "Strategic Fit", w: "150px" }, { h: "Owner", w: "130px" }]}
          rows={R.map((r) => [<Lnk key="i">{r[0]}</Lnk>, r[1], r[2], r[3], <span key="d" className={ST[r[4]]}>{r[4]}</span>, `${r[5].toFixed(1)} M`,
            <span key="f" className={r[6] > r[5] * 1.05 ? "text-[#bb0000]" : ""}>{r[6].toFixed(1)} M</span>,
            <span key="s" className="flex items-center gap-2"><span className="h-[8px] w-20 bg-[#eef0f1]"><span data-grow-x className="block h-full bg-[#5899da]" style={{ width: `${r[7]}%` }} /></span>{r[7]}</span>, r[8]])} />
      </div>
    </FioriShell>
  );
}
