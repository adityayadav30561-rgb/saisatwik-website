import type { Metadata } from "next";
import SapHub from "@/components/sap-page/SapHub";
import { SAP_HUB } from "@/content/sap-pages";

export const metadata: Metadata = {
  title: SAP_HUB.seo.title,
  description: SAP_HUB.seo.description,
  alternates: { canonical: "/services/sap/" },
};

export default function SapIndex() {
  return <main><SapHub /></main>;
}
