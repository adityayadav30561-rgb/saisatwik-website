import FioriShell from "./FioriShell";
import { FilterBar, FilterField, FioriTable, Lnk } from "./parts/Fiori";

const R: [string, string, string, number, number, number, string, string][] = [
  ["RB-T16-G60", "Rebar TMT 16 mm Gr 60", "1100", 184, 420, -3, "05.12.2026", "Gulf Steel Trading"],
  ["RB-T25-G60", "Rebar TMT 25 mm Gr 60", "1100", 96, 260, -1, "07.12.2026", "Gulf Steel Trading"],
  ["CM-OPC-425", "Cement OPC 42.5N (bulk)", "1100", 1250, 1800, 2, "10.12.2026", "Yamama Cement Supply"],
  ["CB-XLPE-240", "Cable XLPE 240 mm² 33 kV", "1200", 1.8, 4.2, 4, "12.12.2026", "Riyadh Cables Dist."],
  ["PP-HDPE-315", "HDPE pipe PN16 315 mm", "1300", 420, 600, 6, "14.12.2026", "Arabian Pipes Co."],
  ["ST-HEA-300", "Steel beam HEA 300", "1100", 38, 52, 9, "17.12.2026", "Jubail Steel Fabricators"],
  ["AG-20-CR", "Aggregate 20 mm crushed", "1100", 2600, 3100, 11, "19.12.2026", "Najd Quarries"],
  ["SL-CON-B70", "Concrete sleeper B70", "1300", 1100, 1240, 14, "22.12.2026", "Gulf Precast Industries"],
  ["EL-LUM-150", "LED high-bay luminaire 150 W", "1200", 64, 70, 18, "26.12.2026", "Saudi Lighting House"],
  ["WP-MEM-4", "Waterproofing membrane 4 mm", "1100", 900, 860, 31, "—", "Gulf Building Materials"],
  ["RA-UIC60", "Rail UIC60 R260 (25 m)", "1300", 140, 120, 45, "—", "Eastern Rail Supplies"],
];
const unit: Record<string, string> = { "CB-XLPE-240": "KM", "PP-HDPE-315": "M", "AG-20-CR": "TO", "SL-CON-B70": "EA", "EL-LUM-150": "EA", "WP-MEM-4": "M2", "RA-UIC60": "EA", "ST-HEA-300": "TO", "CM-OPC-425": "TO" };

/** MM: "Monitor Material Coverage" with shortage days and available-stock bars. */
export default function MaterialCoverage() {
  return (
    <FioriShell title="Monitor Material Coverage">
      <div className="flex h-full flex-col">
        <FilterBar cols={5} fields={<>
          <FilterField label="Plant:" token="1100 Riyadh Depot" />
          <FilterField label="MRP Controller:" token="P01" />
          <FilterField label="Shortage Definition:" value="Safety stock" select />
          <FilterField label="Days to Shortage:" value="≤ 21" />
          <FilterField label="Material Group:" />
        </>} />
        <FioriTable title="Materials" count={64} variant="Shortages first" actions={["Manage Materials", "Adjust Planning", "Export"]} selected={0}
          cols={[{ h: "Material", w: "1.55fr", sort: true }, { h: "Plant", w: "70px" }, { h: "Stock", w: "120px", align: "r" }, { h: "Required (21 d)", w: "140px", align: "r" }, { h: "Coverage", w: "1.1fr" }, { h: "Days' Supply", w: "120px", align: "r" }, { h: "Shortage Date", w: "130px", align: "r" }, { h: "Supplier", w: "1.2fr" }]}
          rows={R.map((r) => {
            const pct = Math.min(100, (r[3] / r[4]) * 100), short = r[5] < 0, warn = r[5] >= 0 && r[5] < 7;
            return [
              <span key="m"><Lnk>{r[0]}</Lnk><span className="block truncate text-[12.5px] text-[#6a6d70]">{r[1]}</span></span>, r[2],
              <span key="s">{r[3].toLocaleString("en-US")} <span className="text-[#6a6d70]">{unit[r[0]] ?? "TO"}</span></span>, r[4].toLocaleString("en-US"),
              <span key="c" className="flex items-center gap-2"><span className="h-[10px] flex-1 bg-[#eef0f1]"><span data-grow-x className="block h-full" style={{ width: `${pct}%`, background: short ? "#bb0000" : warn ? "#e9730c" : "#2b7d2b" }} /></span><span className="w-10 text-right text-[13px] text-[#6a6d70]">{Math.round(pct)}%</span></span>,
              <span key="d" className={short ? "text-[#bb0000]" : warn ? "text-[#e9730c]" : ""}>{r[5]}</span>, <span key="sd" className={short ? "text-[#bb0000]" : ""}>{r[6]}</span>, r[7],
            ];
          })} rowH={6} />
      </div>
    </FioriShell>
  );
}
