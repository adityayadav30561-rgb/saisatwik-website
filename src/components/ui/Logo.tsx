import Image from "next/image";

/** The SaiSatwik (STPL) logo from saisatwik.com. `light` = the version for dark backgrounds (white wordmark, blue chevron). */
export function Logo({ light = false, className = "h-10 w-auto" }: { light?: boolean; className?: string }) {
  return <Image src={light ? "/brand/logo-on-dark.png" : "/brand/logo.png"} alt="SaiSatwik Technologies" width={680} height={300} priority className={className} />;
}
