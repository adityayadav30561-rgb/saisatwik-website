import { H, HCard, HStatus, SfShell } from "./parts/Cloud";

const Field = ({ l, v }: { l: string; v: React.ReactNode }) => <div><div className="text-[12.5px]" style={{ color: H.sub }}>{l}</div><div className="mt-0.5 text-[14.5px]">{v}</div></div>;

/** SuccessFactors Employee Central: People Profile with job info, KSA-specific fields (Iqama, Nitaqat, GOSI). */
export default function SfEmployee() {
  return (
    <SfShell module="People Profile">
      <div className="flex h-full flex-col">
        <div className="relative shrink-0 bg-white px-8 pb-0 pt-6 shadow-[0_1px_0_rgba(34,53,72,.12)]">
          <div className="flex items-start gap-6">
            <span className="grid size-[92px] place-items-center rounded-full bg-[#e8eef7] text-[30px] font-bold" style={{ color: H.brand }}>RK</span>
            <div className="flex-1">
              <div className="text-[26px] font-bold">Rahul Krishnan</div>
              <div className="mt-0.5 text-[15px]" style={{ color: H.sub }}>Senior Planning Engineer · Projects (PMO) · Riyadh Depot site</div>
              <div className="mt-3 flex gap-2"><HStatus tone="pos">Active</HStatus><HStatus tone="info">Grade E4</HStatus><HStatus tone="crit">Iqama renewal due in 41 days</HStatus></div>
            </div>
            <div className="flex gap-2">{["Take Action", "Org Chart"].map((a, i) => <span key={a} className={`rounded-[8px] px-3.5 py-[7px] ${i ? "border" : "text-white"}`} style={i ? { borderColor: "#bcc3ca", color: H.brand } : { background: H.brand }}>{a}</span>)}</div>
          </div>
          <div className="mt-5 flex gap-8 text-[14px]">{["Personal Information", "Employment Information", "Compensation", "Time Off", "Documents", "Performance & Goals"].map((t, i) => <span key={t} className={`pb-3 ${i === 1 ? "border-b-[3px] font-semibold" : ""}`} style={i === 1 ? { borderColor: H.brand, color: H.brand } : { color: H.sub }}>{t}</span>)}</div>
        </div>
        <div className="grid min-h-0 flex-1 grid-cols-3 gap-4 p-6">
          <HCard title="Job Information" sub="Effective 01.04.2025" className="col-span-2" right={<span style={{ color: H.brand }}>Edit</span>}>
            <div data-row className="grid grid-cols-3 gap-x-6 gap-y-4 px-4 pb-5 pt-2">
              <Field l="Company" v="1000 Al Rimal Construction Co." /><Field l="Business Unit" v="Rail & Transit" /><Field l="Department" v="Projects (PMO)" />
              <Field l="Position" v="50012044 Senior Planning Engineer" /><Field l="Manager" v={<span style={{ color: H.brand }}>Faisal Al-Harbi</span>} /><Field l="Location" v="Riyadh – Metro Depot site" />
              <Field l="Employee Class" v="Permanent, full time" /><Field l="Working Days" v="Sun–Thu, 48 h" /><Field l="Cost Center" v="1100310 PMO Rail" />
            </div>
          </HCard>
          <HCard title="KSA Compliance" sub="Country-specific fields · Saudi Arabia">
            <div data-row className="grid gap-4 px-4 pb-5 pt-2">
              <Field l="Nationality" v="India (expatriate)" />
              <Field l="Iqama number / expiry" v={<><span className="font-mono">2•••••••41</span> · <span style={{ color: H.crit }}>18.01.2027</span></>} />
              <Field l="Nitaqat category counted in" v="Expatriate headcount · Construction (large)" />
              <Field l="GOSI registration" v="Annuities (expatriate rules)" />
            </div>
          </HCard>
          <HCard title="Compensation" sub="Annual · SAR" className="col-span-1">
            <div data-row className="space-y-2.5 px-4 pb-5 pt-2 text-[14px]">
              {[["Basic salary", "204,000"], ["Housing allowance (25%)", "51,000"], ["Transport allowance", "18,000"], ["Site allowance", "24,000"]].map(([l, v]) => <div key={l} className="flex justify-between"><span style={{ color: H.sub }}>{l}</span><span className="tabular">{v}</span></div>)}
              <div className="flex justify-between border-t pt-2.5 font-bold" style={{ borderColor: H.line }}><span>Total</span><span className="tabular">297,000</span></div>
            </div>
          </HCard>
          <HCard title="Recent Changes" className="col-span-2">
            <div className="px-4 pb-4 pt-1 text-[14px]">
              {[["01.04.2025", "Promotion", "Planning Engineer → Senior Planning Engineer, grade E3 → E4", "pos"], ["15.01.2025", "Transfer", "Jubail Desalination → Riyadh Metro Depot site", "info"], ["18.01.2024", "Document", "Iqama renewed for 3 years", "none"]].map(([d, t, n, tone]) => (
                <div data-row key={d} className="grid grid-cols-[110px_120px_1fr] items-center border-b py-2.5" style={{ borderColor: "#eaecee" }}><span className="tabular" style={{ color: H.sub }}>{d}</span><span><HStatus tone={tone as "pos"}>{t}</HStatus></span><span className="truncate">{n}</span></div>
              ))}
            </div>
          </HCard>
        </div>
      </div>
    </SfShell>
  );
}
