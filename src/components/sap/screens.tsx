import Launchpad from "./Launchpad";
import EppmGantt from "./EppmGantt";
import FinanceOverview from "./FinanceOverview";
import DrcCockpit from "./DrcCockpit";
import Workforce from "./Workforce";
import type { SapKey } from "@/content/sap";

export const SAP_SCREENS: Record<SapKey, () => React.ReactElement> = {
  eppm: EppmGantt, s4: Launchpad, fico: FinanceOverview, drc: DrcCockpit, sf: Workforce,
};
export { Launchpad, EppmGantt, FinanceOverview, DrcCockpit, Workforce };
