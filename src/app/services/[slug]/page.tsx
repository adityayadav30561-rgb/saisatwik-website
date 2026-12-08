import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceView from "@/components/service/ServiceView";
import { FAMILIES, SERVICE_PAGES, serviceHref, servicePage } from "@/content/services";

export function generateStaticParams() {
  return SERVICE_PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = servicePage(slug);
  if (!p) return {};
  const img = FAMILIES[p.family].img;
  return {
    title: p.seo.title,
    description: p.seo.description,
    alternates: { canonical: serviceHref(p.slug) },
    openGraph: { title: p.seo.title, description: p.seo.description, url: serviceHref(p.slug), type: "website", images: [{ url: img }] },
  };
}

export default async function ServiceRoute({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const p = servicePage(slug);
  if (!p) notFound();
  const fam = FAMILIES[p.family];
  const crumbs = [{ name: "Home", item: "/" }, { name: "Services", item: "/services/" }, ...(fam.hub !== p.slug ? [{ name: fam.name, item: serviceHref(fam.hub) }] : []), { name: p.name, item: serviceHref(p.slug) }];
  const jsonLd = [
    {
      "@context": "https://schema.org", "@type": "Service",
      name: p.name, serviceType: p.hero.eyebrow, description: p.seo.description, url: serviceHref(p.slug),
      provider: { "@type": "Organization", name: "SaiSatwik Technologies Pvt. Ltd." },
      areaServed: ["India", "Saudi Arabia", "United Arab Emirates", "Qatar"],
    },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: c.item })) },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: p.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <ServiceView page={p} />
    </main>
  );
}
