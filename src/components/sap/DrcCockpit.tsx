import FioriShell, { Card, Status } from "./FioriShell";

function qrCells(seed: number, size: number) {
  let x = seed;
  const cells: [number, number][] = [];
  const finder = (r: number, c: number) => (r < 7 && c < 7) || (r < 7 && c >= size - 7) || (r >= size - 7 && c < 7);
  for (let r = 0; r < size; r++) for (let c = 0; c < size; c++) {
    if (finder(r, c)) continue;
    x = (x * 1103515245 + 12345) & 0x7fffffff;
    if (x / 0x7fffffff > 0.52) cells.push([r, c]);
  }
  return cells;
}
function Finder({ r, c }: { r: number; c: number }) {
  return <g><rect x={c} y={r} width="7" height="7" fill="#1d2d3e" /><rect x={c + 1} y={r + 1} width="5" height="5" fill="#fff" /><rect x={c + 2} y={r + 2} width="3" height="3" fill="#1d2d3e" /></g>;
}
/** Decorative QR-style stamp (deterministic, not a scannable code). */
function Qr({ seed = 7, size = 21 }: { seed?: number; size?: number }) {
  const cells = qrCells(seed, size);
  return (
    <svg viewBox={`-1 -1 ${size + 2} ${size + 2}`} className="size-full" shapeRendering="crispEdges">
      <rect x="-1" y="-1" width={size + 2} height={size + 2} fill="#fff" />
      {cells.map(([r, c]) => <rect key={`${r}-${c}`} x={c} y={r} width="1" height="1" fill="#1d2d3e" />)}
      <Finder r={0} c={0} /><Finder r={0} c={size - 7} /><Finder r={size - 7} c={0} />
    </svg>
  );
}

const ROWS: [string, string, string, string, string, "Standard" | "Simplified", "pos" | "info" | "crit" | "neg", string][] = [
  ["INV-90048", "90010482", "Saudi Electricity Co.", "08.12.2026", "1,245,800.00", "Standard", "pos", "Cleared"],
  ["INV-90047", "90010481", "NEOM Infrastructure", "08.12.2026", "862,150.00", "Standard", "pos", "Cleared"],
  ["INV-90046", "90010480", "Walk-in · POS 03", "08.12.2026", "4,320.00", "Simplified", "info", "Reported"],
  ["INV-90045", "90010479", "Ma'aden Phosphate", "08.12.2026", "318,900.00", "Standard", "crit", "Submitted"],
  ["INV-90044", "90010478", "Riyadh Metro Co.", "07.12.2026", "2,904,000.00", "Standard", "pos", "Cleared"],
  ["INV-90031", "90010465", "Al Bawani Contracting", "07.12.2026", "96,540.00", "Standard", "neg", "Rejected"],
  ["INV-90043", "90010477", "Aramco Services", "07.12.2026", "1,780,320.00", "Standard", "pos", "Cleared"],
  ["INV-90042", "90010476", "Walk-in · POS 01", "07.12.2026", "1,150.00", "Simplified", "info", "Reported"],
  ["INV-90041", "90010475", "Red Sea Global", "07.12.2026", "644,000.00", "Standard", "pos", "Cleared"],
  ["INV-90040", "90010474", "SWCC Jubail", "06.12.2026", "212,760.00", "Standard", "pos", "Cleared"],
];

export default function DrcCockpit() {
  return (
    <FioriShell title="eDocument Cockpit" crumbs="Document and Reporting Compliance · Saudi Arabia · ZATCA Phase 2 (Integration)" user="NK">
      <div className="flex h-full gap-4 px-8 py-5">
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="grid grid-cols-5 gap-3">
            {[["All", 2486, "neutral"], ["Cleared", 2431, "pos"], ["Reported", 38, "info"], ["Submitted", 11, "crit"], ["Rejected", 6, "neg"]].map(([l, v, t], i) => (
              <div key={l as string} className={`rounded-2xl bg-white px-4 py-3 shadow-[0_0_0_1px_rgba(0,0,0,0.04),0_2px_6px_rgba(34,53,72,0.08)] ${i === 0 ? "ring-2 ring-fiori-brand" : ""}`}>
                <div className="text-[12px] text-fiori-sub">{l}</div>
                <div className={`tabular text-[26px] font-light ${t === "neg" ? "text-fiori-neg" : t === "pos" ? "text-fiori-pos" : ""}`}><span data-count={v}>{(v as number).toLocaleString("en-IN")}</span></div>
              </div>
            ))}
          </div>
          <Card className="mt-4 flex min-h-0 flex-1 flex-col overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3">
              <div className="text-[15px] font-semibold">eDocuments <span className="font-normal text-fiori-sub">(2,486)</span></div>
              <div className="flex gap-2 text-[12.5px]">
                {["Submit", "Resubmit", "Cancel", "Display XML"].map((b, i) => <span key={b} className={`rounded-lg px-3 py-1 ${i === 0 ? "bg-fiori-brand text-white" : "text-fiori-brand ring-1 ring-[#bcd8f5]"}`}>{b}</span>)}
              </div>
            </div>
            <div className="grid grid-cols-[110px_96px_1fr_96px_128px_96px_120px] border-y border-fiori-line bg-[#fafbfc] px-5 py-2 text-[11.5px] font-semibold text-fiori-sub">
              <span>eDocument</span><span>Billing doc.</span><span>Customer</span><span>Date</span><span className="text-right">Amount (SAR)</span><span className="pl-4">Type</span><span>Status</span>
            </div>
            {ROWS.map((r, i) => (
              <div data-row key={r[0]} className={`grid grid-cols-[110px_96px_1fr_96px_128px_96px_120px] items-center border-b border-[#f1f3f5] px-5 py-[9px] text-[12.5px] ${i === 5 ? "bg-[#fff5f6]" : ""}`}>
                <span className="font-mono text-fiori-brand">{r[0]}</span><span className="font-mono text-fiori-sub">{r[1]}</span><span className="truncate">{r[2]}</span><span className="text-fiori-sub">{r[3]}</span><span className="tabular text-right">{r[4]}</span><span className="pl-4 text-fiori-sub">{r[5]}</span><span><Status tone={r[6]}>{r[7]}</Status></span>
              </div>
            ))}
          </Card>
        </div>

        <Card className="flex w-[330px] shrink-0 flex-col p-5">
          <div className="text-[12px] text-fiori-sub">Selected eDocument</div>
          <div className="flex items-center justify-between"><div className="font-mono text-[17px] font-semibold">INV-90044</div><Status tone="pos">Cleared</Status></div>
          <div className="mt-4 rounded-xl border border-fiori-line p-3"><div className="mx-auto size-[150px]"><Qr seed={44} size={25} /></div><div className="mt-2 text-center text-[11px] text-fiori-sub">ZATCA cryptographic stamp · TLV QR</div></div>
          <div className="mt-4 space-y-2.5 text-[12px]">
            {[
              ["Customer", "Riyadh Metro Co."], ["VAT no.", "300 1847 2600 003"], ["Net amount", "2,525,217.39 SAR"], ["VAT 15%", "378,782.61 SAR"],
              ["UUID", "6f1c…b42e-9a07"], ["Invoice hash", "NWZlY2Q0…ZTM1Mg=="], ["Cleared at", "07.12.2026 · 16:42:18"],
            ].map(([k, v]) => (
              <div data-row key={k} className="flex justify-between gap-3"><span className="text-fiori-sub">{k}</span><span className="truncate text-right font-medium">{v}</span></div>
            ))}
          </div>
          <div className="mt-auto rounded-xl bg-[#f5fae5] p-3 text-[12px] text-[#256f14]">
            <div className="font-semibold">Clearance API · 200 OK</div>
            <div className="opacity-80">Response in 1.8s · warnings: none</div>
          </div>
        </Card>
      </div>
    </FioriShell>
  );
}
