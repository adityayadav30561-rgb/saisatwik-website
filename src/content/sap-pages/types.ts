import type { ScreenKey } from "@/components/sap/catalog";

/** A headline in two tones: the plain part, then the quieter `.accent` part. */
export type Head = [string, string];

export type ScreenStep = { key: ScreenKey; url: string; tag: string; title: string; body: string; points: string[] };

export type SapPage = {
  slug: string;
  kind: "solution" | "service";
  /** Short name used in breadcrumbs, cards and menus. */
  name: string;
  /** ?topic= key preselected on the contact form. */
  topic: string;
  seo: { title: string; description: string };
  hero: { eyebrow: string; h1: Head; sub: string; cta: string; facts: { v: string; l: string }[]; screen: ScreenKey; url: string };
  /** Why the page exists: what goes wrong today and what changes. */
  problems: { h2: Head; intro: string; items: { p: string; o: string }[] };
  screens: { h2: Head; intro: string; items: ScreenStep[] };
  scope: { h2: Head; intro: string; groups: { t: string; items: string[] }[] };
  approach: { h2: Head; intro: string; steps: { t: string; d: string; w?: string }[] };
  industries: { slug: string; note: string }[];
  faqs: { q: string; a: string }[];
  related: string[];
};
