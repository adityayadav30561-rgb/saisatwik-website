import Link from "next/link";
import { CONTACT, FOOTER, LEGAL } from "@/content/more";
import { Logo } from "./ui/Logo";

/** Site footer: link columns from the URL plan, contact details, legal links. */
export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-[1320px] px-5 pb-10 pt-16 sm:px-6 sm:pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-[1.2fr_repeat(3,1fr)_1.2fr]">
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <Logo light />
            <p className="mt-5 max-w-[280px] text-[14.5px] leading-relaxed text-white/55">SAP consulting, software and cloud for project-driven companies in the GCC and India.</p>
          </div>
          {FOOTER.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <div className="font-mono text-[12px] uppercase tracking-[0.14em] text-white/40">{c.title}</div>
              <ul className="mt-5 space-y-2.5 text-[14.5px]">
                {c.links.map((l) => <li key={l.href + l.label}><Link href={l.href} {...(l.ext ? { target: "_blank", rel: "noopener" } : {})} className="text-white/75 transition hover:text-white">{l.label}{l.ext && <span className="ml-1 text-white/35">↗</span>}</Link></li>)}
              </ul>
            </nav>
          ))}
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <div className="font-mono text-[12px] uppercase tracking-[0.14em] text-white/40">Contact</div>
            <div className="mt-5 space-y-2.5 text-[14.5px]">
              <a href={`mailto:${CONTACT.email}`} className="block text-white/75 hover:text-white">{CONTACT.email}</a>
              <a href={`tel:${CONTACT.tel}`} className="block text-white/75 hover:text-white">{CONTACT.phone}</a>
              <address className="pt-2 not-italic leading-relaxed text-white/50">{CONTACT.address.map((l) => <div key={l}>{l}</div>)}</address>
            </div>
            <div className="mt-6 flex gap-4 text-[14px]">{CONTACT.social.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noopener" className="text-white/60 underline-offset-4 hover:text-white hover:underline">{s.label}</a>)}</div>
          </div>
        </div>
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-[13px] text-white/45">
          <span>© {2026} SaiSatwik Technologies Pvt. Ltd.</span>
          <div className="flex flex-wrap gap-6">{LEGAL.map((l) => <Link key={l.href} href={l.href} className="hover:text-white">{l.label}</Link>)}</div>
        </div>
      </div>
    </footer>
  );
}
