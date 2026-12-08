/** Classic SAP GUI for Windows (Belize theme), modelled on MM02 "Change Material" with the F1 Technical Information pop-up. */

function In({ v = "", w = 120, ro = false, mono = true }: { v?: string; w?: number; ro?: boolean; mono?: boolean }) {
  return <span className={`inline-flex h-[23px] shrink-0 items-center border px-1.5 text-[13px] ${ro ? "border-[#bcc8d6] bg-[#eaeff5]" : "border-[#8c9db3] bg-white"} ${mono ? "font-mono tracking-tight" : ""}`} style={{ width: w }}>{v}</span>;
}
function Row({ l, children, w = 150 }: { l: string; children: React.ReactNode; w?: number }) {
  return <div className="flex h-[27px] items-center gap-2"><span className="shrink-0 text-[13px] text-[#222]" style={{ width: w }}>{l}</span>{children}</div>;
}
function Group({ t, children }: { t: string; children: React.ReactNode }) {
  return (
    <div data-row className="border border-[#b9c8d9] bg-[#f7f9fc]">
      <div className="border-b border-[#b9c8d9] bg-[#dfe8f2] px-2.5 py-[3px] text-[13px] text-[#1f2f44]">{t}</div>
      <div className="px-2.5 py-2">{children}</div>
    </div>
  );
}
function TbBtn({ icon, t }: { icon: string; t?: string }) {
  return <span className="flex items-center gap-1.5 text-[13px] text-[#1f2f44]"><span className="text-[15px] text-[#2c5f9e]">{icon}</span>{t}</span>;
}
function PopGroup({ t, rows }: { t: string; rows: [string, string, number?, boolean?][] }) {
  return (
    <div className="border border-[#b9c8d9]">
      <div className="border-b border-[#b9c8d9] bg-[#dfe8f2] px-2.5 py-[3px] text-[13px]">{t}</div>
      <div className="space-y-1 px-2.5 py-2">
        {rows.map(([l, v, w, plain]) => <Row key={l} l={l} w={130}>{plain ? <span className="text-[13px]">{v}</span> : <In v={v} w={w ?? 220} ro />}</Row>)}
      </div>
    </div>
  );
}

export default function GuiMaterial() {
  return (
    <div className="sap-ui relative flex h-full w-full flex-col bg-[#eef2f7] text-[#222]">
      <div className="flex h-[46px] shrink-0 items-center gap-3 border-b border-[#c9d4e1] bg-gradient-to-b from-white to-[#eaf0f6] px-3">
        <span className="grid h-[26px] w-[34px] place-items-center rounded-[2px] border border-[#9fb0c5] bg-[#f5d98b] text-[13px]">▤</span>
        <span className="text-[21px] font-bold italic text-[#1b2f55]">Change Material RB-T16-G60 (Raw Material)</span>
      </div>
      <div className="flex h-[36px] shrink-0 items-center gap-6 border-b border-[#c9d4e1] bg-[#f4f7fb] px-4">
        <TbBtn icon="⧉" /><TbBtn icon="⇨" t="Additional Data" /><TbBtn icon="⊞" t="Org. Levels" /><TbBtn icon="✓" t="Check Screen Data" /><TbBtn icon="🔒" />
      </div>
      <div className="flex min-h-0 flex-1 gap-4 p-3">
        <div className="flex w-[780px] shrink-0 flex-col">
          <div className="flex items-end gap-[2px] pl-2 text-[13px]">
            {["Basic data 1", "Basic data 2", "Purchasing", "MRP 1", "Plant data / stor. 1", "Accounting 1"].map((t, i) => (
              <span key={t} className={`rounded-t-[3px] border border-b-0 px-3 ${i === 0 ? "border-[#9fb0c5] bg-white py-[5px] font-semibold" : "border-[#b9c8d9] bg-[#dbe4ee] py-[3px] text-[#33465f]"}`}>{i === 0 && "◉ "}{t}</span>
            ))}
          </div>
          <div className="flex-1 space-y-3 border border-[#9fb0c5] bg-white p-3">
            <div data-row className="flex items-center gap-2"><span className="w-[90px] text-[13px]">Material</span><In v="RB-T16-G60" w={130} ro /><In v="Rebar TMT 16 mm Grade 60 (ASTM A615)" w={330} mono={false} /><span className="grid size-[22px] place-items-center bg-[#2c5f9e] text-[12px] font-bold italic text-white">i</span></div>
            <Group t="General data">
              <div className="grid grid-cols-2 gap-x-6">
                <div>
                  <Row l="Base Unit of Measure"><In v="TO" w={44} /><span className="text-[13px]">tonne</span></Row>
                  <Row l="Old material number"><In w={160} /></Row>
                  <Row l="Division"><In v="10" w={32} /></Row>
                  <Row l="Product allocation"><In w={160} /></Row>
                  <Row l="X-plant matl status"><In w={32} /></Row>
                  <Row l=""><span className="flex items-center gap-2 text-[13px]"><span className="size-[13px] border border-[#8c9db3] bg-white" />Assign effect. vals</span></Row>
                </div>
                <div>
                  <Row l="Material Group" w={130}><In v="RS-0110" w={90} /></Row>
                  <Row l="Ext. Matl Group" w={130}><In w={160} /></Row>
                  <Row l="Lab/Office" w={130}><In w={32} /></Row>
                  <Row l="Prod.hierarchy" w={130}><In v="003100010500000115" w={170} /></Row>
                  <Row l="Valid from" w={130}><In w={100} /></Row>
                  <Row l="GenItemCatGroup" w={130}><In v="NORM" w={50} ro /><span className="text-[13px]">Standard item</span></Row>
                </div>
              </div>
            </Group>
            <Group t="Dimensions/EANs">
              <div className="grid grid-cols-2 gap-x-6">
                <div>
                  <Row l="Gross Weight"><In v="1.000" w={130} /></Row>
                  <Row l="Net Weight"><In v="1.000" w={130} /></Row>
                  <Row l="Volume"><In w={130} /></Row>
                  <Row l="Size/dimensions"><In v="16 MM X 12 M" w={170} /></Row>
                </div>
                <div>
                  <Row l="Weight unit" w={130}><In v="TO" w={36} /></Row>
                  <Row l="" w={130}><span /></Row>
                  <Row l="Volume unit" w={130}><In w={36} /></Row>
                  <Row l="EAN Category" w={130}><In w={36} /></Row>
                </div>
              </div>
            </Group>
            <Group t="Packaging material data">
              <Row l="Matl Grp Pack.Matls"><In w={44} /></Row>
              <Row l="Ref. mat. for pckg"><In w={160} /></Row>
            </Group>
            <Group t="Basic Data Texts"><div className="h-[22px] text-[13px] text-[#6a6d70]">EN  Deformed steel bar, hot-rolled, for RC works – Riyadh Depot</div></Group>
          </div>
        </div>
        <div data-pop className="mt-10 h-fit w-[500px] border border-[#8ea3bd] bg-[#f4f7fb] shadow-[0_8px_30px_rgba(16,36,79,0.25)]">
          <div className="flex items-center justify-between border-b border-[#9fb0c5] bg-gradient-to-b from-[#e8f0f8] to-[#d5e2ef] px-3 py-1.5 text-[14px]"><span>⧉ Technical Information</span><span className="grid size-[18px] place-items-center bg-[#2c5f9e] text-[11px] text-white">✕</span></div>
          <div className="space-y-3 p-3">
            <PopGroup t="Screen Data" rows={[["Program Name", "SAPLMGD1"], ["Screen Number", "2001", 44]]} />
            <PopGroup t="GUI Data" rows={[["Program Name", "SAPLMGMM"], ["Status", "DATE00", 140]]} />
            <PopGroup t="Field Data" rows={[["Table Name", "MARA"], ["Table category", "Transparent table", 0, true], ["Field Name", "MEINS"], ["Data Element", "MEINS"]]} />
            <PopGroup t="Field Description for Batch Input" rows={[["Screen Field", "MARA-MEINS"], ["Program Name", "SAPLMGMM"], ["Screen Number", "4004", 44]]} />
            <div className="flex justify-end gap-1.5 pt-1 text-[13px]"><span className="border border-[#8c9db3] bg-white px-2 text-[#2b7d2b]">✔</span><span className="border border-[#8c9db3] bg-white px-2.5">Navigate</span><span className="border border-[#8c9db3] bg-white px-2 text-[#bb0000]">✖</span></div>
          </div>
        </div>
      </div>
      <div className="flex h-[30px] shrink-0 items-center justify-end gap-3 border-t border-[#c9d4e1] bg-[#f4f7fb] px-4 text-[13px] text-[#33465f]">
        <span className="mr-auto text-[#2b7d2b]">✔ Material RB-T16-G60 changed</span>
        <span>▷</span><span className="font-mono">MM02</span><span>▾</span><span className="text-[#6a6d70]">S4P (1) 100</span>
      </div>
    </div>
  );
}
