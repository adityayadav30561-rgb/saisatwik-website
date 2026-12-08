import Link from "next/link";
import HeroB from "@/components/sections/hero/HeroB";
import TrustA from "@/components/sections/trust/TrustA";
import SapA from "@/components/sections/sap/SapA";
import EccA from "@/components/sections/ecc/EccA";
import ServicesA from "@/components/sections/services/ServicesA";
import WorkA from "@/components/sections/work/WorkA";
import MavroB from "@/components/sections/mavro/MavroB";
import IndustriesA from "@/components/sections/industries/IndustriesA";

// Homepage: each section is the winning design from /lab.
export default function Home() {
  return (
    <main>
      <HeroB />
      <TrustA />
      <SapA />
      <EccA />
      <ServicesA />
      <WorkA />
      <MavroB />
      <IndustriesA />
      <section className="bg-ink px-6 py-24 text-center text-white/60">
        <p className="text-[15px]">Sections 9–14 are next in the design lab.</p>
        <Link href="/lab/" className="mt-3 inline-block text-[15px] font-medium text-glow">Open the design lab →</Link>
      </section>
    </main>
  );
}
