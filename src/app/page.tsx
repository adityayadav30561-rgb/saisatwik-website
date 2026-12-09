import HeroB from "@/components/sections/hero/HeroB";
import TrustA from "@/components/sections/trust/TrustA";
import SapA from "@/components/sections/sap/SapA";
import EccA from "@/components/sections/ecc/EccA";
import ServicesA from "@/components/sections/services/ServicesA";
import WorkA from "@/components/sections/work/WorkA";
import MavroB from "@/components/sections/mavro/MavroB";
import IndustriesA from "@/components/sections/industries/IndustriesA";
import ProcessC from "@/components/sections/process/ProcessC";
import LocationsB from "@/components/sections/locations/LocationsB";
import TestimonialsA from "@/components/sections/testimonials/TestimonialsA";
import InsightsA from "@/components/sections/insights/InsightsA";
import FaqA from "@/components/sections/faq/FaqA";
import { CtaF } from "@/components/sections/cta/CtaAlt";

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
      <ProcessC />
      <LocationsB />
      <TestimonialsA />
      <InsightsA />
      <FaqA />
      <CtaF />
    </main>
  );
}
