import type { Head } from "@/content/sap-pages";
import type { SvcScreenKey } from "@/components/svc-screens";

export type FamilyKey = "software" | "bizapps" | "cloud" | "consulting" | "bpo" | "talent";

export type ServicePage = {
  slug: string;
  family: FamilyKey;
  /** Short name used in breadcrumbs, cards and menus. */
  name: string;
  /** One-line summary for cards. */
  line: string;
  icon: string;
  seo: { title: string; description: string };
  hero: { eyebrow: string; h1: Head; sub: string; cta: string; facts: { v: string; l: string }[]; screen: SvcScreenKey };
  problems: { h2: Head; intro: string; items: { p: string; o: string }[] };
  scope: { h2: Head; intro: string; groups: { t: string; items: string[] }[] };
  approach: { h2: Head; intro: string; steps: { t: string; d: string; w?: string }[] };
  /** Technologies, platforms or tools named on the page. */
  stack: string[];
  /** Industry slugs from INDUSTRIES (home.ts). */
  industries: string[];
  faqs: { q: string; a: string }[];
  /** Service slugs, or "sap:<slug>" for SAP pages. */
  related: string[];
};

export type Family = {
  key: FamilyKey;
  name: string;
  icon: string;
  topic: string;
  img: string;
  alt: string;
  band: { img: string; alt: string; line: string };
  /** Testimonial company (TESTIMONIALS in home.ts) to quote on this family's pages. */
  quote?: string;
  /** Overview page slug and its child pages, in menu order. */
  hub: string;
  pages: string[];
};
