import Image from "next/image";

export function BrowserFrame({ url, children, dark = false, className = "" }: { url: string; children: React.ReactNode; dark?: boolean; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-xl border shadow-[0_40px_120px_-30px_rgba(5,11,26,0.45)] ${dark ? "border-white/10 bg-[#0d1428]" : "border-black/10 bg-white"} ${className}`}>
      <div className={`flex h-8 items-center gap-2 px-3 ${dark ? "bg-white/5" : "bg-[#f1f3f6]"}`}>
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <div className={`mx-auto flex h-5 w-1/2 items-center justify-center rounded-md text-[10px] ${dark ? "bg-white/5 text-white/50" : "bg-white text-black/45"}`}>{url}</div>
      </div>
      {children}
    </div>
  );
}

export function Phone({ src, alt, className = "", priority = false }: { src: string; alt: string; className?: string; priority?: boolean }) {
  return (
    <div className={`relative aspect-[360/782] rounded-[2.4rem] bg-[#0b0f19] p-[0.55rem] shadow-[0_40px_80px_-20px_rgba(5,11,26,0.6)] ring-1 ring-white/10 ${className}`}>
      <div className="relative h-full w-full overflow-hidden rounded-[1.9rem] bg-black">
        <Image src={src} alt={alt} fill sizes="320px" className="object-cover object-top" priority={priority} />
      </div>
      <div className="absolute left-1/2 top-3 h-[1.1rem] w-[30%] -translate-x-1/2 rounded-full bg-black" />
    </div>
  );
}
