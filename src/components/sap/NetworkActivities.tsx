import FioriShell from "./FioriShell";

/** Value-help input as in a Fiori 2.0 filter bar. */
function Field({ label, token, value }: { label: string; token?: string; value?: string }) {
  return (
    <div className="min-w-0">
      <div className="text-[14px] text-[#666]">{label}</div>
      <div className="mt-1.5 flex h-[34px] items-center gap-2 border border-[#bfbfbf] bg-white px-1.5">
        {token && <span className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#bfbfbf] bg-[#f2f2f2] px-1.5 py-[1px] text-[13px] text-[#32363a]">{token}<span className="grid size-[13px] place-items-center rounded-full border border-[#6a6d70] text-[8px] leading-none text-[#6a6d70]">✕</span></span>}
        {value && <span className="px-1 text-[14px]">{value}</span>}
        <svg viewBox="0 0 16 16" className="ml-auto size-[15px] text-[#0a6ed1]" fill="none" stroke="currentColor" strokeWidth="1.2"><rect x="2.5" y="5.5" width="8" height="8" /><path d="M5.5 5.5v-3h8v8h-3" /></svg>
      </div>
    </div>
  );
}
function Box({ on = false }: { on?: boolean }) {
  return <span className={`grid size-[17px] place-items-center border ${on ? "border-[#0a6ed1] text-[#0a6ed1]" : "border-[#bfbfbf]"} bg-white text-[12px] leading-none`}>{on && "✓"}</span>;
}
const Sort = () => <svg viewBox="0 0 12 12" className="size-[12px] text-[#6a6d70]" fill="none" stroke="currentColor"><path d="M2 4h8M3 7h6M4.5 10h3" /></svg>;

const ROWS: [string, string, string, string, string, string, string, string, string][] = [
  ["01", "Enabling works & site mobilisation", "4000312", "Site establishment", "Temporary site offices", "0010", "CNF", "05.07.2026", "100"],
  ["01", "Enabling works & site mobilisation", "4000312", "Site establishment", "Utilities diversion", "0020", "CNF", "19.07.2026", "100"],
  ["02", "Depot shed – substructure", "4000318", "Piling & foundations", "Bored piles 900 mm", "0010", "PCNF", "02.08.2026", "86"],
  ["02", "Depot shed – substructure", "4000318", "Piling & foundations", "Pile caps & ground beams", "0020", "PCNF", "30.08.2026", "54"],
  ["03", "Depot shed – steel structure", "4000321", "Structural steel", "Steel procurement (Gulf Steel)", "0010", "REL", "14.09.2026", "40"],
  ["03", "Depot shed – steel structure", "4000321", "Structural steel", "Erection – bays 1–12", "0020", "REL", "11.10.2026", "12"],
  ["03", "Depot shed – steel structure", "4000322", "Roofing & cladding", "Roof sheeting", "0010", "REL", "08.11.2026", "0"],
  ["04", "Stabling yard track works", "4000327", "Trackwork", "Ballast & sleepers", "0010", "REL", "01.11.2026", "18"],
  ["04", "Stabling yard track works", "4000327", "Trackwork", "Turnouts installation", "0020", "CRTD", "06.12.2026", "0"],
  ["05", "Overhead catenary system", "4000331", "OCS installation", "Mast foundations", "0010", "CRTD", "10.01.2027", "0"],
  ["06", "Systems integration & testing", "4000335", "T&C", "Signalling interface tests", "0010", "CRTD", "14.03.2027", "0"],
  ["06", "Systems integration & testing", "4000335", "T&C", "Dynamic testing – depot", "0020", "CRTD", "18.04.2027", "0"],
  ["06", "Systems integration & testing", "4000336", "Handover", "Snag list & handover", "0010", "CRTD", "30.05.2027", "0"],
  ["06", "Systems integration & testing", "4000336", "Handover", "As-built documentation", "0020", "CRTD", "15.06.2027", "0"],
];
const STATUS_TONE: Record<string, string> = { CNF: "text-[#2b7d2b]", PCNF: "text-[#e9730c]", REL: "text-[#0a6ed1]", CRTD: "text-[#6a6d70]" };

/** SAP PS / EPPM list report, modelled on the standard "Network Activity Overview" app. */
export default function NetworkActivities() {
  return (
    <FioriShell title="Network Activity Overview">
      <div className="flex h-full flex-col">
        <div className="shrink-0 bg-[#eef3f8] px-6 pb-5 pt-4">
          <div className="flex items-center gap-3 text-[24px] text-[#32363a]">Standard *<svg viewBox="0 0 24 24" className="size-5 text-[#0a6ed1]" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m6 9 6 6 6-6" /></svg>
            <span className="ml-auto flex gap-5 text-[14px] text-[#0a6ed1]"><span>Adapt Filters (2)</span><span className="rounded-[3px] bg-[#0a6ed1] px-4 py-1.5 text-white">Go</span></span>
          </div>
          <div className="mt-4 grid grid-cols-5 gap-5">
            <Field label="Project Definition:" token="RMD-2601" />
            <Field label="WBS Element:" />
            <Field label="Level:" />
            <Field label="Network:" />
            <Field label="Activity:" />
          </div>
        </div>
        <div className="relative h-px shrink-0 bg-[#c7d4e2]"><span className="absolute left-1/2 top-1/2 grid h-[22px] w-[38px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[3px] border border-[#b5c7da] bg-[#dbe6f2] text-[#0a6ed1]"><svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m6 15 6-6 6 6" /></svg></span></div>
        <div className="min-h-0 flex-1 bg-[#fafafa] px-6 pt-5">
          <div className="flex items-center gap-4 pb-3">
            <span className="text-[21px] text-[#32363a]">Network Activities (124)</span>
            <span className="h-6 w-px bg-[#d9d9d9]" />
            <span className="flex items-center gap-2 text-[21px] text-[#0a6ed1]">Riyadh Depot – critical path<svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m6 9 6 6 6-6" /></svg></span>
            <span className="ml-auto flex items-center gap-5 text-[14px] text-[#0a6ed1]"><span>Confirm</span><span>Change Dates</span><span>Export to Spreadsheet</span><span className="text-[#6a6d70]">⚙</span></span>
          </div>
          <div className="border border-[#e5e5e5] bg-white text-[14.5px]">
            <div className="grid grid-cols-[44px_165px_1.35fr_150px_150px_1.1fr_1.45fr_80px_100px_120px_90px] items-center border-b border-[#d9d9d9] bg-[#f7f7f7] text-[#32363a]">
              <span className="grid place-items-center py-3"><Box /></span>
              {["Project Definition", "WBS Element Name", "WBS Element", "Network", "Network Name", "Activity Name", "Activity", "Status", "Earliest Finish", "% Compl."].map((h, i) => (
                <span key={h} className={`flex items-center justify-between gap-1 border-l border-[#e5e5e5] px-3 py-3 ${i > 6 ? "justify-end" : ""}`}>{h}{[0, 2, 3, 6].includes(i) && <Sort />}</span>
              ))}
            </div>
            {ROWS.map((r, i) => (
              <div data-row key={i} className={`grid grid-cols-[44px_165px_1.35fr_150px_150px_1.1fr_1.45fr_80px_100px_120px_90px] items-center border-b border-[#e5e5e5] ${i === 5 ? "bg-[#e5f0fa]" : ""}`}>
                <span className="grid place-items-center py-[11px]"><Box on={i === 5} /></span>
                <span className="truncate px-3 text-[#0a6ed1]">RMD-2601</span>
                <span className="truncate px-3">{r[1]}</span>
                <span className="truncate px-3 text-[#0a6ed1]">RMD-2601-{r[0]}</span>
                <span className="px-3 text-[#0a6ed1]">{r[2]}</span>
                <span className="truncate px-3">{r[3]}</span>
                <span className="truncate px-3">{r[4]}</span>
                <span className="px-3 text-right">{r[5]}</span>
                <span className={`px-3 text-right ${STATUS_TONE[r[6]]}`}>{r[6]}</span>
                <span className="px-3 text-right tabular">{r[7]}</span>
                <span className="flex items-center justify-end gap-2 px-3 tabular"><span className="h-[6px] w-10 bg-[#e5e5e5]"><span data-grow-x className="block h-full bg-[#0a6ed1]" style={{ width: `${r[8]}%` }} /></span>{r[8]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </FioriShell>
  );
}
