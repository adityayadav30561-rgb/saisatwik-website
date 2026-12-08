import Link from "next/link";
import { CONTACT, FAQS } from "@/content/more";

/** FAQPage structured data, so search engines can show answers directly. */
export function FaqJsonLd() {
  const data = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function FaqIntro({ center = false }: { center?: boolean }) {
  return (
    <div data-in className={center ? "mx-auto max-w-[720px] text-center" : "max-w-[460px]"}>
      <div className="text-[13px] font-medium uppercase tracking-[0.18em] text-brand">Questions</div>
      <h2 className="mt-4 text-balance text-[40px] leading-[1.05] text-navy sm:text-[52px]">Straight answers <span className="accent">before the first call.</span></h2>
    </div>
  );
}

export function AskCard() {
  return (
    <div data-in className="mt-10 rounded-[8px] bg-navy p-6 text-white">
      <div className="text-[17px] font-medium">Still have a question?</div>
      <p className="mt-1 text-[14px] text-white/60">A consultant replies within one working day.</p>
      <div className="mt-5 space-y-2 text-[15px]">
        <a href={`mailto:${CONTACT.email}`} className="block hover:text-glow">{CONTACT.email}</a>
        <a href={`tel:${CONTACT.tel}`} className="block hover:text-glow">{CONTACT.phone}</a>
      </div>
      <Link href="/contact/" className="mt-5 inline-flex rounded-full bg-white px-5 py-2.5 text-[14px] font-medium text-navy hover:bg-glow hover:text-white">Book a consultation →</Link>
    </div>
  );
}

export function Answer({ f }: { f: (typeof FAQS)[number] }) {
  return (
    <>
      <p className="text-[16px] leading-relaxed text-mute">{f.a}</p>
      {f.href && <Link href={f.href} className="mt-3 inline-flex text-[14px] font-medium text-brand">{f.link} →</Link>}
    </>
  );
}
