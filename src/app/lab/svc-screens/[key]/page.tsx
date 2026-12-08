import { notFound } from "next/navigation";
import { SVC_SCREENS } from "@/components/svc-screens";

/** Every service mock-up at its real 1440×900 size, for review. */
export function generateStaticParams() {
  return Object.keys(SVC_SCREENS).map((key) => ({ key }));
}

export default async function SvcScreenPage({ params }: PageProps<"/lab/svc-screens/[key]">) {
  const { key } = await params;
  const s = SVC_SCREENS[key as keyof typeof SVC_SCREENS];
  if (!s) notFound();
  return <div className="h-[900px] w-[1440px] overflow-hidden"><s.C /></div>;
}
