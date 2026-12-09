import { CtaF } from "@/components/sections/cta/CtaAlt";
import Problems from "@/components/sap-page/Problems";
import Scope from "@/components/sap-page/Scope";
import { ApproachB } from "@/components/sap-page/alt/Approach";
import Faq from "@/components/sap-page/Faq";
import { FAMILIES, type ServicePage } from "@/content/services";
import ServiceHero, { type ServiceHeroVariant } from "./Hero";
import { Band } from "./Sections";
import { MoreB, StackB } from "./alt/Sections";

/** A service page: hero with product screen, problems → outcomes, scope, approach, tools and quote, photo band, more services, FAQ, CTA. */
export default function ServiceView({ page, hero = "a" }: { page: ServicePage; hero?: ServiceHeroVariant }) {
  return (
    <>
      <ServiceHero page={page} variant={hero} />
      <Problems page={page} outcome="With SaiSatwik" />
      <Scope page={page} />
      <ApproachB page={page} />
      <StackB page={page} />
      <Band page={page} />
      <MoreB page={page} />
      <Faq page={page} title={<>{page.name}: <span className="accent">straight answers.</span></>} />
      <CtaF head={["Tell us what you need.", "A consultant replies within one working day."]} primary={{ label: `${page.hero.cta} →`, href: `/contact/?topic=${FAMILIES[page.family].topic}` }} secondary={{ label: "All services", href: "/services/" }} />
    </>
  );
}
