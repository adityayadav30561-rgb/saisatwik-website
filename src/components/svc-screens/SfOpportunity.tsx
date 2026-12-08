const SF = { brand: "#0176d3", dark: "#014486", green: "#2e844a", line: "#e5e5e5", sub: "#706e6b", ink: "#181818", bg: "#f3f3f3" };
const STAGES = ["Prospecting", "Qualification", "Needs Analysis", "Proposal", "Negotiation", "Closed"];
const CUR = 3;

/** Salesforce Lightning style opportunity record: header, highlights, path, details and activity timeline. */
export default function SfOpportunity() {
  return (
    <div className="flex h-full w-full flex-col text-[13.5px]" style={{ background: SF.bg, color: SF.ink, fontFamily: "'Salesforce Sans', var(--font-body), system-ui, sans-serif" }}>
      <div className="flex h-[50px] shrink-0 items-center gap-4 bg-white px-5 shadow-[0_1px_0_#d8dde6]">
        <span className="grid size-8 place-items-center rounded-full text-[15px] text-white" style={{ background: SF.brand }}>☁</span>
        <div className="mx-auto flex h-8 w-[520px] items-center rounded-[4px] border px-3" style={{ borderColor: "#c9c9c9", color: SF.sub }}>⌕&nbsp; Search...</div>
        <span className="grid size-8 place-items-center rounded-full bg-[#7f8de1] text-[12px] text-white">RK</span>
      </div>
      <div className="flex h-[40px] shrink-0 items-center gap-1 border-b bg-white px-4" style={{ borderColor: SF.line }}>
        <span className="mr-3 grid grid-cols-3 gap-[2px]">{Array.from({ length: 9 }).map((_, i) => <span key={i} className="size-[3px]" style={{ background: SF.sub }} />)}</span>
        <span className="mr-4 text-[16px]">Sales</span>
        {["Home", "Opportunities", "Leads", "Accounts", "Contacts", "Forecasts", "Reports", "Dashboards"].map((t, i) => <span key={t} className={`px-3 py-2.5 ${i === 1 ? "border-b-[3px] font-semibold" : ""}`} style={i === 1 ? { borderColor: SF.brand } : undefined}>{t} ⌄</span>)}
      </div>
      <div className="min-h-0 flex-1 overflow-hidden p-3" style={{ background: "linear-gradient(180deg,#cfe9fe 0,#f3f3f3 220px)" }}>
        <div className="rounded-[4px] border bg-white px-4 py-3" style={{ borderColor: "#dddbda" }}>
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-[4px] text-white" style={{ background: "#ff5d2d" }}>♛</span>
            <div><div className="text-[12px]" style={{ color: SF.sub }}>Opportunity</div><div className="text-[18px] font-bold">Al Noor Contracting – Fleet Telematics Rollout</div></div>
            <span className="ml-auto flex">{["Follow", "Edit", "New Quote", "Clone"].map((b, i) => <span key={b} className={`border px-4 py-1.5 ${i ? "-ml-px" : ""}`} style={{ borderColor: "#c9c9c9", color: SF.brand }}>{b}</span>)}</span>
          </div>
          <div className="mt-3 grid grid-cols-5 gap-6 text-[12.5px]">
            {[["Account Name", "Al Noor Contracting"], ["Close Date", "28/01/2027"], ["Amount", "SAR 2,450,000.00"], ["Opportunity Owner", "Rahul Krishnan"], ["Probability (%)", "60%"]].map(([l, v]) => <div key={l}><div style={{ color: SF.sub }}>{l}</div><div className="mt-0.5" style={{ color: l === "Account Name" || l === "Opportunity Owner" ? SF.brand : SF.ink }}>{v}</div></div>)}
          </div>
        </div>
        <div className="mt-3 flex items-center gap-4 rounded-[4px] border bg-white px-4 py-3" style={{ borderColor: "#dddbda" }}>
          <div className="flex flex-1">
            {STAGES.map((s, i) => (
              <div key={s} className="relative -ml-2 flex h-8 flex-1 items-center justify-center text-[13px] first:ml-0" style={{ clipPath: i === 0 ? "polygon(0 0,calc(100% - 12px) 0,100% 50%,calc(100% - 12px) 100%,0 100%)" : "polygon(0 0,calc(100% - 12px) 0,100% 50%,calc(100% - 12px) 100%,0 100%,12px 50%)", background: i < CUR ? SF.green : i === CUR ? SF.dark : "#ecebea", color: i <= CUR ? "#fff" : SF.ink, borderRadius: i === 0 ? "16px 0 0 16px" : undefined }}>
                {i < CUR ? "✓" : s}
              </div>
            ))}
          </div>
          <span className="rounded-[4px] px-4 py-1.5 text-white" style={{ background: SF.brand }}>✓ Mark Stage as Complete</span>
        </div>
        <div className="mt-3 grid grid-cols-[1.35fr_1fr] gap-3">
          <div className="rounded-[4px] border bg-white" style={{ borderColor: "#dddbda" }}>
            <div className="flex gap-6 border-b px-4 pt-3 text-[14px]" style={{ borderColor: SF.line }}>{["Related", "Details", "Products"].map((t, i) => <span key={t} className={`pb-2 ${i === 1 ? "border-b-2 font-semibold" : ""}`} style={i === 1 ? { borderColor: SF.brand } : undefined}>{t}</span>)}</div>
            <div className="grid grid-cols-2 gap-x-8 px-4 py-2">
              {[["Opportunity Name", "Fleet Telematics Rollout"], ["Type", "New Business"], ["Lead Source", "Partner Referral"], ["Next Step", "Commercial review with CFO"], ["Region", "KSA – Central"], ["Competitor", "Incumbent vendor"], ["Products", "420 vehicle units · 3-yr licence"], ["Forecast Category", "Best Case"]].map(([l, v]) => (
                <div data-row key={l} className="border-b py-2.5" style={{ borderColor: SF.line }}><div className="text-[12px]" style={{ color: SF.sub }}>{l}</div><div className="mt-0.5">{v}</div></div>
              ))}
            </div>
          </div>
          <div className="rounded-[4px] border bg-white px-4 py-3" style={{ borderColor: "#dddbda" }}>
            <div className="flex gap-2">{["Log a Call", "New Task", "New Event", "Email"].map((b) => <span key={b} className="border px-2.5 py-1 text-[12.5px]" style={{ borderColor: "#c9c9c9" }}>{b}</span>)}</div>
            <div className="mt-4 text-[13px] font-semibold">Upcoming &amp; Overdue</div>
            {[["#4bc076", "Call", "Commercial review with CFO", "Tomorrow"], ["#7f8de1", "Event", "Solution demo – Riyadh HQ", "14 Dec"], ["#48c3cc", "Email", "Proposal v3 sent to procurement", "2 Dec"], ["#4bc076", "Call", "Discovery call – fleet manager", "24 Nov"]].map(([c, k, t, d]) => (
              <div data-row key={t} className="mt-3 flex gap-3">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-[4px] text-[11px] text-white" style={{ background: c }}>{k[0]}</span>
                <div className="flex-1"><div style={{ color: SF.brand }}>{t}</div><div className="text-[12px]" style={{ color: SF.sub }}>{k} · Rahul Krishnan</div></div>
                <span className="text-[12px]" style={{ color: SF.sub }}>{d}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
