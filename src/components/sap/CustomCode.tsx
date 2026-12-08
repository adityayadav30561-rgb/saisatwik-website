import FioriShell from "./FioriShell";
import { FilterBar, FilterField, FioriTable, Lnk } from "./parts/Fiori";

const R: [string, string, number, number, string, string][] = [
  ["1", "S/4HANA: Search for usages of simplified data model (KONV → PRCD_ELEMENTS)", 214, 61, "Pricing", "Quick fix"],
  ["1", "S/4HANA: Field length extension of material number (MATNR 40)", 388, 102, "Logistics", "Quick fix"],
  ["1", "S/4HANA: Search for database operations on obsolete tables (BSEG index tables)", 142, 48, "Finance", "Manual"],
  ["2", "S/4HANA: Usage of customer-vendor integration (KNA1/LFA1 → BP)", 96, 37, "Master data", "Manual"],
  ["2", "S/4HANA: Search for ABAP Dictionary enhancements (append structures)", 61, 22, "Cross-app", "Manual"],
  ["2", "S/4HANA: SELECT without ORDER BY after HANA migration", 1124, 412, "Cross-app", "Quick fix"],
  ["3", "S/4HANA: Obsolete transactions in CALL TRANSACTION (MB1A, MB1B, MB1C)", 37, 19, "Inventory", "Quick fix"],
  ["3", "S/4HANA: Usage of statistical tables in MM (S031, S032)", 58, 14, "Inventory", "Manual"],
  ["3", "Unused custom code (no executions in 13 months)", 1094, 1094, "Cross-app", "Decommission"],
];
const P: Record<string, string> = { "1": "text-[#bb0000]", "2": "text-[#e9730c]", "3": "text-[#6a6d70]" };

/** S/4HANA conversion: "Custom Code Migration" app, ATC findings grouped by check with quick-fix availability. */
export default function CustomCode() {
  return (
    <FioriShell title="Custom Code Migration">
      <div className="flex h-full flex-col">
        <FilterBar cols={4} fields={<>
          <FilterField label="Project:" token="ECC → S/4HANA 2023 (PRD)" />
          <FilterField label="Priority:" value="1, 2, 3" select />
          <FilterField label="Application Component:" />
          <FilterField label="Quick Fix Available:" value="All" select />
        </>} />
        <FioriTable title="Findings by Check" count={9} variant="Remediation plan" actions={["Scope", "Assign to Developer", "Export"]} selected={1}
          cols={[{ h: "Prio", w: "70px", align: "c" }, { h: "Check Title", w: "2.6fr" }, { h: "Findings", w: "100px", align: "r" }, { h: "Objects", w: "100px", align: "r" }, { h: "Area", w: "130px" }, { h: "Remediation", w: "140px" }]}
          rows={R.map((r) => [<span key="p" className={P[r[0]]}>{r[0]}</span>, <Lnk key="t">{r[1]}</Lnk>, r[2].toLocaleString("en-US"), r[3].toLocaleString("en-US"), r[4], <span key="q" className={r[5] === "Quick fix" ? "text-[#2b7d2b]" : r[5] === "Decommission" ? "text-[#6a6d70]" : "text-[#e9730c]"}>{r[5]}</span>])} />
      </div>
    </FioriShell>
  );
}
