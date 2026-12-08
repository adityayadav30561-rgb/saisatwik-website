import Launchpad from "./Launchpad";
import EppmGantt from "./EppmGantt";
import FinanceOverview from "./FinanceOverview";
import DrcCockpit from "./DrcCockpit";
import Workforce from "./Workforce";
import NetworkActivities from "./NetworkActivities";
import GuiMaterial from "./GuiMaterial";
import type { SapKey } from "@/content/sap";

export const SAP_SCREENS: Record<SapKey, () => React.ReactElement> = {
  eppm: NetworkActivities, s4: GuiMaterial, fico: FinanceOverview, drc: DrcCockpit, sf: Workforce,
};
export { NetworkActivities, GuiMaterial, Launchpad, EppmGantt, FinanceOverview, DrcCockpit, Workforce };
