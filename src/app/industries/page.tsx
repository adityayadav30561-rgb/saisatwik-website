import type { Metadata } from "next";
import IndustriesHub from "@/components/industry/IndustriesHub";
import { INDUSTRIES_HUB } from "@/content/industries";

export const metadata: Metadata = {
  title: INDUSTRIES_HUB.seo.title,
  description: INDUSTRIES_HUB.seo.description,
  alternates: { canonical: "/industries/" },
  openGraph: { title: INDUSTRIES_HUB.seo.title, description: INDUSTRIES_HUB.seo.description, url: "/industries/", type: "website" },
};

export default function IndustriesRoute() {
  return <main><IndustriesHub /></main>;
}
