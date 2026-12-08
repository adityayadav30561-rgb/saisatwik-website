/** Shared pieces for the service mock-ups: a neutral modern web-app shell (our own design, not a vendor's) with cards, KPIs and badges. */

export const T = { ink: "#0f172a", sub: "#64748b", line: "#e2e8f0", bg: "#f8fafc", pos: "#059669", warn: "#d97706", neg: "#dc2626" };

export function AppShell({ app, accent, nav, active, user = "RK", children, crumb }: { app: string; accent: string; nav: { i: string; l: string }[]; active: number; user?: string; crumb?: string; children: React.ReactNode }) {
  return (
    <div className="flex h-full w-full text-[14px]" style={{ background: T.bg, color: T.ink, fontFamily: "Inter, var(--font-body), system-ui, sans-serif" }}>
      <aside className="flex w-[232px] shrink-0 flex-col border-r bg-white px-4 py-5" style={{ borderColor: T.line }}>
        <div className="flex items-center gap-2.5 px-2">
          <span className="grid size-8 place-items-center rounded-[9px] text-[13px] font-bold text-white" style={{ background: accent }}>{app[0]}</span>
          <span className="text-[15.5px] font-semibold tracking-tight">{app}</span>
        </div>
        <nav className="mt-7 space-y-1">
          {nav.map((n, k) => (
            <div key={n.l} className="flex items-center gap-3 rounded-[8px] px-3 py-2.5 text-[14px]" style={k === active ? { background: `${accent}14`, color: accent, fontWeight: 600 } : { color: T.sub }}>
              <span className="grid size-5 place-items-center text-[13px]">{n.i}</span>{n.l}
            </div>
          ))}
        </nav>
        <div className="mt-auto rounded-[10px] p-3 text-[12.5px]" style={{ background: T.bg, color: T.sub }}>Al Rimal Group · Production</div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-[60px] shrink-0 items-center gap-4 border-b bg-white px-7" style={{ borderColor: T.line }}>
          <span className="text-[13.5px]" style={{ color: T.sub }}>{crumb}</span>
          <div className="ml-auto flex h-9 w-[300px] items-center rounded-[8px] px-3 text-[13px]" style={{ background: T.bg, color: T.sub }}>⌕&nbsp; Search…</div>
          <span className="grid size-9 place-items-center rounded-full text-[12.5px] font-semibold text-white" style={{ background: T.ink }}>{user}</span>
        </header>
        <main className="min-h-0 flex-1 overflow-hidden p-7">{children}</main>
      </div>
    </div>
  );
}

export function Card({ title, sub, right, children, className = "" }: { title?: string; sub?: string; right?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <section className={`flex min-h-0 flex-col rounded-[12px] border bg-white ${className}`} style={{ borderColor: T.line }}>
      {title && (
        <div className="flex items-baseline gap-3 px-5 pb-2 pt-4">
          <h4 className="text-[15px] font-semibold">{title}</h4>
          {sub && <span className="text-[12.5px]" style={{ color: T.sub }}>{sub}</span>}
          <span className="ml-auto text-[12.5px]">{right}</span>
        </div>
      )}
      {children}
    </section>
  );
}

export function Kpi({ l, v, dec = 0, unit = "", d, tone = "pos" }: { l: string; v: number; dec?: number; unit?: string; d?: string; tone?: "pos" | "neg" | "warn" }) {
  return (
    <div className="rounded-[12px] border bg-white px-5 py-4" style={{ borderColor: T.line }}>
      <div className="text-[13px]" style={{ color: T.sub }}>{l}</div>
      <div className="mt-1.5 flex items-baseline gap-1"><span data-count={v} data-dec={dec} className="text-[28px] font-semibold tabular-nums tracking-tight">{v.toLocaleString("en-IN", { minimumFractionDigits: dec, maximumFractionDigits: dec })}</span><span className="text-[15px]" style={{ color: T.sub }}>{unit}</span></div>
      {d && <div className="mt-1 text-[12.5px] font-medium" style={{ color: T[tone] }}>{d}</div>}
    </div>
  );
}

const BADGE = { pos: ["#ecfdf5", "#047857"], warn: ["#fffbeb", "#b45309"], neg: ["#fef2f2", "#b91c1c"], info: ["#eff6ff", "#1d4ed8"], none: ["#f1f5f9", "#475569"] } as const;
export type Tone = keyof typeof BADGE;
export function Badge({ tone = "none", children }: { tone?: Tone; children: React.ReactNode }) {
  const [bg, fg] = BADGE[tone];
  return <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-[3px] text-[12px] font-medium" style={{ background: bg, color: fg }}><span className="size-1.5 rounded-full" style={{ background: fg }} />{children}</span>;
}

/** Simple table: header row and data rows with data-row for the entrance animation. */
export function Table({ cols, rows, sel }: { cols: { h: string; w: string; r?: boolean }[]; rows: React.ReactNode[][]; sel?: number }) {
  const grid = { gridTemplateColumns: cols.map((c) => c.w).join(" ") };
  return (
    <div className="min-h-0 text-[13.5px]">
      <div className="grid gap-3 border-y px-5 py-2.5 text-[12px] font-medium uppercase tracking-wide" style={{ ...grid, borderColor: T.line, color: T.sub, background: T.bg }}>
        {cols.map((c) => <span key={c.h} className={c.r ? "text-right" : ""}>{c.h}</span>)}
      </div>
      {rows.map((r, i) => (
        <div data-row key={i} className="grid items-center gap-3 border-b px-5 py-3" style={{ ...grid, borderColor: T.line, background: i === sel ? "#f0f7ff" : undefined }}>
          {r.map((c, k) => <span key={k} className={`truncate ${cols[k].r ? "text-right tabular-nums" : ""}`}>{c}</span>)}
        </div>
      ))}
    </div>
  );
}

/** Line chart from 0–1 values, drawn in with data-draw. */
export function Line({ pts, color, w = 600, h = 180, fill = true, dash }: { pts: number[]; color: string; w?: number; h?: number; fill?: boolean; dash?: boolean }) {
  const xy = pts.map((v, i) => [(i / (pts.length - 1)) * w, h - v * h * 0.9 - 4] as const);
  const d = xy.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="h-full w-full overflow-visible">
      {fill && <path d={`${d} L${w},${h} L0,${h} Z`} fill={color} opacity={0.08} />}
      <path data-draw d={d} pathLength={1} strokeDasharray={dash ? "0.01 0.008" : 1} fill="none" stroke={color} strokeWidth={2.5} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function Bars({ vals, color, labels, h = 160 }: { vals: number[]; color: string; labels?: string[]; h?: number }) {
  const max = Math.max(...vals);
  return (
    <div>
      <div className="flex items-end gap-2" style={{ height: h }}>
        {vals.map((v, i) => <div data-grow-y key={i} className="flex-1 rounded-t-[4px]" style={{ height: `${(v / max) * 100}%`, background: color, opacity: i === vals.length - 1 ? 1 : 0.55 }} />)}
      </div>
      {labels && <div className="mt-2 flex gap-2 text-center text-[11.5px]" style={{ color: T.sub }}>{labels.map((l) => <span key={l} className="flex-1">{l}</span>)}</div>}
    </div>
  );
}

export function Meter({ v, color }: { v: number; color: string }) {
  return <div className="h-2 w-full overflow-hidden rounded-full" style={{ background: T.line }}><div data-grow-x className="h-full rounded-full" style={{ width: `${v}%`, background: color }} /></div>;
}

export const Avatar = ({ n, c }: { n: string; c: string }) => (
  <span className="grid size-8 shrink-0 place-items-center rounded-full text-[11.5px] font-semibold text-white" style={{ background: c }}>{n.split(" ").map((x) => x[0]).slice(0, 2).join("")}</span>
);
