import Link from "next/link";
import { LAB } from "@/components/lab/registry";

export default function LabIndex() {
  return (
    <main className="min-h-screen bg-paper px-6 py-16">
      <div className="mx-auto max-w-[1100px]">
        <h1 className="text-[40px] font-semibold tracking-tight text-navy">Design lab</h1>
        <p className="mt-2 text-mute">Three designs per section. The winner goes to the homepage.</p>
        {Object.entries(LAB).map(([key, s]) => (
          <section key={key} className="mt-12">
            <h2 className="text-[22px] font-semibold text-navy">{s.name}</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {Object.entries(s.variants).map(([vk, v]) => (
                <Link key={vk} href={`/lab/${key}/${vk}`} className="rounded-2xl bg-white p-5 ring-1 ring-navy/10 transition hover:ring-brand">
                  <div className="font-mono text-[12px] text-brand">{vk.toUpperCase()}{s.winner === vk && <span className="ml-2 rounded-full bg-mint/20 px-2 py-0.5 text-[#047857]">winner</span>}</div>
                  <div className="mt-1 text-[17px] font-semibold text-navy">{v.name}</div>
                  <p className="mt-2 text-[14px] text-mute">{v.idea}</p>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
