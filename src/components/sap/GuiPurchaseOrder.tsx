import { GuiIn, GuiRow, GuiTabs, GuiWindow, TbBtn } from "./parts/Gui";

const ITEMS: [string, string, string, string, string, string, string, string, string][] = [
  ["10", "RB-T16-G60", "Rebar TMT 16 mm Gr 60", "240", "TO", "18.12.2026", "2,960.00", "RS-0110", "1100"],
  ["20", "RB-T25-G60", "Rebar TMT 25 mm Gr 60", "160", "TO", "18.12.2026", "2,985.00", "RS-0110", "1100"],
  ["30", "RB-T12-G60", "Rebar TMT 12 mm Gr 60", "80", "TO", "22.12.2026", "2,940.00", "RS-0110", "1100"],
  ["40", "BW-1.6-ANN", "Binding wire 1.6 mm annealed", "6", "TO", "22.12.2026", "4,150.00", "RS-0120", "1100"],
  ["50", "SP-CHAIR-50", "Rebar spacer chair 50 mm", "12,000", "EA", "22.12.2026", "0.85", "RS-0130", "1100"],
];

/** MM: classic ME21N "Create Purchase Order" with item overview. */
export default function GuiPurchaseOrder() {
  return (
    <GuiWindow title="Standard PO 4500018832 Created by F.ALHARBI" tcode="ME21N" status="Standard PO created under the number 4500018832"
      toolbar={<><TbBtn icon="☰" t="Document Overview On" /><TbBtn icon="🗋" /><TbBtn icon="✓" t="Check" /><TbBtn icon="⎙" t="Print Preview" /><TbBtn icon="✉" t="Messages" /><TbBtn icon="ⓘ" t="Personal Setting" /></>}>
      <div className="flex h-full flex-col gap-2 p-3 text-[13px]">
        <div data-row className="flex items-center gap-2">
          <GuiIn v="NB Standard PO" w={150} ro mono={false} /><GuiIn v="4500018832" w={110} ro />
          <span className="ml-3">Supplier</span><GuiIn v="300045 Gulf Steel Trading Co." w={260} mono={false} />
          <span className="ml-3">Doc. date</span><GuiIn v="08.12.2026" w={92} />
        </div>
        <GuiTabs tabs={["Delivery/Invoice", "Conditions", "Texts", "Address", "Communication", "Partners", "Additional Data", "Org. Data", "Status"]} active={7} />
        <div className="-mt-2 border border-[#9fb0c5] bg-white p-2.5">
          <div className="grid grid-cols-3 gap-x-6">
            <GuiRow l="Purch. Org." w={110}><GuiIn v="1010" w={50} /><span>Al Rimal Purch. KSA</span></GuiRow>
            <GuiRow l="Purch. Group" w={110}><GuiIn v="P01" w={40} /><span>Civil & Structural</span></GuiRow>
            <GuiRow l="Company Code" w={110}><GuiIn v="1000" w={50} /><span>Al Rimal Construction</span></GuiRow>
          </div>
        </div>
        <div data-row className="border border-[#9fb0c5] bg-white">
          <div className="border-b border-[#b9c8d9] bg-[#dfe8f2] px-2.5 py-[3px]">Item Overview</div>
          <div className="grid grid-cols-[22px_46px_28px_28px_120px_1fr_90px_44px_100px_100px_54px_80px_56px] border-b border-[#c3cfdc] bg-[#e7edf4] font-semibold text-[#1f2f44]">
            {["", "Itm", "A", "I", "Material", "Short Text", "PO Qty", "OUn", "Deliv. Date", "Net Price", "Curr", "Matl Grp", "Plnt"].map((h, i) => <span key={i} className={`truncate border-l border-[#c9d4e1] px-1.5 py-[3px] ${[6, 9].includes(i) ? "text-right" : ""}`}>{h}</span>)}
          </div>
          {[...ITEMS, ...Array(3).fill(null)].map((r, i) => (
            <div key={i} className={`grid h-[25px] grid-cols-[22px_46px_28px_28px_120px_1fr_90px_44px_100px_100px_54px_80px_56px] border-b border-[#eef1f5] ${i === 0 ? "bg-[#cfe3f7]" : ""}`}>
              <span className="bg-[#eef2f7]" />
              {r ? [r[0], "P", "", r[1], r[2], r[3], r[4], r[5], r[6], "SAR", r[7], r[8]].map((c, j) => <span key={j} className={`flex items-center truncate border-l border-[#e1e7ee] px-1.5 ${j === 3 ? "font-mono" : ""} ${[5, 8].includes(j) ? "justify-end tabular" : ""} ${j === 1 ? "text-[#6a6d70]" : ""}`}>{c}</span>) : Array.from({ length: 12 }, (_, j) => <span key={j} className="border-l border-[#e1e7ee] bg-white" />)}
            </div>
          ))}
          <div className="flex gap-4 px-2 py-1.5 text-[#2c5f9e]">▣ ⊞ ⊟ ⎘ ▦ <span className="text-[#222]">Default Values</span> <span className="text-[#222]">Addl Planning</span></div>
        </div>
        <div data-row className="flex min-h-0 flex-1 flex-col">
          <div className="flex items-center gap-2 pb-1"><span>Item</span><GuiIn v="[ 10 ] RB-T16-G60, Rebar TMT 16 mm Gr 60" w={330} mono={false} /><span className="text-[#2c5f9e]">▲ ▼</span></div>
          <GuiTabs tabs={["Material Data", "Quantities/Weights", "Delivery Schedule", "Delivery", "Invoice", "Conditions", "Account Assignment", "Texts", "Delivery Address"]} active={6} />
          <div className="-mt-px flex-1 border border-[#9fb0c5] bg-white p-3">
            <div className="grid grid-cols-2 gap-x-8">
              <div>
                <GuiRow l="Acct Assignment Cat." w={140}><GuiIn v="P" w={30} /><span>Project</span></GuiRow>
                <GuiRow l="WBS Element" w={140}><GuiIn v="RMD-2601-02" w={140} /></GuiRow>
                <GuiRow l="G/L Account" w={140}><GuiIn v="51010100" w={100} /><span>Raw materials – steel</span></GuiRow>
              </div>
              <div>
                <GuiRow l="CO Area" w={110}><GuiIn v="A000" w={60} /></GuiRow>
                <GuiRow l="Network" w={110}><GuiIn v="4000318" w={90} /><GuiIn v="0010" w={50} /></GuiRow>
                <GuiRow l="Unloading Point" w={110}><GuiIn v="GATE 3 – DEPOT" w={150} /></GuiRow>
              </div>
            </div>
          </div>
        </div>
      </div>
    </GuiWindow>
  );
}
