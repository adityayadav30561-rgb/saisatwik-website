import { H, HCard, HStatus, HTable, HorizonShell } from "./parts/Cloud";

const NAV = [{ n: "home", t: "Overview" }, { n: "box", t: "Services" }, { n: "cube", t: "Instances and Subscriptions" }, { n: "flow", t: "Cloud Foundry" }, { n: "chart", t: "SAP HANA Cloud" }, { n: "plug", t: "Connectivity" }, { n: "shield", t: "Security" }, { n: "key", t: "Entitlements" }, { n: "list", t: "Usage" }];

/** SAP BTP cockpit, subaccount overview (Horizon). */
export default function BtpCockpit() {
  return (
    <HorizonShell product="BTP Cockpit" nav={NAV} active={2} crumbs="Global Account: Al Rimal Group  ›  Directory: Production  ›" title="Subaccount: alrimal-prod" sub="Europe (Frankfurt) · cf-eu10 · Production · Cloud Foundry environment enabled" actions={["Create", "Subscribe"]}>
      <div className="grid h-full grid-cols-[1fr_330px] gap-4 p-6">
        <HCard title="Instances and Subscriptions" sub="7 subscriptions · 12 instances">
          <HTable selected={0} cols={[{ h: "Service / Application", w: "1.6fr" }, { h: "Plan", w: "150px" }, { h: "Runtime / Space", w: "1fr" }, { h: "Status", w: "130px" }, { h: "Created", w: "110px", align: "r" }]}
            rows={[
              ["Integration Suite", "standard_edition", "Subscription", <HStatus key="s" tone="pos">Subscribed</HStatus>, "14.02.2026"],
              ["SAP Build Work Zone, standard", "standard", "Subscription", <HStatus key="s" tone="pos">Subscribed</HStatus>, "14.02.2026"],
              ["SAP HANA Cloud", "hana", "Space: prod", <HStatus key="s" tone="pos">Running</HStatus>, "03.03.2026"],
              ["Cloud Foundry Runtime", "MEMORY · 8 GB", "Space: prod", <HStatus key="s" tone="pos">Created</HStatus>, "03.03.2026"],
              ["site-inspections-srv", "CAP · Node.js", "Space: prod", <HStatus key="s" tone="pos">Started</HStatus>, "21.09.2026"],
              ["subcontractor-portal", "CAP · Node.js", "Space: prod", <HStatus key="s" tone="crit">1/2 instances</HStatus>, "08.10.2026"],
              ["Destination", "lite", "Space: prod", <HStatus key="s" tone="pos">Created</HStatus>, "03.03.2026"],
              ["Connectivity", "lite", "Space: prod", <HStatus key="s" tone="pos">Created</HStatus>, "03.03.2026"],
              ["Authorization & Trust Mgmt (XSUAA)", "application", "Space: prod", <HStatus key="s" tone="pos">Created</HStatus>, "03.03.2026"],
              ["Document Management, integration", "standard", "Space: prod", <HStatus key="s" tone="pos">Created</HStatus>, "12.06.2026"],
            ].map((r) => r.map((c, j) => j === 0 ? <span key="n" style={{ color: H.brand }}>{c}</span> : c))} />
        </HCard>
        <div className="flex flex-col gap-4">
          <HCard title="Cloud Connector" sub="On-premise S/4HANA S4P">
            <div className="space-y-2 px-4 pb-4 text-[13.5px]">
              <div className="flex justify-between"><span style={{ color: H.sub }}>Location ID</span><span>RUH-DC1</span></div>
              <div className="flex justify-between"><span style={{ color: H.sub }}>Status</span><HStatus tone="pos">Connected</HStatus></div>
              <div className="flex justify-between"><span style={{ color: H.sub }}>Exposed systems</span><span>S4P:443 · BW1:443</span></div>
            </div>
          </HCard>
          <HCard title="Entitlement usage">
            <div className="space-y-3 px-4 pb-4 text-[13px]">
              {[["Cloud Foundry Runtime", "5.5 of 8 GB", 69], ["SAP HANA Cloud", "2 of 3 CU blocks", 67], ["Integration Suite messages", "412k of 600k", 69], ["Work Zone users", "860 of 1,000", 86]].map(([l, u, p]) => (
                <div key={l as string}><div className="flex justify-between"><span>{l}</span><span style={{ color: H.sub }}>{u}</span></div><div className="mt-1 h-[6px] rounded-full bg-[#eaecee]"><div data-grow-x className="h-full rounded-full" style={{ width: `${p}%`, background: (p as number) > 80 ? H.crit : H.brand }} /></div></div>
              ))}
            </div>
          </HCard>
          <HCard title="Members" sub="Role collections"><div className="flex items-end gap-6 px-4 pb-4"><div><div className="text-[28px] font-light leading-none">24</div><div className="text-[12.5px]" style={{ color: H.sub }}>users</div></div><div><div className="text-[28px] font-light leading-none">9</div><div className="text-[12.5px]" style={{ color: H.sub }}>role collections</div></div></div></HCard>
        </div>
      </div>
    </HorizonShell>
  );
}
