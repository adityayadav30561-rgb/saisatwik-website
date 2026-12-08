import OpsPortal from "./OpsPortal";
import StoreAdmin from "./StoreAdmin";
import BiReport from "./BiReport";
import BcRoleCenter from "./BcRoleCenter";
import SfOpportunity from "./SfOpportunity";
import CloudArch from "./CloudArch";
import UpgradePlan from "./UpgradePlan";
import Roadmap from "./Roadmap";
import ProcessMap from "./ProcessMap";
import SupportDesk from "./SupportDesk";
import ChatConsole from "./ChatConsole";
import Campaign from "./Campaign";
import DataQa from "./DataQa";
import HiringPipeline from "./HiringPipeline";

/** Service mock-ups, each rendered at 1440×900 inside ScaledScreen. "phones" is handled separately with real app screenshots. */
export const SVC_SCREENS = {
  "ops-portal": { C: OpsPortal, url: "fieldops.alrimal.sa/dispatch" },
  "store-admin": { C: StoreAdmin, url: "admin.souq.alrimal.sa/dashboard" },
  "bi-report": { C: BiReport, url: "app.powerbi.com/groups/me/reports/sales-performance" },
  "bc-role-center": { C: BcRoleCenter, url: "businesscentral.dynamics.com/?company=Al%20Rimal%20Trading" },
  "sf-opportunity": { C: SfOpportunity, url: "alrimal.lightning.force.com/lightning/r/Opportunity/view" },
  "cloud-arch": { C: CloudArch, url: "cloudplan.alrimal.sa/architecture" },
  "upgrade-plan": { C: UpgradePlan, url: "cloudplan.alrimal.sa/waves" },
  roadmap: { C: Roadmap, url: "roadmap.alrimal.sa/2027" },
  "process-map": { C: ProcessMap, url: "roadmap.alrimal.sa/processes/p2p" },
  "support-desk": { C: SupportDesk, url: "helpdesk.alrimal.sa/live" },
  "chat-console": { C: ChatConsole, url: "helpdesk.alrimal.sa/chat" },
  campaign: { C: Campaign, url: "dialer.alrimal.sa/campaigns" },
  "data-qa": { C: DataQa, url: "ap.alrimal.sa/data-entry" },
  "hiring-pipeline": { C: HiringPipeline, url: "hiring.alrimal.sa/req-1182" },
} as const;
export type SvcScreenKey = keyof typeof SVC_SCREENS | "phones";
