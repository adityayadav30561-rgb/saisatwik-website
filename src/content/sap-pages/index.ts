import { SOLUTIONS } from "./solutions";
import { SERVICES } from "./services";
import type { SapPage } from "./types";

export type { SapPage, ScreenStep, Head } from "./types";
export { SOLUTIONS, SERVICES };

export const SAP_PAGES: SapPage[] = [...SOLUTIONS, ...SERVICES];
export const sapPage = (slug: string) => SAP_PAGES.find((p) => p.slug === slug);
export const sapHref = (slug: string) => `/services/sap/${slug}/`;

/** The /services/sap/ hub. */
export const SAP_HUB = {
  seo: {
    title: "SAP Consulting, Implementation & Support | SaiSatwik",
    description: "Independent SAP consultancy for the GCC and India: S/4HANA, EPPM, DRC for ZATCA, SuccessFactors, BTP and Analytics Cloud, from readiness check to long-term support.",
  },
  eyebrow: "SAP",
  h1: ["SAP for companies that run", "on projects, people and compliance."] as [string, string],
  sub: "We design, implement, migrate and support SAP for project-driven businesses in Saudi Arabia, the UAE, Qatar and India. Choose a product to see what it looks like in use, or a service to see how we deliver it.",
  solutionsIntro: "The SAP products we implement, each shown with the screens your teams will use.",
  servicesIntro: "How we deliver: from a free readiness check to the support desk after go-live.",
};
