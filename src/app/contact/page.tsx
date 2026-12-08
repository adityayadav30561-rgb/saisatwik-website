import type { Metadata } from "next";
import ContactA from "@/components/sections/contact/ContactA";
import { CONTACT } from "@/content/more";

export const metadata: Metadata = {
  title: "Contact | SaiSatwik Technologies",
  description: "Talk to an SAP, software or cloud consultant. A consultant replies within one working day. Greater Noida, Riyadh, Dubai and Doha.",
  alternates: { canonical: "/contact/" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact SaiSatwik Technologies",
  mainEntity: {
    "@type": "Organization",
    name: "SaiSatwik Technologies Pvt. Ltd.",
    email: CONTACT.email,
    telephone: CONTACT.tel,
    address: { "@type": "PostalAddress", streetAddress: `${CONTACT.address[0]}, ${CONTACT.address[1]}`, addressLocality: "Greater Noida", addressRegion: "Uttar Pradesh", postalCode: "201009", addressCountry: "IN" },
    sameAs: CONTACT.social.map((s) => s.href),
  },
};

// Contact page: the winning design from /lab/contact/.
export default function Contact() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <ContactA />
    </main>
  );
}
