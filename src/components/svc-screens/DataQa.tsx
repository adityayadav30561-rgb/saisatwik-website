import { AppShell, Badge, T } from "./parts";

const A = "#0891b2";
const FIELDS: [string, string, "pos" | "warn"][] = [
  ["Supplier", "Gulf Steel Trading LLC", "pos"], ["VAT number", "300512894600003", "pos"], ["Invoice no.", "GST-INV-26-11873", "pos"],
  ["Invoice date", "02/12/2026", "pos"], ["PO number", "4500018827", "pos"], ["Net amount", "SAR 48,200.00", "pos"], ["VAT 15%", "SAR 7,230.00", "pos"], ["Total", "SAR 55,430.00", "warn"],
];

/** A document data-entry and QA workspace: scanned invoice on the left, keyed and checked fields on the right. */
export default function DataQa() {
  return (
    <AppShell app="Service Desk" accent={A} active={3} crumb="Client: Al Rimal Group › AP invoices › Batch 2026-12-08-04" nav={[{ i: "◧", l: "Live operations" }, { i: "▤", l: "Tickets" }, { i: "☎", l: "Campaigns" }, { i: "▦", l: "Data entry" }, { i: "◔", l: "Quality" }, { i: "◫", l: "Guides" }]}>
      <div className="flex h-full flex-col gap-5">
        <div className="flex items-center gap-3"><h3 className="text-[24px] font-semibold tracking-tight">Invoice 37 of 120</h3><Badge tone="info">Double-keyed</Badge>
          <span className="ml-auto flex gap-5 text-[13px]" style={{ color: T.sub }}><span>Batch accuracy 99.7%</span><span>Turnaround 4 h 10 m</span><span>Exceptions 3</span></span></div>
        <div className="grid min-h-0 flex-1 grid-cols-[1fr_1fr] gap-5">
          <div className="relative overflow-hidden rounded-[12px] border bg-[#e9edf2] p-6" style={{ borderColor: T.line }}>
            <div className="mx-auto h-full max-w-[460px] rotate-[-0.6deg] bg-white p-7 shadow-[0_10px_30px_-10px_rgba(0,0,0,.25)]">
              <div className="flex justify-between"><div><div className="text-[17px] font-bold">GULF STEEL TRADING LLC</div><div className="text-[11px]" style={{ color: T.sub }}>Industrial Area 2, Dammam · VAT 300512894600003</div></div><div className="text-right text-[13px] font-bold">TAX INVOICE<div className="text-[11px] font-normal">فاتورة ضريبية</div></div></div>
              <div className="mt-5 grid grid-cols-2 gap-2 text-[11.5px]"><span>Invoice: <b className="rounded bg-yellow-200/70 px-1">GST-INV-26-11873</b></span><span>Date: <b className="rounded bg-yellow-200/70 px-1">02/12/2026</b></span><span>PO: <b className="rounded bg-yellow-200/70 px-1">4500018827</b></span></div>
              <div className="mt-5 border-t text-[11.5px]" style={{ borderColor: T.line }}>
                {[["Rebar 16 mm, grade 60", "12 t", "38,400.00"], ["Rebar 12 mm, grade 60", "3 t", "9,300.00"], ["Delivery to site", "1", "500.00"]].map(([d, q, a]) => <div key={d} className="flex border-b py-2" style={{ borderColor: T.line }}><span className="flex-1">{d}</span><span className="w-12">{q}</span><span className="w-20 text-right">{a}</span></div>)}
              </div>
              <div className="mt-3 ml-auto w-[200px] text-[11.5px]">{[["Net", "48,200.00"], ["VAT 15%", "7,230.00"], ["Total SAR", "55,430.00"]].map(([l, v]) => <div key={l} className="flex justify-between py-0.5"><span>{l}</span><b className="rounded bg-yellow-200/70 px-1">{v}</b></div>)}</div>
              <div className="mt-5 size-16 bg-[repeating-linear-gradient(90deg,#111_0_3px,#fff_3px_5px),repeating-linear-gradient(0deg,#111_0_3px,#fff_3px_6px)] opacity-80" />
            </div>
          </div>
          <div className="flex min-h-0 flex-col rounded-[12px] border bg-white" style={{ borderColor: T.line }}>
            <div className="px-5 pt-4 text-[15px] font-semibold">Extracted fields</div>
            <div className="mt-2 flex-1 px-5">
              {FIELDS.map(([l, v, t]) => (
                <div data-row key={l} className="grid grid-cols-[120px_1fr_24px] items-center gap-3 border-b py-2.5 text-[13.5px]" style={{ borderColor: T.line }}>
                  <span style={{ color: T.sub }}>{l}</span><span className="rounded-[6px] border px-2.5 py-1.5" style={{ borderColor: t === "warn" ? T.warn : T.line }}>{v}</span><span style={{ color: t === "warn" ? T.warn : T.pos }}>{t === "warn" ? "!" : "✓"}</span>
                </div>
              ))}
            </div>
            <div className="m-5 rounded-[10px] p-3 text-[13px]" style={{ background: "#fffbeb", color: "#92400e" }}>Total differs from PO value by SAR 430 (delivery charge). Routed to AP for approval.</div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
