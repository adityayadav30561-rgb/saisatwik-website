import { notFound } from "next/navigation";
import Link from "next/link";
import { LAB } from "@/components/lab/registry";

export function generateStaticParams() {
  return Object.entries(LAB).flatMap(([section, s]) => Object.keys(s.variants).map((variant) => ({ section, variant })));
}

export default async function LabVariant({ params }: PageProps<"/lab/[section]/[variant]">) {
  const { section, variant } = await params;
  const s = LAB[section]; const v = s?.variants[variant];
  if (!v) notFound();
  const { C } = v;
  return (
    <main>
      {!section.startsWith("hero") && !s.page && <div className="h-[30vh] bg-ink" />}
      <C />
      {!s.page && <div className="h-[60vh] bg-ink" />}
      <Link href="/lab" data-lab-badge className="fixed bottom-4 left-4 z-[100] rounded-full bg-black/80 px-3 py-1.5 font-mono text-[11px] text-white backdrop-blur">
        {s.name} · {variant.toUpperCase()} · {v.name}
      </Link>
    </main>
  );
}
