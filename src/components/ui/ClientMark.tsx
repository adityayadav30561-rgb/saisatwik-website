import Image from "next/image";
import type { CLIENTS } from "@/content/home";

/** A client name shown as its logo where we have one, otherwise as a neutral wordmark. Greyscale by default. */
export default function ClientMark({ c, dark = false, className = "" }: { c: (typeof CLIENTS)[number]; dark?: boolean; className?: string }) {
  if (c.logo && !dark) return (
    <Image src={c.logo} alt={c.name} width={c.w ?? 120} height={40} className={`h-9 w-auto object-contain opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0 ${className}`} />
  );
  return <span className={`whitespace-nowrap text-[21px] font-semibold tracking-[-0.02em] ${dark ? "text-white/55" : "text-navy/45"} ${className}`}>{c.name}</span>;
}
