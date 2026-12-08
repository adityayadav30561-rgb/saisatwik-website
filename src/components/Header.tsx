import Link from "next/link";
import { NAV } from "@/content/site";
import { Logo } from "./ui/Logo";

export default function Header({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const dark = tone === "dark";
  return (
    <header data-header className="absolute inset-x-0 top-0 z-50">
      <div className="mx-auto flex h-20 max-w-[1320px] items-center justify-between px-6">
        <Link href="/" aria-label="SaiSatwik Technologies home"><Logo light={dark} /></Link>
        <nav className={`hidden items-center gap-1 rounded-full px-2 py-1.5 text-[14px] lg:flex ${dark ? "bg-white/[0.04] text-white/75 ring-1 ring-white/10 backdrop-blur" : "bg-white/70 text-navy/75 ring-1 ring-navy/10 backdrop-blur"}`}>
          {NAV.map((n) => (
            <Link key={n.label} href={n.href} className={`rounded-full px-3.5 py-1.5 transition ${dark ? "hover:bg-white/10 hover:text-white" : "hover:bg-navy/5 hover:text-navy"}`}>
              {n.label}{n.external && <span className="ml-0.5 opacity-60">↗</span>}
            </Link>
          ))}
        </nav>
        <Link href="/contact/" className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-brand px-5 py-2.5 text-[14px] font-medium text-white shadow-[0_8px_30px_-8px_rgba(37,99,235,0.8)]">
          <span className="relative z-10">Book a consultation</span>
          <span className="relative z-10 transition-transform group-hover:translate-x-0.5">→</span>
          <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
        </Link>
      </div>
    </header>
  );
}
