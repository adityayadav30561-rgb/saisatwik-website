import { GuiGroup, GuiIn, GuiRow, GuiTabs, GuiWindow, TbBtn } from "./parts/Gui";

const TREE: [number, string, string, string?][] = [
  [0, "📁", "RMD-2601 Riyadh Metro Depot Expansion"],
  [1, "▣", "RMD-2601-01 Enabling works & mobilisation"],
  [1, "▣", "RMD-2601-02 Depot shed – substructure"],
  [2, "⚙", "4000318 Piling & foundations"],
  [3, "▸", "0010 Bored piles 900 mm"],
  [3, "▸", "0020 Pile caps & ground beams"],
  [1, "▣", "RMD-2601-03 Depot shed – steel structure", "sel"],
  [2, "⚙", "4000321 Structural steel"],
  [3, "▸", "0010 Steel procurement"],
  [3, "▸", "0020 Erection – bays 1–12"],
  [2, "⚙", "4000322 Roofing & cladding"],
  [3, "◆", "0030 Milestone: Shed weathertight"],
  [1, "▣", "RMD-2601-04 Stabling yard track works"],
  [1, "▣", "RMD-2601-05 Overhead catenary system"],
  [1, "▣", "RMD-2601-06 Systems integration & testing"],
];

/** PS: classic CJ20N Project Builder, structure tree left and WBS element detail right. */
export default function GuiProjectBuilder() {
  return (
    <GuiWindow title="Project Builder: Project RMD-2601" tcode="CJ20N" status="Project RMD-2601 saved"
      toolbar={<><TbBtn icon="☰" /><TbBtn icon="▣" t="Create" /><TbBtn icon="⊟" /><TbBtn icon="⧉" /><TbBtn icon="↺" /><TbBtn icon="▦" t="Gantt" /><TbBtn icon="Σ" t="Costs" /><TbBtn icon="✓" t="Check" /><TbBtn icon="⚑" t="Status" /></>}>
      <div className="flex h-full gap-2 p-2 text-[13px]">
        <div className="flex w-[460px] shrink-0 flex-col border border-[#9fb0c5] bg-white">
          <div className="grid grid-cols-[1fr_90px] border-b border-[#c3cfdc] bg-[#e7edf4] px-2 py-[3px] font-semibold"><span>Structure</span><span>Identification</span></div>
          <div className="py-1">
            {TREE.map(([lvl, ic, t, sel], i) => (
              <div data-row key={i} className={`flex h-[25px] items-center gap-1.5 pr-2 ${sel ? "bg-[#cfe3f7]" : ""}`} style={{ paddingLeft: 8 + lvl * 18 }}>
                <span className="w-3 text-[11px] text-[#5a6b80]">{lvl < 3 ? "▾" : ""}</span>
                <span className={`w-4 text-center text-[12px] ${ic === "◆" ? "text-[#e9730c]" : ic === "⚙" ? "text-[#2c5f9e]" : "text-[#c18a1d]"}`}>{ic}</span>
                <span className="truncate">{t}</span>
              </div>
            ))}
          </div>
          <div className="mt-auto border-t border-[#c3cfdc] bg-[#f4f7fb] px-2 py-1 text-[#33465f]">Templates · Worklist</div>
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          <div data-row className="mb-2 flex items-center gap-2"><span className="w-[110px]">WBS element</span><GuiIn v="RMD-2601-03" w={130} /><GuiIn v="Depot shed – steel structure" w={300} mono={false} /><span className="text-[#2c5f9e]">⇅</span></div>
          <GuiTabs tabs={["Basic Data", "Dates", "Assignments", "Control", "Progress", "Long Text", "Superior Project"]} />
          <div className="-mt-px flex-1 space-y-3 border border-[#9fb0c5] bg-white p-3">
            <GuiGroup t="Status">
              <div className="flex items-center gap-2"><span className="w-[120px]">System Status</span><GuiIn v="REL  AALK  BUDG  SETC" w={230} ro /><span className="ml-4">User status</span><GuiIn v="EXEC" w={80} /></div>
            </GuiGroup>
            <GuiGroup t="Organization">
              <div className="grid grid-cols-2 gap-x-6">
                <div><GuiRow l="Proj. type" w={120}><GuiIn v="C2" w={40} /><span>Construction – capital</span></GuiRow><GuiRow l="Priority" w={120}><GuiIn v="1" w={30} /><span>Very high</span></GuiRow><GuiRow l="Resp. cost cntr" w={120}><GuiIn v="1100310" w={90} /></GuiRow></div>
                <div><GuiRow l="Person resp." w={120}><GuiIn v="00041" w={60} /><span>F. Al-Harbi</span></GuiRow><GuiRow l="Applicant no." w={120}><GuiIn w={60} /></GuiRow><GuiRow l="Req. cost center" w={120}><GuiIn w={90} /></GuiRow></div>
              </div>
            </GuiGroup>
            <GuiGroup t="Operative indicators">
              <div className="flex gap-8">{["Planning element", "Acct asst elem.", "Billing element", "Statistical"].map((t, i) => <span key={t} className="flex items-center gap-2"><span className="grid size-[13px] place-items-center border border-[#8c9db3] bg-white text-[10px]">{i < 2 ? "✓" : ""}</span>{t}</span>)}</div>
            </GuiGroup>
            <GuiGroup t="Dates">
              <div className="grid grid-cols-3 gap-x-6">
                <GuiRow l="Basic start" w={90}><GuiIn v="14.08.2026" w={92} /></GuiRow><GuiRow l="Basic fin." w={90}><GuiIn v="20.12.2026" w={92} /></GuiRow><GuiRow l="Duration" w={90}><GuiIn v="128" w={50} /><span>DAY</span></GuiRow>
                <GuiRow l="Fcst start" w={90}><GuiIn v="14.08.2026" w={92} /></GuiRow><GuiRow l="Fcst finish" w={90}><GuiIn v="18.01.2027" w={92} /></GuiRow><GuiRow l="Act. start" w={90}><GuiIn v="17.08.2026" w={92} ro /></GuiRow>
              </div>
            </GuiGroup>
            <GuiGroup t="Costs (SAR)">
              <div className="grid grid-cols-4 gap-x-4">{[["Budget", "38,200,000.00"], ["Plan", "37,850,000.00"], ["Actual", "34,012,880.40"], ["Commitment", "6,140,500.00"]].map(([l, v]) => <GuiRow key={l} l={l} w={80}><GuiIn v={v} w={130} ro /></GuiRow>)}</div>
            </GuiGroup>
          </div>
        </div>
      </div>
    </GuiWindow>
  );
}
