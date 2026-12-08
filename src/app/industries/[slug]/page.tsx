import type { Metadata } from "next";
import { notFound } from "next/navigation";
import IndustryView from "@/components/industry/IndustryView";
import { INDUSTRY_PAGES, industryPage } from "@/content/industries";

export function generateStaticParams() {
  return INDUSTRY_PAGES.map((p) => ({ slug: p.slug }));
}

const href = (slug: string) => `/industries/${slug}/`;

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = industryPage(slug);
  if (!p) return {};
  return {
    title: p.seo.title,
    description: p.seo.description,
    alternates: { canonical: href(p.slug) },
    openGraph: { title: p.seo.title, description: p.seo.description, url: href(p.slug), type: "website", images: [{ url: p.hero.img, alt: p.hero.alt }] },
  };
}

export default async function IndustryRoute({ params }: PageProps<"/industries/[slug]">) {
  const { slug } = await params;
  const p = industryPage(slug);
  if (!p) notFound();
  const jsonLd = [
    {
      "@context": "https://schema.org", "@type": "Service",
      name: `SAP for ${p.name}`, serviceType: "SAP consulting and implementation",
      description: p.seo.description, url: href(p.slug),
      audience: { "@type": "BusinessAudience", name: p.name },
      provider: { "@type": "Organization", name: "SaiSatwik Technologies Pvt. Ltd." },
      areaServed: ["Saudi Arabia", "United Arab Emirates", "Qatar", "India"],
    },
    {
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "/" },
        { "@type": "ListItem", position: 2, name: "Industries", item: "/industries/" },
        { "@type": "ListItem", position: 3, name: p.name, item: href(p.slug) },
      ],
    },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: p.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <IndustryView page={p} />
    </main>
  );
}
