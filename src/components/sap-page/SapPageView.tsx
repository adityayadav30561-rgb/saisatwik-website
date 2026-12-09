import { CtaF } from "@/components/sections/cta/CtaAlt";
import type { SapPage } from "@/content/sap-pages";
import Hero, { type HeroVariant } from "./Hero";
import Problems from "./Problems";
import ScreenTour from "./ScreenTour";
import Scope from "./Scope";
import Approach from "./Approach";
import Related from "./Related";
import Faq from "./Faq";

/** One SAP solution or service page, in the homepage's design language. */
export default function SapPageView({ page, hero = "a" }: { page: SapPage; hero?: HeroVariant }) {
  return (
    <>
      <Hero page={page} variant={hero} />
      <Problems page={page} />
      <ScreenTour page={page} />
      <Scope page={page} />
      <Approach page={page} />
      <Related page={page} />
      <Faq page={page} />
      <CtaF />
    </>
  );
}
