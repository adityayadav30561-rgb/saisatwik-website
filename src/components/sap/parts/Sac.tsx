/**
 * SAP Analytics Cloud: dark shell bar, story toolbar, white page with widget tiles.
 * SAC's standard chart palette is used for series colours. No SAP logo is drawn.
 */
export const SAC = { shell: "#354a5f", c1: "#5899DA", c2: "#E8743B", c3: "#19A979", c4: "#ED4A7B", c5: "#945ECF", c6: "#13A4B4", text: "#32363a", sub: "#6a6d70", line: "#e5e5e5", neg: "#bb0000", pos: "#2b7d2b" };

export function SacShell({ file, mode, tabs, active = 0, tools, children }: { file: string; mode: string; tabs?: string[]; active?: number; tools: string[]; children: React.ReactNode }) {
  return (
    <div className="sap-ui flex h-full w-full flex-col text-[14px]" style={{ color: SAC.text, background: "#f7f7f7" }}>
      <div className="flex h-[44px] shrink-0 items-center gap-4 px-4 text-white" style={{ background: SAC.shell }}>
        <span className="flex flex-col gap-[3px]">{[0, 1, 2].map((i) => <span key={i} className="block h-[2px] w-[16px] bg-white/85" />)}</span>
        <span className="text-[15px] font-semibold">Analytics Cloud</span>
        <span className="text-white/45">|</span><span className="text-[14px] text-white/85">{file}</span>
        <span className="ml-auto flex h-[28px] w-[300px] items-center rounded-[3px] bg-white/10 px-3 text-[13px] text-white/55">Search Files</span>
        <span className="grid size-7 place-items-center rounded-full bg-white/20 text-[11px] font-bold">FA</span>
      </div>
      <div className="flex h-[42px] shrink-0 items-center gap-1 border-b bg-white px-3 text-[13px]" style={{ borderColor: SAC.line }}>
        {["File", "Edit", "Insert", "Data", "Tools", "Display"].map((t) => <span key={t} className="rounded-[3px] px-2.5 py-1.5 hover:bg-black/5">{t}</span>)}
        <span className="mx-2 h-5 w-px bg-[#d9d9d9]" />
        {tools.map((t) => <span key={t} className="rounded-[3px] border px-2.5 py-1 text-[12.5px]" style={{ borderColor: "#d9d9d9" }}>{t}</span>)}
        <span className="ml-auto rounded-[3px] px-3 py-1 text-[12.5px] font-semibold text-white" style={{ background: "#0a6ed1" }}>{mode}</span>
      </div>
      {children}
      {tabs && (
        <div className="flex h-[34px] shrink-0 items-end gap-px border-t bg-[#ededed] px-3 text-[12.5px]" style={{ borderColor: SAC.line }}>
          {tabs.map((t, i) => <span key={t} className={`px-4 py-1.5 ${i === active ? "bg-white font-semibold" : "text-[#6a6d70]"}`} style={i === active ? { boxShadow: `inset 0 2px 0 ${SAC.c1}` } : undefined}>{t}</span>)}
          <span className="px-3 py-1.5 text-[#6a6d70]">+</span>
        </div>
      )}
    </div>
  );
}

export function Widget({ title, sub, children, className = "" }: { title: string; sub?: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`flex min-h-0 flex-col bg-white px-4 pt-3 pb-3 ${className}`} style={{ boxShadow: "0 0 0 1px #e5e5e5" }}>
      <div className="text-[14.5px] font-semibold leading-tight">{title}</div>
      {sub && <div className="text-[12px]" style={{ color: SAC.sub }}>{sub}</div>}
      <div className="mt-2 min-h-0 flex-1">{children}</div>
    </div>
  );
}
