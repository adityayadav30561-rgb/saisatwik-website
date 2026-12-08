import { H, HCard, HStatus, HorizonShell } from "./parts/Cloud";

const Tile = ({ t, v, s, tone, children }: { t: string; v: string; s: string; tone?: "pos" | "crit" | "neg"; children?: React.ReactNode }) => (
  <HCard className="flex flex-col px-5 py-4">
    <div className="text-[15px] font-bold">{t}</div>
    <div className="mt-2 text-[36px] font-light leading-none tabular" style={{ color: tone ? H[tone] : H.text }}>{v}</div>
    <div className="mt-1.5 text-[13px]" style={{ color: H.sub }}>{s}</div>
    {children && <div className="mt-auto pt-3">{children}</div>}
  </HCard>
);
const Bar = ({ parts }: { parts: [number, string][] }) => <div className="flex h-[8px] overflow-hidden rounded-full">{parts.map(([w, c], i) => <span key={i} data-grow-x style={{ width: `${w}%`, background: c }} />)}</div>;

/** Readiness Check for SAP S/4HANA: analysis dashboard of an ECC system before conversion. */
export default function ReadinessCheck() {
  return (
    <HorizonShell product="Readiness Check" crumbs="Analyses ›" title="ECC 6.0 EHP8 · PRD (client 100) → S/4HANA 2023" sub={<>Analysis uploaded 02.12.2026 · Al Rimal Construction · <HStatus tone="info">Conversion</HStatus></>} actions={["Download Results", "Share"]}>
      <div className="grid h-full grid-cols-4 grid-rows-2 gap-4 p-6">
        <Tile t="Simplification Items" v="142" s="relevant · 38 need action before conversion" tone="crit"><Bar parts={[[27, H.neg], [45, H.crit], [28, "#bcc3ca"]]} /></Tile>
        <Tile t="Custom Code" v="3,214" s="findings in 12,480 custom objects" tone="crit"><Bar parts={[[18, H.neg], [42, H.crit], [40, H.pos]]} /></Tile>
        <Tile t="Add-On Compatibility" v="14 / 16" s="compatible · 2 vendors to confirm" tone="pos"><Bar parts={[[88, H.pos], [12, H.crit]]} /></Tile>
        <Tile t="Business Process Discovery" v="61" s="processes in use · 9 low-usage transactions" />
        <Tile t="Data Volume" v="1.9 TB" s="today · est. 0.7 TB on HANA after cleanup"><div className="flex items-end gap-1.5">{[90, 62, 48, 34].map((h, i) => <span key={i} data-grow-y className="w-10 rounded-t-[3px]" style={{ height: h * 1.3, background: i ? "#89b7e8" : H.brand }} />)}</div></Tile>
        <Tile t="Financial Data Quality" v="27" s="inconsistencies (FI-GL, AA) to correct" tone="neg" />
        <Tile t="Integration" v="184" s="interfaces · 21 using obsolete IDocs/BAPIs" tone="crit" />
        <Tile t="Recommended Fiori Apps" v="96" s="for the roles found in your usage data" tone="pos"><div className="flex gap-1.5">{["Finance", "Projects", "Procurement", "Sales"].map((x) => <HStatus key={x} tone="info">{x}</HStatus>)}</div></Tile>
      </div>
    </HorizonShell>
  );
}
