// Every SAP screen mock-up, by key. Pages pick screens from here; /lab/screens/<key>/ renders each at 1440×900.
import B1Cockpit from "./B1Cockpit";
import B1SalesOrder from "./B1SalesOrder";
import BtpCockpit from "./BtpCockpit";
import ClosingTasks from "./ClosingTasks";
import CloudAlmHealth from "./CloudAlmHealth";
import CloudAlmTasks from "./CloudAlmTasks";
import CustomCode from "./CustomCode";
import DrcCockpit from "./DrcCockpit";
import EDocument from "./EDocument";
import EppmGantt from "./EppmGantt";
import FinanceOverview from "./FinanceOverview";
import GuiCostLineItems from "./GuiCostLineItems";
import GuiGlLineItems from "./GuiGlLineItems";
import GuiJobOverview from "./GuiJobOverview";
import GuiMaterial from "./GuiMaterial";
import GuiProjectBuilder from "./GuiProjectBuilder";
import GuiPurchaseOrder from "./GuiPurchaseOrder";
import IntegrationMonitor from "./IntegrationMonitor";
import Launchpad from "./Launchpad";
import MaterialCoverage from "./MaterialCoverage";
import MigrationCockpit from "./MigrationCockpit";
import NetworkActivities from "./NetworkActivities";
import PortfolioItems from "./PortfolioItems";
import ProjectCost from "./ProjectCost";
import ReadinessCheck from "./ReadinessCheck";
import SacPlanning from "./SacPlanning";
import SacStory from "./SacStory";
import SalesOrders from "./SalesOrders";
import SfEmployee from "./SfEmployee";
import SfRecruiting from "./SfRecruiting";
import SiteInspections from "./SiteInspections";
import StatutoryReports from "./StatutoryReports";
import Workforce from "./Workforce";

export const CATALOG = {
  "b1-cockpit": B1Cockpit,
  "b1-sales-order": B1SalesOrder,
  "btp-cockpit": BtpCockpit,
  "closing-tasks": ClosingTasks,
  "cloud-alm-health": CloudAlmHealth,
  "cloud-alm-tasks": CloudAlmTasks,
  "custom-code": CustomCode,
  "drc-cockpit": DrcCockpit,
  "edocument": EDocument,
  "eppm-gantt": EppmGantt,
  "finance-overview": FinanceOverview,
  "gui-cost-line-items": GuiCostLineItems,
  "gui-gl-line-items": GuiGlLineItems,
  "gui-job-overview": GuiJobOverview,
  "gui-material": GuiMaterial,
  "gui-project-builder": GuiProjectBuilder,
  "gui-purchase-order": GuiPurchaseOrder,
  "integration-monitor": IntegrationMonitor,
  "launchpad": Launchpad,
  "material-coverage": MaterialCoverage,
  "migration-cockpit": MigrationCockpit,
  "network-activities": NetworkActivities,
  "portfolio-items": PortfolioItems,
  "project-cost": ProjectCost,
  "readiness-check": ReadinessCheck,
  "sac-planning": SacPlanning,
  "sac-story": SacStory,
  "sales-orders": SalesOrders,
  "sf-employee": SfEmployee,
  "sf-recruiting": SfRecruiting,
  "site-inspections": SiteInspections,
  "statutory-reports": StatutoryReports,
  "workforce": Workforce,
} satisfies Record<string, () => React.ReactElement>;
export type ScreenKey = keyof typeof CATALOG;
