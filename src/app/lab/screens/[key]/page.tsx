import { notFound } from "next/navigation";
import { NetworkActivities, GuiMaterial, Launchpad, EppmGantt, FinanceOverview, DrcCockpit, Workforce } from "@/components/sap/screens";

/** Every SAP mock-up at its real 1440×900 size, for review. */
const ALL: Record<string, () => React.ReactElement> = {
  "network-activities": NetworkActivities, "gui-material": GuiMaterial, launchpad: Launchpad,
  "eppm-gantt": EppmGantt, finance: FinanceOverview, drc: DrcCockpit, workforce: Workforce,
};

export function generateStaticParams() {
  return Object.keys(ALL).map((key) => ({ key }));
}

export default async function ScreenPage({ params }: PageProps<"/lab/screens/[key]">) {
  const { key } = await params;
  const S = ALL[key];
  if (!S) notFound();
  return <div className="h-[900px] w-[1440px] overflow-hidden"><S /></div>;
}
