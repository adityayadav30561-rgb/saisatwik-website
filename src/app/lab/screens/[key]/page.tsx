import { notFound } from "next/navigation";
import { CATALOG, type ScreenKey } from "@/components/sap/catalog";

/** Every SAP mock-up at its real 1440×900 size, for review. */
export function generateStaticParams() {
  return Object.keys(CATALOG).map((key) => ({ key }));
}

export default async function ScreenPage({ params }: PageProps<"/lab/screens/[key]">) {
  const { key } = await params;
  const S = CATALOG[key as ScreenKey];
  if (!S) notFound();
  return <div className="h-[900px] w-[1440px] overflow-hidden"><S /></div>;
}
