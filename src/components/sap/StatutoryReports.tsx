import FioriShell from "./FioriShell";
import { FilterBar, FilterField, FioriTable, Lnk } from "./parts/Fiori";

const R: [string, string, string, string, string, string, string][] = [
  ["VAT Return", "SA · 1000 Al Rimal Construction", "Nov 2026", "31.12.2026", "In Preparation", "c", "Run 2"],
  ["VAT Return", "AE · 2000 Al Rimal Contracting LLC", "Q4 2026", "28.01.2027", "Not Started", "n", "—"],
  ["Withholding Tax Return", "SA · 1000 Al Rimal Construction", "Nov 2026", "10.12.2026", "Ready for Submission", "i", "Run 1"],
  ["VAT Return", "SA · 1000 Al Rimal Construction", "Oct 2026", "30.11.2026", "Submitted", "p", "Run 3"],
  ["Withholding Tax Return", "SA · 1000 Al Rimal Construction", "Oct 2026", "10.11.2026", "Submitted", "p", "Run 1"],
  ["VAT Return", "SA · 1100 Al Rimal Rail Services", "Nov 2026", "31.12.2026", "In Preparation", "c", "Run 1"],
  ["E-Invoice Reconciliation", "SA · 1000 Al Rimal Construction", "Nov 2026", "05.12.2026", "Overdue", "neg", "Run 1"],
  ["VAT Return", "SA · 1000 Al Rimal Construction", "Sep 2026", "31.10.2026", "Submitted", "p", "Run 2"],
  ["Corporate Income Tax / Zakat", "SA · 1000 Al Rimal Construction", "FY 2025", "30.04.2026", "Submitted", "p", "Run 4"],
  ["VAT Return", "AE · 2000 Al Rimal Contracting LLC", "Q3 2026", "28.10.2026", "Submitted", "p", "Run 1"],
];
const TONE: Record<string, string> = { c: "text-[#e9730c]", n: "text-[#6a6d70]", i: "text-[#0a6ed1]", p: "text-[#2b7d2b]", neg: "text-[#bb0000]" };

/** DRC: "Run Statutory Reports": VAT and withholding returns by entity and period. */
export default function StatutoryReports() {
  return (
    <FioriShell title="Run Statutory Reports">
      <div className="flex h-full flex-col">
        <FilterBar cols={4} fields={<>
          <FilterField label="Country/Region:" value="Saudi Arabia, UAE" select />
          <FilterField label="Reporting Entity:" />
          <FilterField label="Report Category:" value="All" select />
          <FilterField label="Due Date:" value="01.10.2026 – 31.01.2027" />
        </>} />
        <FioriTable title="Reporting Activities" count={24} actions={["Generate", "Submit", "Export"]} selected={2}
          cols={[{ h: "Report Name", w: "1.2fr", sort: true }, { h: "Reporting Entity", w: "1.5fr" }, { h: "Period", w: "110px" }, { h: "Due Date", w: "120px", align: "r", sort: true }, { h: "Status", w: "190px" }, { h: "Latest Run", w: "100px" }, { h: "", w: "110px", align: "r" }]}
          rows={R.map((r) => [<Lnk key="n">{r[0]}</Lnk>, r[1], r[2], <span key="d" className={r[5] === "neg" ? "text-[#bb0000]" : ""}>{r[3]}</span>, <span key="s" className={TONE[r[5]]}>{r[4]}</span>, r[6], <span key="g" className="text-[#0a6ed1]">{r[5] === "p" ? "Display" : "Go to run ›"}</span>])} />
      </div>
    </FioriShell>
  );
}
