import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SapPageView from "@/components/sap-page/SapPageView";
import { SAP_PAGES, sapHref, sapPage } from "@/content/sap-pages";

export function generateStaticParams() {
  return SAP_PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/sap/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = sapPage(slug);
  if (!p) return {};
  return {
    title: p.seo.title,
    description: p.seo.description,
    alternates: { canonical: sapHref(p.slug) },
    openGraph: { title: p.seo.title, description: p.seo.description, url: sapHref(p.slug), type: "website" },
  };
}

export default async function SapRoute({ params }: PageProps<"/services/sap/[slug]">) {
  const { slug } = await params;
  const p = sapPage(slug);
  if (!p) notFound();
  const jsonLd = [
    {
      "@context": "https://schema.org", "@type": "Service",
      name: p.name, serviceType: p.kind === "solution" ? `${p.name} consulting and implementation` : p.name,
      description: p.seo.description, url: sapHref(p.slug),
      provider: { "@type": "Organization", name: "SaiSatwik Technologies Pvt. Ltd." },
      areaServed: ["Saudi Arabia", "United Arab Emirates", "Qatar", "India"],
    },
    {
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "/" },
        { "@type": "ListItem", position: 2, name: "SAP", item: "/services/sap/" },
        { "@type": "ListItem", position: 3, name: p.name, item: sapHref(p.slug) },
      ],
    },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: p.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <SapPageView page={p} />
    </main>
  );
}
