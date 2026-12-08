import Link from "next/link";
import { BLOG_CATS } from "@/content/more";

export function InsightsIntro({ dark = false }: { dark?: boolean }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-6">
      <div data-in className="max-w-[620px]">
        <div className={`text-[13px] font-medium uppercase tracking-[0.18em] ${dark ? "text-glow" : "text-brand"}`}>Insights</div>
        <h2 className={`mt-4 text-balance text-[40px] leading-[1.05] sm:text-[52px] ${dark ? "text-white" : "text-navy"}`}>Notes from the project floor. <span className="accent">Written by our consultants.</span></h2>
      </div>
      <div data-in className="flex flex-wrap gap-2">
        {BLOG_CATS.map((c) => <Link key={c.href} href={c.href} className={`rounded-full px-4 py-2 text-[14px] ring-1 transition ${dark ? "text-white/80 ring-white/20 hover:bg-white hover:text-ink" : "text-navy ring-navy/15 hover:bg-navy hover:text-white"}`}>{c.label}</Link>)}
        <Link href="/blog/" className={`rounded-full px-4 py-2 text-[14px] font-medium ${dark ? "bg-white text-ink" : "bg-navy text-white"}`}>All insights →</Link>
      </div>
    </div>
  );
}
