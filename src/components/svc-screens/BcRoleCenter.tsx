const BC = { head: "#1f1f1f", teal: "#00838f", cue: "#0e7c86", line: "#e1e1e1", sub: "#605e5c", ink: "#212121", link: "#00749e" };

const CUES: [string, string, boolean?][] = [["Sales This Month", "1,284,600"], ["Overdue Sales Invoice Amount", "92,410", true], ["Overdue Purch. Invoice Amount", "38,250"], ["Ongoing Sales Quotes", "14"], ["Sales Orders – Open", "37"], ["Purchase Orders – Open", "22"], ["Ongoing Sales Invoices", "9"], ["Vendors – Payment on Hold", "2", true]];
const CUST: [string, string, number][] = [["Al Noor Contracting", "C10020", 412.8], ["Gulf Steel Trading", "C10044", 318.4], ["Riyadh Facilities Co.", "C10051", 264.9], ["Eastern Medical Supplies", "C10063", 198.2], ["Doha Fit-Out WLL", "C10071", 142.6]];

/** Dynamics 365 Business Central style Role Center (Business Manager): navigation, headline, activity cues and a customer chart. */
export default function BcRoleCenter() {
  return (
    <div className="flex h-full w-full flex-col text-[14px]" style={{ background: "#fff", color: BC.ink, fontFamily: "'Segoe UI', var(--font-body), system-ui, sans-serif" }}>
      <div className="flex h-[48px] shrink-0 items-center gap-4 px-5 text-white" style={{ background: BC.head }}>
        <span className="grid grid-cols-3 gap-[3px]">{Array.from({ length: 9 }).map((_, i) => <span key={i} className="size-[4px] bg-white/80" />)}</span>
        <span className="font-semibold">Business Central</span><span className="text-white/40">|</span><span className="text-white/80">Al Rimal Trading Co.</span>
        <span className="ml-auto flex items-center gap-5 text-white/80"><span>⌕</span><span>🔔</span><span>⚙</span><span className="grid size-8 place-items-center rounded-full bg-[#6b4f9e] text-[12px] text-white">RK</span></span>
      </div>
      <div className="border-b px-8 pt-4" style={{ borderColor: BC.line }}>
        <div className="flex items-center gap-7 text-[14px]">
          <span className="text-[18px] font-semibold">Al Rimal Trading Co.</span>
          {["Finance", "Cash Management", "Sales", "Purchasing", "Inventory", "Setup & Extensions"].map((m) => <span key={m}>{m} ⌄</span>)}
        </div>
        <div className="mt-3 flex gap-6 pb-3 text-[13.5px]" style={{ color: BC.link }}>
          {["+ Sales Quote", "+ Sales Order", "+ Sales Invoice", "+ Purchase Quote", "+ Purchase Order", "+ Purchase Invoice"].map((a) => <span key={a}>{a}</span>)}
        </div>
      </div>
      <div className="min-h-0 flex-1 overflow-hidden px-8 py-6" style={{ background: "#faf9f8" }}>
        <div data-row className="text-[28px] font-light">Good morning, Rahul!</div>
        <div data-row className="mt-1" style={{ color: BC.sub }}>Your sales this month are <b style={{ color: BC.ink }}>14% higher</b> than the same period last year. 3 customers have invoices more than 30 days overdue.</div>
        <div className="mt-6 text-[15px] font-semibold">Activities</div>
        <div className="mt-3 grid grid-cols-8 gap-3">
          {CUES.map(([l, v, warn]) => (
            <div data-row key={l} className="flex h-[118px] flex-col justify-between p-3 text-white" style={{ background: warn ? "#c0392b" : BC.cue }}>
              <span className="text-[12.5px] leading-snug">{l}</span><span className="text-[26px] font-light">{v}</span>
            </div>
          ))}
        </div>
        <div className="mt-6 grid grid-cols-[1.2fr_1fr] gap-6">
          <div className="border bg-white p-5" style={{ borderColor: BC.line }}>
            <div className="font-semibold">Top Five Customers by Sales Value <span className="font-normal" style={{ color: BC.sub }}>(SAR thousands)</span></div>
            <div className="mt-4 space-y-3">
              {CUST.map(([n, , v]) => <div data-row key={n} className="grid grid-cols-[190px_1fr_60px] items-center gap-3 text-[13.5px]"><span>{n}</span><div className="h-5"><div data-grow-x className="h-full" style={{ width: `${(v / 412.8) * 100}%`, background: BC.teal }} /></div><span className="text-right tabular-nums">{v}</span></div>)}
            </div>
          </div>
          <div className="border bg-white" style={{ borderColor: BC.line }}>
            <div className="px-5 pt-4 font-semibold">Customers</div>
            <div className="mt-2 grid grid-cols-[90px_1fr_110px] gap-3 border-b px-5 py-2 text-[12.5px] font-semibold" style={{ borderColor: BC.line, color: BC.sub }}><span>No.</span><span>Name</span><span className="text-right">Balance Due</span></div>
            {CUST.map(([n, no, v], i) => <div data-row key={no} className="grid grid-cols-[90px_1fr_110px] gap-3 border-b px-5 py-2.5 text-[13.5px]" style={{ borderColor: BC.line }}><span style={{ color: BC.link }}>{no}</span><span>{n}</span><span className="text-right tabular-nums">{(v * (0.18 + i * 0.03) * 1000).toLocaleString("en-US", { maximumFractionDigits: 0 })}</span></div>)}
          </div>
        </div>
      </div>
    </div>
  );
}
