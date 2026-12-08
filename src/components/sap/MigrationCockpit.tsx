import FioriShell from "./FioriShell";
import { FilterBar, FilterField, FioriTable, Lnk } from "./parts/Fiori";

const R: [string, string, number, number, number, string][] = [
  ["Customer (Business Partner)", "PeopleSoft AR", 4812, 4812, 0, "Migrated"],
  ["Supplier (Business Partner)", "PeopleSoft AP", 6240, 6198, 42, "Migrated with errors"],
  ["G/L account balance", "PeopleSoft GL", 1980, 1980, 0, "Migrated"],
  ["Accounts receivable open item", "PeopleSoft AR", 11420, 11420, 0, "Migrated"],
  ["Accounts payable open item", "PeopleSoft AP", 18760, 17310, 1450, "In Process"],
  ["Fixed asset (incl. balances)", "PeopleSoft AM", 3315, 0, 0, "Simulated"],
  ["Project (WBS, networks)", "PeopleSoft PC", 214, 0, 0, "Validated"],
  ["Purchase order (open)", "PeopleSoft PO", 2930, 0, 0, "Data transferred"],
  ["Employee (to SuccessFactors EC)", "PeopleSoft HCM", 1284, 0, 0, "Mapping"],
];
const C: Record<string, string> = { Migrated: "text-[#2b7d2b]", "Migrated with errors": "text-[#e9730c]", "In Process": "text-[#0a6ed1]", Simulated: "text-[#0a6ed1]", Validated: "text-[#0a6ed1]", "Data transferred": "text-[#6a6d70]", Mapping: "text-[#6a6d70]" };

/** S/4HANA Migration Cockpit ("Migrate Your Data"): PeopleSoft → S/4HANA migration objects, mock load 2. */
export default function MigrationCockpit() {
  return (
    <FioriShell title="Migrate Your Data – Migration Cockpit">
      <div className="flex h-full flex-col">
        <FilterBar cols={4} fields={<>
          <FilterField label="Migration Project:" token="PSFT_TO_S4 · Mock load 2" />
          <FilterField label="Source:" value="Staging tables (SAP HANA)" select />
          <FilterField label="Company Code:" token="1000" />
          <FilterField label="Status:" value="All" select />
        </>} />
        <FioriTable title="Migration Objects" count={24} variant="Wave 1 – finance & HR" actions={["Prepare", "Simulate", "Migrate", "Download Template"]} selected={4}
          cols={[{ h: "Migration Object", w: "1.6fr", sort: true }, { h: "Source", w: "1fr" }, { h: "Records", w: "110px", align: "r" }, { h: "Progress", w: "1.1fr" }, { h: "Errors", w: "90px", align: "r" }, { h: "Status", w: "180px" }]}
          rows={R.map((r) => { const p = r[3] / r[2] * 100; return [<Lnk key="o">{r[0]}</Lnk>, r[1], r[2].toLocaleString("en-US"),
            <span key="p" className="flex items-center gap-2"><span className="h-[8px] flex-1 bg-[#eef0f1]"><span data-grow-x className="block h-full" style={{ width: `${p}%`, background: r[4] ? "#e9730c" : "#2b7d2b" }} /></span><span className="w-10 text-right text-[13px] text-[#6a6d70]">{Math.round(p)}%</span></span>,
            <span key="e" className={r[4] ? "text-[#bb0000]" : "text-[#6a6d70]"}>{r[4].toLocaleString("en-US")}</span>, <span key="s" className={C[r[5]]}>{r[5]}</span>]; })} />
      </div>
    </FioriShell>
  );
}
