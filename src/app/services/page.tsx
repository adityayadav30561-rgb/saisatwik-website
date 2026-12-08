import type { Metadata } from "next";
import ServicesHub from "@/components/service/ServicesHub";
import { SERVICES_HUB } from "@/content/services";

export const metadata: Metadata = {
  title: SERVICES_HUB.seo.title,
  description: SERVICES_HUB.seo.description,
  alternates: { canonical: "/services/" },
  openGraph: { title: SERVICES_HUB.seo.title, description: SERVICES_HUB.seo.description, url: "/services/", type: "website" },
};

export default function ServicesRoute() {
  return <main><ServicesHub /></main>;
}
