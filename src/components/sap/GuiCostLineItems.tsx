import { Alv, GuiWindow, TbBtn } from "./parts/Gui";

type Row = [string, string, string, string, string, string, string];
const W3: Row[] = [
  ["RMD-2601-03", "51010100", "Raw materials – steel", "011", "12.11.2026", "5000012841", "710,400.00"],
  ["RMD-2601-03", "51010100", "Raw materials – steel", "011", "19.11.2026", "5000012907", "477,600.00"],
  ["RMD-2601-03", "62100300", "Subcontract – erection", "011", "25.11.2026", "5100003311", "1,240,000.00"],
  ["RMD-2601-03", "62300100", "Crane hire", "011", "28.11.2026", "5100003352", "186,500.00"],
  ["RMD-2601-03", "93100000", "Internal labour – site", "011", "30.11.2026", "100047291", "312,840.00"],
];
const W4: Row[] = [
  ["RMD-2601-04", "51020200", "Rail & track materials", "011", "06.11.2026", "5000012790", "2,140,000.00"],
  ["RMD-2601-04", "51020300", "Ballast & aggregates", "011", "14.11.2026", "5000012862", "388,250.00"],
  ["RMD-2601-04", "62100400", "Subcontract – trackwork", "011", "27.11.2026", "5100003340", "960,000.00"],
  ["RMD-2601-04", "93100000", "Internal labour – site", "011", "30.11.2026", "100047292", "205,160.00"],
];
const W5: Row[] = [
  ["RMD-2601-05", "51030100", "OCS masts & fittings", "011", "18.11.2026", "5000012881", "1,612,300.00"],
  ["RMD-2601-05", "62300100", "Crane hire", "011", "28.11.2026", "5100003353", "94,000.00"],
  ["RMD-2601-05", "93100000", "Internal labour – site", "011", "30.11.2026", "100047293", "148,720.00"],
];
const toCells = (r: Row) => [{ v: r[0], tone: "link" as const }, r[1], r[2], r[3], r[4], { v: r[5], tone: "link" as const }, r[6], "SAR"];

/** PS: classic CJI3 "Display Project Actual Cost Line Items" ALV, subtotals per WBS element. */
export default function GuiCostLineItems() {
  return (
    <GuiWindow title="Display Actual Cost Line Items for Projects" tcode="CJI3" status="70 line items selected"
      toolbar={<><TbBtn icon="🗎" t="Document" /><TbBtn icon="🗎" t="Master Record" /><TbBtn icon="⇄" /><TbBtn icon="▦" t="Layout" /></>}>
      <div className="flex h-full flex-col gap-2 p-2.5 text-[13px]">
        <div data-row className="grid grid-cols-[160px_auto_1fr] gap-x-3 gap-y-0.5 border border-[#b9c8d9] bg-white px-3 py-2">
          <span>Layout</span><span className="font-mono">/RMD-WBS</span><span>WBS / cost element / period</span>
          <span>COArea currency</span><span className="font-mono">SAR</span><span />
          <span>Posting period</span><span className="font-mono">011 / 2026</span><span />
        </div>
        <Alv className="flex-1" selected={2}
          cols={[{ h: "Object", w: 120 }, { h: "Cost Elem.", w: 96, mono: true }, { h: "Cost element name", w: 200 }, { h: "Per", w: 44, align: "c" }, { h: "Pstng Date", w: 96 }, { h: "Ref Doc No", w: 110 }, { h: "Val.in RCur", w: 150, align: "r" }, { h: "RCur", w: 50 }, { h: "Name", w: 360 }]}
          rows={[
            ...W3.map((r) => [...toCells(r), ["Gulf Steel Trading Co.", "Gulf Steel Trading Co.", "Jubail Steel Fabricators", "Al Faisal Heavy Lift", "Site crew – Steel"][W3.indexOf(r)]]),
            { total: ["RMD-2601-03", "", "", "", "", "", "2,927,340.00", "SAR", ""] },
            ...W4.map((r, i) => [...toCells(r), ["Eastern Rail Supplies", "Najd Quarries", "Arabian Track Works", "Site crew – Track"][i]]),
            { total: ["RMD-2601-04", "", "", "", "", "", "3,693,410.00", "SAR", ""] },
            ...W5.map((r, i) => [...toCells(r), ["Riyadh Cables Dist.", "Al Faisal Heavy Lift", "Site crew – OCS"][i]]),
            { total: ["RMD-2601-05", "", "", "", "", "", "1,855,020.00", "SAR", ""] },
          ]}
          totals={["", "", "", "", "", "", "8,475,770.00", "SAR", ""]} />
      </div>
    </GuiWindow>
  );
}
