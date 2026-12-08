import { Avatar, T } from "./parts";

const A = "#0891b2";
const LIST: [string, string, string, string, boolean?][] = [
  ["Noura Al-Saud", "Where is my order? It said…", "1m", "#db2777", true],
  ["Ahmed Khan", "Thanks, that worked!", "4m", "#2563eb"],
  ["Fatima R.", "Can I change the size?", "6m", "#059669"],
  ["Omar Haddad", "Payment failed twice", "9m", "#d97706"],
  ["Layla M.", "Return label please", "12m", "#7c3aed"],
];
const MSGS: [boolean, string, string][] = [
  [false, "Hi, I ordered on Friday and the tracking hasn't moved since Sunday. Order 10482.", "14:02"],
  [true, "Hello Noura, thanks for waiting. I can see order #10482 left our Riyadh warehouse on Sunday. Let me check with the courier for you.", "14:03"],
  [true, "The parcel is at the Olaya hub and is booked for delivery tomorrow between 10:00 and 14:00. I've added a note to call you before arriving.", "14:05"],
  [false, "Great, tomorrow works. Can they leave it with the building reception?", "14:05"],
];

/** A live chat agent workspace: conversation list, the thread with suggested replies, and customer context. */
export default function ChatConsole() {
  return (
    <div className="flex h-full w-full text-[14px]" style={{ background: T.bg, color: T.ink, fontFamily: "Inter, var(--font-body), system-ui, sans-serif" }}>
      <aside className="flex w-[300px] shrink-0 flex-col border-r bg-white" style={{ borderColor: T.line }}>
        <div className="flex items-center gap-2 px-5 py-4"><span className="grid size-8 place-items-center rounded-[9px] text-[13px] font-bold text-white" style={{ background: A }}>C</span><span className="font-semibold">Chat · Al Rimal Retail</span></div>
        <div className="flex gap-2 px-5 pb-3 text-[12.5px]">{["Mine 5", "Unassigned 3", "All"].map((t, i) => <span key={t} className="rounded-full px-3 py-1" style={i === 0 ? { background: `${A}18`, color: A, fontWeight: 600 } : { color: T.sub }}>{t}</span>)}</div>
        {LIST.map(([n, m, t, c, active]) => (
          <div data-row key={n} className="flex gap-3 border-t px-5 py-3.5" style={{ borderColor: T.line, background: active ? "#f0fbfd" : undefined }}>
            <Avatar n={n} c={c!} /><div className="min-w-0 flex-1"><div className="flex justify-between"><span className="font-semibold">{n}</span><span className="text-[12px]" style={{ color: T.sub }}>{t}</span></div><div className="truncate text-[13px]" style={{ color: T.sub }}>{m}</div></div>
          </div>
        ))}
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex h-[64px] shrink-0 items-center gap-3 border-b bg-white px-6" style={{ borderColor: T.line }}>
          <Avatar n="Noura Al-Saud" c="#db2777" /><div><div className="font-semibold">Noura Al-Saud</div><div className="text-[12.5px]" style={{ color: T.sub }}>Web chat · English · waiting 0:41</div></div>
          <span className="ml-auto flex gap-2 text-[13px]">{["Transfer", "Create ticket", "Resolve"].map((b, i) => <span key={b} className="rounded-[8px] px-3 py-1.5" style={i === 2 ? { background: A, color: "#fff" } : { border: `1px solid ${T.line}` }}>{b}</span>)}</span>
        </div>
        <div className="min-h-0 flex-1 space-y-4 overflow-hidden px-8 py-6">
          {MSGS.map(([me, m, t], i) => (
            <div data-row key={i} className={`flex ${me ? "justify-end" : ""}`}>
              <div className="max-w-[460px]"><div className="rounded-[14px] px-4 py-3 leading-relaxed" style={me ? { background: A, color: "#fff", borderBottomRightRadius: 4 } : { background: "#fff", border: `1px solid ${T.line}`, borderBottomLeftRadius: 4 }}>{m}</div>
                <div className={`mt-1 text-[11.5px] ${me ? "text-right" : ""}`} style={{ color: T.sub }}>{me ? "Sara · " : ""}{t}</div></div>
            </div>
          ))}
        </div>
        <div className="border-t bg-white px-6 py-4" style={{ borderColor: T.line }}>
          <div className="mb-3 flex gap-2 text-[12.5px]">{["Yes, we can add that to the delivery note", "Share courier contact", "Offer delivery slot change"].map((s) => <span key={s} className="rounded-full border px-3 py-1" style={{ borderColor: `${A}55`, color: A }}>✦ {s}</span>)}</div>
          <div className="flex h-11 items-center rounded-[10px] border px-4" style={{ borderColor: T.line, color: T.sub }}>Type a reply… <span className="ml-auto rounded-[8px] px-3 py-1 text-white" style={{ background: A }}>Send</span></div>
        </div>
      </div>
      <aside className="w-[290px] shrink-0 border-l bg-white p-5" style={{ borderColor: T.line }}>
        <div className="font-semibold">Customer</div>
        {[["Customer since", "March 2023"], ["Orders", "14 · SAR 9,860"], ["Tier", "Gold"], ["Last contact", "2 weeks ago · email"]].map(([l, v]) => <div key={l} className="mt-3 flex justify-between text-[13px]"><span style={{ color: T.sub }}>{l}</span><span>{v}</span></div>)}
        <div className="mt-6 font-semibold">Order #10482</div>
        <div className="mt-2 rounded-[10px] p-3 text-[13px]" style={{ background: T.bg }}>Oud gift set × 2<br /><span style={{ color: T.sub }}>SAR 1,240 · Paid · Mada</span></div>
        {["Ordered · Fri 4 Dec", "Shipped · Sun 6 Dec", "At Olaya hub · Mon 7 Dec", "Out for delivery · tomorrow"].map((s, i) => <div data-row key={s} className="mt-3 flex items-center gap-2 text-[13px]"><span className="size-2.5 rounded-full" style={{ background: i < 3 ? T.pos : T.line }} />{s}</div>)}
      </aside>
    </div>
  );
}
