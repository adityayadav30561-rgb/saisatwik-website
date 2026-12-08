import { Alv, GuiWindow, TbBtn } from "./parts/Gui";

/** FI: classic FBL3N "G/L Account Line Item Display" with cleared (green) and open (red) items. */
export default function GuiGlLineItems() {
  const r = (st: "g" | "r", asg: string, doc: string, ty: string, dt: string, pk: string, amt: string, txt: string) =>
    [{ v: "", icon: st === "g" ? ("green" as const) : ("red" as const) }, asg, { v: doc, tone: "link" as const }, ty, dt, pk, { v: amt, tone: amt.startsWith("-") ? ("neg" as const) : undefined }, "SAR", txt];
  return (
    <GuiWindow title="G/L Account Line Item Display" tcode="FBL3N" status="22 items displayed"
      toolbar={<><TbBtn icon="⟳" /><TbBtn icon="✎" /><TbBtn icon="⧉" /><TbBtn icon="Σ" /><TbBtn icon="▦" t="Selections" /><TbBtn icon="⧉" t="Dispute Case" /></>}>
      <div className="flex h-full flex-col gap-2 p-2.5 text-[13px]">
        <div data-row className="grid grid-cols-[130px_1fr] gap-y-0.5 border border-[#b9c8d9] bg-white px-3 py-2">
          <span>G/L Account</span><span className="font-mono">21300100  GR/IR clearing – materials</span>
          <span>Company Code</span><span className="font-mono">1000  Al Rimal Construction</span>
        </div>
        <Alv className="flex-1" selected={4}
          cols={[{ h: "St", w: 34, align: "c" }, { h: "Assignment", w: 150 }, { h: "DocumentNo", w: 108 }, { h: "Typ", w: 40 }, { h: "Doc. Date", w: 96 }, { h: "PK", w: 36 }, { h: "Amount in LC", w: 150, align: "r" }, { h: "LCurr", w: 54 }, { h: "Text", w: 520 }]}
          rows={[
            r("g", "4500018790000010", "5000012790", "WE", "06.11.2026", "96", "-2,140,000.00", "GR rail & track materials"),
            r("g", "4500018790000010", "5100003298", "RE", "09.11.2026", "86", "2,140,000.00", "Invoice Eastern Rail Supplies"),
            r("g", "4500018801000010", "5000012841", "WE", "12.11.2026", "96", "-710,400.00", "GR rebar 16 mm"),
            r("g", "4500018801000010", "5100003305", "RE", "16.11.2026", "86", "710,400.00", "Invoice Gulf Steel Trading"),
            r("r", "4500018832000010", "5000012907", "WE", "19.11.2026", "96", "-477,600.00", "GR rebar 16 mm – no invoice yet"),
            r("r", "4500018840000010", "5000012862", "WE", "14.11.2026", "96", "-388,250.00", "GR ballast – invoice price variance"),
            r("r", "4500018840000010", "5100003331", "RE", "21.11.2026", "86", "391,900.00", "Invoice Najd Quarries (+3,650.00)"),
            r("g", "4500018855000010", "5000012881", "WE", "18.11.2026", "96", "-1,612,300.00", "GR OCS masts & fittings"),
            r("g", "4500018855000010", "5100003344", "RE", "24.11.2026", "86", "1,612,300.00", "Invoice Riyadh Cables Dist."),
            r("r", "4500018861000020", "5000012915", "WE", "27.11.2026", "96", "-96,480.00", "GR binding wire"),
            r("r", "4500018866000010", "5000012920", "WE", "29.11.2026", "96", "-58,200.00", "GR spacer chairs"),
            { total: ["", "Cleared items", "", "", "", "", "0.00", "SAR", ""] },
            { total: ["", "Open items", "", "", "", "", "-628,630.00", "SAR", ""] },
          ]}
          totals={["", "21300100", "", "", "", "", "-628,630.00", "SAR", ""]} />
      </div>
    </GuiWindow>
  );
}
