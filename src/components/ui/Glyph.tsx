/** Line icons for marketing sections (outside SAP screens). */
const P: Record<string, string> = {
  code: "M8 8l-5 4 5 4m8-8 5 4-5 4M14 4l-4 16",
  layers: "M12 3l9 5-9 5-9-5zm-9 9 9 5 9-5m-18 4 9 5 9-5",
  cloud: "M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.1 9.2 4.5 4.5 0 0 0 7 18z",
  compass: "M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zm3.5 5.5-2 5-5 2 2-5z",
  headset: "M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v5H5a1 1 0 0 1-1-1zm16 0h-3v5h2a1 1 0 0 0 1-1zm-3 5c0 1.5-2 2-5 2",
  users: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0m1-10a3 3 0 1 0 0-6m2 16a6 6 0 0 0-3-5",
  arrow: "M5 12h14m-6-6 6 6-6 6",
  star: "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z",
  check: "M5 12l5 5 9-10",
  plus: "M12 5v14M5 12h14",
  pin: "M12 21s-7-6-7-12a7 7 0 0 1 14 0c0 6-7 12-7 12zm0-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  quote: "M7 7h4v4c0 3-1.5 5-4 6m8-10h4v4c0 3-1.5 5-4 6",
  mail: "M3 6h18v12H3zm0 0 9 7 9-7",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z",
  factory: "M3 21V10l6 4V10l6 4V6h6v15z",
  oil: "M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z",
  bolt: "M13 3 4 14h7l-1 7 9-11h-7z",
  bank: "M3 10l9-6 9 6M5 10v8m4-8v8m6-8v8m4-8v8M3 21h18",
  cart: "M3 4h2l2 12h11l2-8H6M9 20a1 1 0 1 0 0-.1M17 20a1 1 0 1 0 0-.1",
  plane: "M2 16l20-8-6 12-3-5zM13 15l3-7",
  heart: "M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z",
  truck: "M2 6h11v10H2zm11 4h4l3 3v3h-7M6 19a2 2 0 1 0 0-.1M17 19a2 2 0 1 0 0-.1",
  crane: "M4 21V5h12l4 4M4 5l6 6M8 21v-4h4v4M16 5v8",
  gov: "M4 21h16M6 21V11m4 10V11m4 10V11m4 10V11M3 11h18L12 4z",
  coin: "M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zm0 4v10m3-8h-4a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4H9",
  doc: "M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6",
  chat: "M4 5h16v11H9l-5 4z",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
  globe: "M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
  hardhat: "M4 17h16v2H4zM6 17a6 6 0 0 1 12 0M10 7.5V5h4v2.5M9 17v-5m6 5v-5",
  gauge: "M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18zm0-5 4-6M7 12h.01M12 7h.01M17 12h.01",
  wrench: "M14.5 6.5a4 4 0 0 0-5.2 5.2L4 17l3 3 5.3-5.3a4 4 0 0 0 5.2-5.2l-2.5 2.5-2.5-.5-.5-2.5z",
  clipboard: "M9 4h6v3H9zM7 5H5v16h14V5h-2M8 12h8M8 16h5",
  calendar: "M4 6h16v14H4zM4 10h16M8 3v4m8-4v4",
  chart: "M4 20V10m6 10V4m6 16v-8m4 8H2",
  pipe: "M3 9h6v6H3zm12 0h6v6h-6zM9 11h6m-6 2h6M6 9V6m12 3V6",
  leaf: "M5 19c0-9 6-14 15-14 0 9-5 15-14 15M5 19l7-7",
  cog: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm8-3 2-1-2-4-2 1-2-1V5h-4v2l-2 1-2-1-2 4 2 1v2l-2 1 2 4 2-1 2 1v2h4v-2l2-1 2 1 2-4-2-1z",
  box: "M12 3l8 4v10l-8 4-8-4V7zM4 7l8 4 8-4M12 11v10",
  scale: "M12 4v16M5 20h14M4 8h16M7 8l-3 6a3 3 0 0 0 6 0zm10 0-3 6a3 3 0 0 0 6 0z",
  link: "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1",
  barcode: "M4 5v14M7 5v14M10 5v14M14 5v14M16 5v14M20 5v14",
  spark: "M12 3v4m0 10v4M3 12h4m10 0h4M6 6l2.5 2.5m7 7L18 18M6 18l2.5-2.5m7-7L18 6",
};
export default function Glyph({ n, className = "size-5", stroke = 1.7 }: { n: string; className?: string; stroke?: number }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={P[n] ?? P.spark} />
    </svg>
  );
}
