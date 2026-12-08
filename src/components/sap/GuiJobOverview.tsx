import { Alv, GuiWindow, TbBtn } from "./parts/Gui";

const J: [string, string, "Finished" | "Canceled" | "Active" | "Released", string, string, string, string][] = [
  ["ZFI_BANK_STMT_SNB", "BATCH_FI", "Finished", "08.12.2026", "06:00:02", "41", "0"],
  ["ZPS_P6_PROGRESS_IMPORT", "BATCH_PS", "Finished", "08.12.2026", "06:15:00", "188", "0"],
  ["ZDRC_EDOC_REPORTING", "BATCH_TAX", "Finished", "08.12.2026", "07:00:00", "96", "2"],
  ["SAP_REORG_SPOOL", "DDIC", "Finished", "08.12.2026", "07:30:00", "12", "0"],
  ["ZPS_SETTLE_MONTHLY", "BATCH_PS", "Canceled", "07.12.2026", "22:00:00", "306", "1"],
  ["ZMM_MRP_LIVE_1100", "BATCH_MM", "Finished", "08.12.2026", "02:00:00", "1,142", "0"],
  ["ZFI_FX_VALUATION", "BATCH_FI", "Released", "08.12.2026", "23:30:00", "", ""],
  ["ZHR_SF_REPLICATION_CHECK", "BATCH_HR", "Active", "08.12.2026", "10:10:00", "", "0"],
  ["SAP_COLLECTOR_FOR_PERFMONITOR", "DDIC", "Finished", "08.12.2026", "10:00:00", "3", "0"],
  ["ZSD_BILLING_DUE_LIST", "BATCH_SD", "Finished", "08.12.2026", "05:00:00", "214", "0"],
  ["ZPS_SETTLE_MONTHLY", "BATCH_PS", "Canceled", "06.12.2026", "22:00:00", "298", "1"],
  ["ZFI_GRIR_CLEARING", "BATCH_FI", "Finished", "08.12.2026", "04:00:00", "77", "0"],
  ["SAP_SOCIAL_DATA_COLLECTOR", "DDIC", "Finished", "08.12.2026", "01:00:00", "18", "0"],
  ["ZMM_PO_OUTPUT_EDI", "BATCH_MM", "Finished", "08.12.2026", "09:45:00", "22", "0"],
];
const TONE = { Finished: "pos", Canceled: "neg", Active: "link", Released: undefined } as const;

/** Basis / AMS: classic SM37 "Job Overview", cancelled settlement job highlighted. */
export default function GuiJobOverview() {
  return (
    <GuiWindow title="Job Overview" tcode="SM37" status="Job ZPS_SETTLE_MONTHLY cancelled: see job log (KD506)" statusTone="neg"
      toolbar={<><TbBtn icon="⟳" t="Refresh" /><TbBtn icon="▶" t="Release" /><TbBtn icon="■" /><TbBtn icon="🗑" /><TbBtn icon="📄" t="Spool" /><TbBtn icon="📃" t="Job Log" /><TbBtn icon="◇" t="Step" /><TbBtn icon="⇢" t="Application Servers" /></>}>
      <div className="flex h-full flex-col gap-2 p-2.5 text-[13px]">
        <div data-row className="grid grid-cols-[160px_1fr_160px_1fr] gap-y-0.5 border border-[#b9c8d9] bg-white px-3 py-2">
          <span>Job name</span><span className="font-mono">*</span><span>User name</span><span className="font-mono">BATCH*</span>
          <span>From</span><span className="font-mono">06.12.2026 00:00:00</span><span>To</span><span className="font-mono">08.12.2026 23:59:59</span>
        </div>
        <Alv className="flex-1" selected={4}
          cols={[{ h: "Job", w: 300, mono: true }, { h: "Job Created By", w: 130 }, { h: "Status", w: 100 }, { h: "Start date", w: 100 }, { h: "Start Time", w: 90 }, { h: "Duration(sec.)", w: 120, align: "r" }, { h: "Delay (sec.)", w: 110, align: "r" }, { h: "Spool", w: 70, align: "c" }]}
          rows={J.map((j) => [j[0], j[1], { v: j[2], tone: TONE[j[2]] }, j[3], j[4], j[5], j[6], j[2] === "Finished" ? "▤" : ""])} />
      </div>
    </GuiWindow>
  );
}
