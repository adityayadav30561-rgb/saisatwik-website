import type { Family, FamilyKey, ServicePage } from "./types";
import { SOFTWARE } from "./software";
import { BIZAPPS, CLOUD } from "./bizapps-cloud";
import { CONSULTING } from "./consulting";
import { BPO } from "./bpo";
import { TALENT } from "./talent";
import { sapHref, sapPage } from "@/content/sap-pages";

export type { ServicePage, Family, FamilyKey };

export const SERVICE_PAGES: ServicePage[] = [...SOFTWARE, ...BIZAPPS, ...CLOUD, ...CONSULTING, ...BPO, ...TALENT];
export const servicePage = (slug: string) => SERVICE_PAGES.find((p) => p.slug === slug);
export const serviceHref = (slug: string) => `/services/${slug}/`;

export const FAMILIES: Record<FamilyKey, Family> = {
  software: {
    key: "software", name: "Software Development", icon: "code", topic: "software", quote: "Raiply",
    img: "/services/software.webp", alt: "Developers working at their desks",
    band: { img: "/services/software-team.webp", alt: "A product team working together on laptops", line: "Working software every two weeks beats a perfect plan every time. You see progress, and you steer it." },
    hub: "software-development", pages: ["custom-software-development", "web-application-development", "mobile-app-development", "ecommerce-development", "enterprise-software-development", "bi-development"],
  },
  bizapps: {
    key: "bizapps", name: "Business Applications", icon: "layers", topic: "business-apps",
    img: "/services/bizapps.webp", alt: "Two colleagues celebrating at a desk",
    band: { img: "/services/bizapps-dashboard.webp", alt: "A laptop showing a business dashboard", line: "Configure before you customise. Standard software, set up well, is cheaper to run and easier to upgrade." },
    hub: "business-applications", pages: ["business-central", "salesforce"],
  },
  cloud: {
    key: "cloud", name: "Cloud", icon: "cloud", topic: "cloud",
    img: "/services/cloud.webp", alt: "An engineer with a laptop in a data centre aisle",
    band: { img: "/services/cloud-racks.webp", alt: "Server racks with network cabling", line: "Every workload moves only after it has been rehearsed. Cutover night should be the most boring night of the project." },
    hub: "cloud-implementation", pages: ["cloud-implementation", "cloud-application-upgrade"],
  },
  consulting: {
    key: "consulting", name: "Consulting", icon: "compass", topic: "consultation", quote: "Tech Mahindra",
    img: "/services/consulting.webp", alt: "A workshop with sticky notes on a wall",
    band: { img: "/services/consulting-talk.webp", alt: "A consultant presenting to a meeting room", line: "A good recommendation names what to stop doing, not just what to start." },
    hub: "consulting", pages: ["technology-consulting", "business-consulting", "process-consulting", "digital-transformation-consulting"],
  },
  bpo: {
    key: "bpo", name: "Customer Support Outsourcing", icon: "headset", topic: "support-outsourcing",
    img: "/services/support.webp", alt: "A support agent on a call at his workstation",
    band: { img: "/services/support-floor.webp", alt: "An open-plan office floor", line: "Every contact is a chance to learn why customers needed help, and to make sure the next one doesn't have to ask." },
    hub: "bpo", pages: ["customer-service-outsourcing", "chat-support", "email-support", "technical-support", "telemarketing", "data-entry"],
  },
  talent: {
    key: "talent", name: "Hire Talent", icon: "users", topic: "hire-talent", quote: "Liberty",
    img: "/services/talent.webp", alt: "Two people in an interview across a meeting table",
    band: { img: "/services/talent-offer.webp", alt: "Two people shaking hands over a signed contract", line: "We send fewer CVs, because every one has been screened by someone who has done the job." },
    hub: "staff-augmentation", pages: ["staff-augmentation", "contract-staffing", "permanent-staffing", "bulk-hiring"],
  },
};
export const FAMILY_ORDER: FamilyKey[] = ["software", "bizapps", "cloud", "consulting", "bpo", "talent"];

/** Resolve a related entry ("slug" or "sap:slug") to a card. */
export function relatedCard(ref: string): { href: string; name: string; line: string; kind: string } | null {
  if (ref.startsWith("sap:")) {
    const p = sapPage(ref.slice(4));
    return p ? { href: sapHref(p.slug), name: p.name, line: `${p.hero.h1[0]} ${p.hero.h1[1]}`, kind: "SAP" } : null;
  }
  const p = servicePage(ref);
  return p ? { href: serviceHref(p.slug), name: p.name, line: p.line, kind: FAMILIES[p.family].name } : null;
}

export const SERVICES_HUB = {
  seo: {
    title: "Services: Software, Business Apps, Cloud, Consulting, Support & Talent | SaiSatwik",
    description: "SaiSatwik's services beyond SAP: software and app development, Business Central and Salesforce, cloud migration, consulting, customer support outsourcing and IT staffing, for India and the GCC.",
  },
  h1: ["One partner for systems,", "software and teams."] as [string, string],
  sub: "SAP is our core. Around it, we build software, implement business applications, move workloads to the cloud, advise on change, run customer support and hire the people projects need.",
};
