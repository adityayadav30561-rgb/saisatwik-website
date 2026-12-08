/**
 * SAP Business One (desktop client, current "Belize-like" B1 skin): grey-blue main window, menu bar,
 * icon toolbar, and forms with label/field pairs, orange "golden arrow" link icons and a line matrix.
 * The company shown is fictional; no SAP logo is drawn.
 */
export const B1 = { frame: "#dde3ea", bar: "#f3f5f7", line: "#b8c2cc", field: "#ffffff", ro: "#eef1f4", text: "#2b2f33", label: "#4b5560", gold: "#f0a400", sel: "#fde8a6", head: "#e8edf2" };

export function B1Window({ company, children, status }: { company: string; children: React.ReactNode; status?: string }) {
  return (
    <div className="sap-ui flex h-full w-full flex-col text-[13px]" style={{ background: B1.frame, color: B1.text }}>
      <div className="flex h-[30px] shrink-0 items-center px-3 text-[12.5px] text-white" style={{ background: "#3a5670" }}>
        <span className="font-semibold">Business One</span><span className="ml-3 text-white/70">{company}</span>
        <span className="ml-auto flex gap-4 text-white/80"><span>—</span><span>□</span><span>✕</span></span>
      </div>
      <div className="flex h-[26px] shrink-0 items-center gap-5 px-3 text-[13px]" style={{ background: B1.bar }}>
        {["File", "Edit", "View", "Data", "Goto", "Modules", "Tools", "Window", "Help"].map((m) => <span key={m}>{m}</span>)}
      </div>
      <div className="flex h-[34px] shrink-0 items-center gap-1 border-b px-2" style={{ background: B1.bar, borderColor: B1.line }}>
        {["◧", "🖨", "✉", "⬇", "|", "🔍", "＋", "|", "⏮", "◀", "▶", "⏭", "|", "⧉", "⇥", "📎", "|", "⚙", "📊"].map((t, i) => t === "|" ? <span key={i} className="mx-1 h-5 w-px bg-[#c4ccd4]" /> : <span key={i} className="grid h-[24px] w-[26px] place-items-center rounded-[2px] text-[13px] text-[#4b5560]">{t}</span>)}
      </div>
      <div className="relative min-h-0 flex-1 p-3">{children}</div>
      <div className="flex h-[24px] shrink-0 items-center border-t px-3 text-[12px]" style={{ background: B1.bar, borderColor: B1.line, color: B1.label }}>{status ?? "Ready"}<span className="ml-auto">manager · 08.12.2026 · 10:44</span></div>
    </div>
  );
}

export function B1Form({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`flex flex-col border bg-[#f7f9fb] shadow-[2px_3px_10px_rgba(0,0,0,.18)] ${className}`} style={{ borderColor: "#8fa1b3" }}>
      <div className="flex h-[26px] shrink-0 items-center px-2.5 text-[13px] font-semibold" style={{ background: "linear-gradient(#e9eef3,#d8e0e8)" }}>{title}<span className="ml-auto flex gap-3 font-normal text-[#4b5560]"><span>—</span><span>□</span><span>✕</span></span></div>
      <div className="flex min-h-0 flex-1 flex-col p-3">{children}</div>
    </div>
  );
}

export const Arrow = () => <span className="mr-1 inline-block size-0 border-y-[5px] border-l-[8px] border-y-transparent align-middle" style={{ borderLeftColor: B1.gold }} />;

export function B1Field({ l, v = "", w = 1, link = false, ro = false, right = false }: { l: string; v?: string; w?: number; link?: boolean; ro?: boolean; right?: boolean }) {
  return (
    <div className="grid grid-cols-[140px_1fr] items-center gap-2 py-[2px]">
      <span style={{ color: B1.label }}>{link && <Arrow />}{l}</span>
      <span className={`h-[21px] truncate border px-1.5 leading-[19px] ${right ? "text-right" : ""}`} style={{ borderColor: B1.line, background: ro ? B1.ro : B1.field, width: `${w * 100}%` }}>{v}</span>
    </div>
  );
}

export const B1Btn = ({ t, primary = false }: { t: string; primary?: boolean }) => (
  <span className="inline-flex h-[24px] min-w-[84px] items-center justify-center border px-3 text-[13px]" style={{ borderColor: primary ? "#b07a00" : "#8fa1b3", background: primary ? "linear-gradient(#ffd666,#f0a400)" : "linear-gradient(#fdfdfd,#e2e7ec)" }}>{t}</span>
);
