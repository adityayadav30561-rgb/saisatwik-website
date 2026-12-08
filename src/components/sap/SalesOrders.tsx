import FioriShell from "./FioriShell";
import { FilterBar, FilterField, FioriTable, Lnk } from "./parts/Fiori";

const T = { o: "text-[#6a6d70]", p: "text-[#e9730c]", c: "text-[#2b7d2b]", b: "text-[#bb0000]" };
const R: [string, string, string, string, string, keyof typeof T, string, keyof typeof T][] = [
  ["12034", "Najd Utilities Co.", "01.12.2026", "SA10", "1,284,600.00", "p", "Partially Delivered", "o"],
  ["12033", "Eastern Province Rail JV", "30.11.2026", "SA10", "642,150.00", "o", "Not Delivered", "o"],
  ["12031", "Gulf Precast Industries", "29.11.2026", "SA20", "88,920.00", "c", "Completely Delivered", "c"],
  ["12030", "Al Khobar Marine Works", "28.11.2026", "SA10", "2,415,000.00", "b", "Delivery Block", "b"],
  ["12028", "Najd Utilities Co.", "27.11.2026", "SA10", "316,780.00", "c", "Completely Delivered", "c"],
  ["12027", "Qassim Water Authority", "26.11.2026", "SA30", "1,050,000.00", "p", "Partially Delivered", "o"],
  ["12025", "Riyadh Metro Depot (Internal)", "25.11.2026", "SA10", "74,300.00", "c", "Completely Delivered", "c"],
  ["12024", "Tabuk Housing Developers", "24.11.2026", "SA20", "512,640.00", "o", "Not Delivered", "o"],
  ["12022", "Jubail Steel Fabricators", "22.11.2026", "SA20", "198,450.00", "p", "Partially Delivered", "o"],
  ["12021", "Eastern Province Rail JV", "21.11.2026", "SA10", "3,380,000.00", "c", "Completely Delivered", "c"],
  ["12019", "Madinah Roads Agency", "20.11.2026", "SA30", "427,900.00", "b", "Credit Block", "b"],
  ["12018", "Gulf Precast Industries", "19.11.2026", "SA20", "61,280.00", "c", "Completely Delivered", "c"],
];
const STAT: Record<keyof typeof T, string> = { o: "Open", p: "In Process", c: "Completed", b: "Blocked" };

/** S/4HANA Sales: "Manage Sales Orders" list report (SD). */
export default function SalesOrders() {
  return (
    <FioriShell title="Manage Sales Orders">
      <div className="flex h-full flex-col">
        <FilterBar fields={<>
          <FilterField label="Sales Order:" />
          <FilterField label="Sold-To Party:" />
          <FilterField label="Sales Organization:" token="1010 Al Rimal KSA" />
          <FilterField label="Overall Status:" value="Open, In Process, Blocked" select />
          <FilterField label="Created On:" value="01.11.2026 – 01.12.2026" />
        </>} />
        <FioriTable title="Sales Orders" count={186} actions={["Create Sales Order", "Delete", "Export to Spreadsheet"]} selected={3}
          cols={[{ h: "Sales Order", w: "130px", sort: true }, { h: "Sold-To Party", w: "1.5fr", sort: true }, { h: "Created On", w: "130px", sort: true }, { h: "Sales Office", w: "120px" }, { h: "Net Value", w: "170px", align: "r" }, { h: "Overall Status", w: "150px" }, { h: "Delivery Status", w: "1fr" }, { h: "Requested Delivery", w: "150px", align: "r" }]}
          rows={R.map((r) => [<Lnk key="a">{r[0]}</Lnk>, r[1], r[2], r[3], <span key="v">{r[4]} <span className="text-[#6a6d70]">SAR</span></span>, <span key="s" className={T[r[5]]}>{STAT[r[5]]}</span>, <span key="d" className={T[r[7]]}>{r[6]}</span>, r[2].replace(/^(\d\d)\.(\d\d)/, (_, d, m) => `${String(Math.min(28, +d + 14)).padStart(2, "0")}.${m}`)])} />
      </div>
    </FioriShell>
  );
}
