import { CtaF } from "@/components/sections/cta/CtaAlt";
import ScreenTour from "@/components/sap-page/ScreenTour";
import Faq from "@/components/sap-page/Faq";
import type { IndustryPage } from "@/content/industries";
import IndustryHero from "./Hero";
import { IndustryHeroB, IndustryHeroC } from "./alt/Hero";

export type IndustryHeroVariant = "a" | "b" | "c";
const HEROES = { a: IndustryHero, b: IndustryHeroB, c: IndustryHeroC };
import { Band, Challenges, Flow, Others, Solutions } from "./Sections";

/** An industry page: hero, challenges, value chain, SAP screens, solutions, photo band, FAQ, other industries, CTA. */
export default function IndustryView({ page, hero = "b" }: { page: IndustryPage; hero?: IndustryHeroVariant }) {
  const Hero = HEROES[hero];
  return (
    <>
      <Hero page={page} />
      <Challenges page={page} />
      <Flow page={page} />
      <ScreenTour page={page} />
      <Solutions page={page} />
      <Band page={page} />
      <Faq page={page} title={<>SAP for {page.name.toLowerCase()}: <span className="accent">straight answers.</span></>} />
      <Others page={page} />
      <CtaF />
    </>
  );
}
