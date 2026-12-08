/** SaiSatwik mark: a chevron that resolves out of pixels, redrawn from the STPL logo. */
const PIXELS: [number, number, number][] = [
  [0, 2, 0.35], [1, 1, 0.5], [1, 4, 0.4], [2, 3, 0.7], [2, 0, 0.3], [3, 2, 0.8], [3, 5, 0.5], [4, 4, 0.9], [4, 1, 0.6],
  [0, 9, 0.35], [1, 10, 0.5], [1, 7, 0.4], [2, 8, 0.7], [2, 11, 0.3], [3, 9, 0.8], [3, 6, 0.5], [4, 7, 0.9], [4, 10, 0.6],
  [5, 3, 1], [5, 8, 1], [6, 4, 1], [6, 7, 1], [5, 5, 0.8], [5, 6, 0.8],
];
export function Mark({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      {PIXELS.map(([x, y, o], i) => (
        <rect key={i} x={x * 1.45} y={y * 1.85 + 1} width="1.15" height="1.15" fill="#2563eb" opacity={o} />
      ))}
      <path d="M9.5 4.5 L22.5 12 L9.5 19.5 L13.5 12 Z" fill="#2563eb" />
    </svg>
  );
}
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <Mark className="size-8" />
      <span className={`leading-none ${light ? "text-white" : "text-navy"}`}>
        <span className="block text-[17px] font-semibold tracking-tight">SaiSatwik</span>
        <span className={`block text-[10px] font-medium uppercase tracking-[0.22em] ${light ? "text-white/50" : "text-mute"}`}>Technologies</span>
      </span>
    </span>
  );
}
