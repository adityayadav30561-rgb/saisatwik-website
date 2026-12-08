import FioriShell, { Card } from "./FioriShell";
import { ObjectHeader } from "./parts/Fiori";

const STEPS: [string, string, string][] = [
  ["Created", "08.12.2026 10:14:02", "eDocument created from billing document 90001842"],
  ["XML generated", "08.12.2026 10:14:03", "UBL 2.1 invoice, profile reporting:1.0, ICV 48211"],
  ["Signed", "08.12.2026 10:14:03", "Cryptographic stamp with CSID (production)"],
  ["Submitted for clearance", "08.12.2026 10:14:04", "Clearance API, request ID 7f3c…e91a"],
  ["Cleared by authority", "08.12.2026 10:14:06", "Status CLEARED, 0 warnings"],
  ["QR code stamped", "08.12.2026 10:14:06", "QR (TLV, base64) added to PDF form"],
  ["Sent to customer", "08.12.2026 10:15:40", "PDF + XML emailed to ap@najdutilities.example"],
];
// Deterministic QR-like pattern (illustrative, not a scannable code).
const QR = Array.from({ length: 25 * 25 }, (_, i) => { const x = i % 25, y = Math.floor(i / 25); const finder = (a: number, b: number) => x >= a && x < a + 7 && y >= b && y < b + 7; if (finder(0, 0) || finder(18, 0) || finder(0, 18)) { const fx = x < 7 ? x : x - 18, fy = y < 7 ? y : y - 18; return fx === 0 || fx === 6 || fy === 0 || fy === 6 || (fx > 1 && fx < 5 && fy > 1 && fy < 5); } return ((x * 7 + y * 13 + x * y) % 5) < 2; });

/** DRC: eDocument object page for a KSA standard tax invoice, cleared by ZATCA, with process steps and QR. */
export default function EDocument() {
  return (
    <FioriShell title="eDocument Cockpit">
      <div className="flex h-full flex-col">
        <ObjectHeader title="eDocument 1000 / 2026 / 0000048211" sub="KSA Invoice Clearance · Standard tax invoice (388)"
          actions={["Display Invoice PDF", "Download XML", "Show History"]}
          attrs={[["Source document", <span key="a" className="text-[#0a6ed1]">Billing document 90001842</span>], ["Customer", "Najd Utilities Co. (VAT 310458712300003)"], ["Company code", "1000 Al Rimal Construction"]]}
          kpis={[{ l: "Status", v: "Cleared", tone: "pos" }, { l: "Invoice total", v: "1,477,290.00", u: "SAR" }, { l: "VAT 15%", v: "192,690.00", u: "SAR" }]}
          anchors={["Process Steps", "Tax Authority Response", "XML", "Attachments"]} />
        <div className="grid min-h-0 flex-1 grid-cols-[1.35fr_1fr] gap-4 bg-[#f7f7f7] p-5">
          <Card title="Process Steps" sub="Clearance model · production">
            <div className="px-5 py-3">
              {STEPS.map(([t, d, n], i) => (
                <div data-row key={t} className="grid grid-cols-[26px_1fr] gap-3">
                  <div className="flex flex-col items-center"><span className="grid size-[22px] place-items-center rounded-full bg-[#2b7d2b] text-[11px] text-white">✓</span>{i < STEPS.length - 1 && <span className="w-px flex-1 bg-[#cfd8e3]" />}</div>
                  <div className="pb-3.5"><div className="flex justify-between text-[14.5px]"><span>{t}</span><span className="text-[13px] tabular text-[#6a6d70]">{d}</span></div><div className="text-[13px] text-[#6a6d70]">{n}</div></div>
                </div>
              ))}
            </div>
          </Card>
          <div className="flex min-h-0 flex-col gap-4">
            <Card title="Tax Authority Response">
              <div className="flex gap-5 p-4">
                <svg viewBox="0 0 25 25" className="size-[132px] shrink-0 border border-[#e5e5e5] bg-white p-1" shapeRendering="crispEdges">{QR.map((on, i) => on && <rect key={i} x={i % 25} y={Math.floor(i / 25)} width="1" height="1" fill="#1d1d1d" />)}</svg>
                <div className="grid content-start grid-cols-[auto_1fr] gap-x-3 gap-y-1.5 text-[13.5px]">
                  <span className="text-[#6a6d70]">Clearance status:</span><span className="text-[#2b7d2b]">✔ CLEARED</span>
                  <span className="text-[#6a6d70]">Validation:</span><span>Passed (0 warnings)</span>
                  <span className="text-[#6a6d70]">Invoice hash:</span><span className="truncate font-mono text-[12px]">nV6h0Q…3kz9U=</span>
                  <span className="text-[#6a6d70]">UUID:</span><span className="truncate font-mono text-[12px]">3c4b7e1a-…-a91f</span>
                  <span className="text-[#6a6d70]">Response time:</span><span>1.9 s</span>
                </div>
              </div>
            </Card>
            <Card title="XML" sub="UBL 2.1 · excerpt" className="min-h-0 flex-1">
              <pre className="overflow-hidden px-4 pb-4 pt-1 font-mono text-[11.5px] leading-[1.55] text-[#32363a]">{`<Invoice xmlns="urn:oasis:names:specification:ubl:...">
  <cbc:ProfileID>reporting:1.0</cbc:ProfileID>
  <cbc:ID>90001842</cbc:ID>
  <cbc:UUID>3c4b7e1a-…-a91f</cbc:UUID>
  <cbc:IssueDate>2026-12-08</cbc:IssueDate>
  <cbc:InvoiceTypeCode name="0100000">388</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>SAR</cbc:DocumentCurrencyCode>
  <cac:AdditionalDocumentReference>
    <cbc:ID>ICV</cbc:ID><cbc:UUID>48211</cbc:UUID>
  …
  <cac:TaxTotal><cbc:TaxAmount currencyID="SAR">192690.00</cbc:TaxAmount>`}</pre>
            </Card>
          </div>
        </div>
      </div>
    </FioriShell>
  );
}
