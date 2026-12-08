import Link from "next/link";
import HeroB from "@/components/sections/hero/HeroB";
import SapA from "@/components/sections/sap/SapA";

// Homepage: sections are added here as each one's winning design is chosen in /lab.
export default function Home() {
  return (
    <main>
      <HeroB />
      <SapA />
      <section className="bg-ink px-6 py-24 text-center text-white/60">
        <p className="text-[15px]">Sections 4–14 are next in the design lab.</p>
        <Link href="/lab/" className="mt-3 inline-block text-[15px] font-medium text-glow">Open the design lab →</Link>
      </section>
    </main>
  );
}
