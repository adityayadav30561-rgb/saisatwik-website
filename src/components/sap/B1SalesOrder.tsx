import { Arrow, B1, B1Btn, B1Field, B1Form, B1Window } from "./parts/B1";

const L: [string, string, string, string, string, string, string][] = [
  ["RB-16-12", "Rebar B500B 16 mm × 12 m", "24", "TON", "2,640.00", "VAT5", "63,360.00"],
  ["RB-12-12", "Rebar B500B 12 mm × 12 m", "18", "TON", "2,610.00", "VAT5", "46,980.00"],
  ["CM-OPC-50", "Cement OPC 42.5N, 50 kg bag", "1,200", "BAG", "17.50", "VAT5", "21,000.00"],
  ["BW-TIE-1.2", "Binding wire 1.2 mm, 25 kg coil", "40", "COIL", "96.00", "VAT5", "3,840.00"],
  ["SP-150", "Spacer block 50 mm (pack of 100)", "60", "PCK", "42.00", "VAT5", "2,520.00"],
  ["TR-DEL", "Delivery – site, Dubai South", "1", "EA", "650.00", "VAT5", "650.00"],
];

/** SAP Business One: Sales Order for a building-materials trader. */
export default function B1SalesOrder() {
  return (
    <B1Window company="Gulf Build Supplies LLC" status="Document is ready to be added">
      <B1Form title="Sales Order" className="h-full">
        <div className="grid shrink-0 grid-cols-[1fr_380px] gap-10">
          <div>
            <B1Field l="Customer" v="C20114" w={0.45} link />
            <B1Field l="Name" v="Emirates Modular Contracting LLC" />
            <B1Field l="Contact Person" v="Faisal Haddad" w={0.6} link />
            <B1Field l="Customer Ref. No." v="EMC/PO/26-1187" w={0.6} />
            <B1Field l="BP Currency" v="AED" w={0.3} ro />
          </div>
          <div>
            <B1Field l="No." v="Primary   30528" ro />
            <B1Field l="Status" v="Open" ro />
            <B1Field l="Posting Date" v="08.12.26" />
            <B1Field l="Delivery Date" v="15.12.26" />
            <B1Field l="Document Date" v="08.12.26" />
          </div>
        </div>
        <div className="mt-3 flex shrink-0 gap-px text-[13px]">
          {["Contents", "Logistics", "Accounting", "Electronic Documents", "Attachments"].map((t, i) => <span key={t} className="border border-b-0 px-4 py-1" style={{ borderColor: B1.line, background: i ? B1.head : "#fff", fontWeight: i ? 400 : 600 }}>{t}</span>)}
        </div>
        <div className="min-h-0 flex-1 overflow-hidden border bg-white" style={{ borderColor: B1.line }}>
          <div className="grid grid-cols-[34px_130px_1fr_80px_60px_110px_86px_120px] text-[12.5px]">
            {["#", "Item No.", "Item Description", "Quantity", "UoM", "Unit Price", "Tax Code", "Total (LC)"].map((h, i) => <div key={h} className={`border-r border-b px-2 py-1 font-semibold ${i > 2 && i !== 4 && i !== 6 ? "text-right" : ""}`} style={{ borderColor: B1.line, background: B1.head }}>{h}</div>)}
            {L.map((r, j) => [
              <div key={j} data-row className="border-r border-b px-2 py-[5px] text-[#6a737c]" style={{ borderColor: "#e3e7eb", background: j === 1 ? B1.sel : undefined }}>{j + 1}</div>,
              ...r.map((c, i) => <div key={i + "" + j} className={`truncate border-r border-b px-2 py-[5px] ${i === 2 || i === 4 || i === 6 ? "text-right tabular" : ""}`} style={{ borderColor: "#e3e7eb", background: j === 1 ? B1.sel : undefined }}>{i === 0 && <Arrow />}{c}</div>),
            ])}
            {Array.from({ length: 4 }, (_, k) => Array.from({ length: 8 }, (_, i) => <div key={`e${k}${i}`} className="h-[27px] border-r border-b" style={{ borderColor: "#eef0f2" }}>{i === 0 && <span className="px-2 text-[#9aa3ab]">{k === 0 ? 7 : ""}</span>}</div>))}
          </div>
        </div>
        <div className="mt-3 grid shrink-0 grid-cols-[1fr_360px] gap-10">
          <div>
            <B1Field l="Sales Employee" v="Rakesh Nair" w={0.6} />
            <B1Field l="Owner" v="Sana Mirza" w={0.6} link />
            <div className="grid grid-cols-[140px_1fr] gap-2 py-[2px]"><span style={{ color: B1.label }}>Remarks</span><span className="h-[44px] border px-1.5 py-1" style={{ borderColor: B1.line, background: "#fff" }}>Based on Sales Quotation 20311. Deliver in two drops; site access gate 4.</span></div>
          </div>
          <div>
            <B1Field l="Total Before Discount" v="138,350.00 AED" right ro />
            <B1Field l="Discount  2 %" v="2,767.00 AED" right />
            <B1Field l="Freight" v="0.00 AED" right link />
            <B1Field l="Tax" v="6,779.15 AED" right ro />
            <B1Field l="Total" v="142,362.15 AED" right ro />
          </div>
        </div>
        <div className="mt-3 flex shrink-0 items-center gap-2"><B1Btn t="Add" primary /><B1Btn t="Cancel" /><span className="ml-auto flex gap-2"><B1Btn t="Copy From ▾" /><B1Btn t="Copy To ▾" /></span></div>
      </B1Form>
    </B1Window>
  );
}
