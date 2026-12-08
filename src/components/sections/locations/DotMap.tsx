import { DOTS, MAP } from "@/content/mapdots";
import { GCC, GCC_NEXT, HQ } from "@/content/reach";

const G = 10; // px per grid cell in the SVG's own units
export const MAP_W = MAP.cols * G;
export const MAP_H = MAP.rows * G;
const dots = DOTS.split(";").map((s) => { const [x, y, c] = s.split(","); return { x: +x * G, y: +y * G, c: c ?? "" }; });

/** Project lon/lat to the dot map's SVG units. */
export function proj(lon: number, lat: number) {
  return { x: ((lon - MAP.lon0) / MAP.step) * G, y: ((MAP.lat0 - lat) / MAP.step) * G };
}

/** Quadratic arc between two points that bows upward. */
export function arc(a: { x: number; y: number }, b: { x: number; y: number }, lift = 0.35) {
  const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, d = Math.hypot(b.x - a.x, b.y - a.y);
  return `M${a.x},${a.y} Q${mx},${my - d * lift} ${b.x},${b.y}`;
}

type Tone = { live: string; next: string; india: string; land: string };
const DARK: Tone = { live: "#60a5fa", next: "#3b5b9a", india: "#34d399", land: "rgba(255,255,255,0.13)" };
const LIGHT: Tone = { live: "#2563eb", next: "#93b4f0", india: "#10b981", land: "rgba(16,36,79,0.12)" };

/**
 * Dot-matrix map of the GCC and India. Countries we serve are tinted; dots carry data-dot / data-c
 * so sections can animate them. Children render on top in the same coordinate space.
 */
export default function DotMap({ dark = true, className = "", children, viewBox, preserve }: { dark?: boolean; className?: string; children?: React.ReactNode; viewBox?: string; preserve?: string }) {
  const t = dark ? DARK : LIGHT;
  const fill = (c: string) => (c === "sa" || c === "ae" || c === "qa" ? t.live : c === "in" ? t.india : c ? t.next : t.land);
  return (
    <svg viewBox={viewBox ?? `0 0 ${MAP_W} ${MAP_H}`} preserveAspectRatio={preserve} className={className} role="img" aria-label="Map of the GCC and India showing where SaiSatwik works">
      <g>
        {dots.map((d, i) => <circle key={i} data-dot data-c={d.c || undefined} cx={d.x + G / 2} cy={d.y + G / 2} r={d.c ? 3.3 : 2.6} fill={fill(d.c)} />)}
      </g>
      {children}
    </svg>
  );
}

/** Pins with a pulse ring, for every live GCC city plus HQ. */
export function Pins({ dark = true, labels = true }: { dark?: boolean; labels?: boolean }) {
  const hq = proj(HQ.lon, HQ.lat);
  const txt = dark ? "#fff" : "#10244f";
  return (
    <g>
      {GCC_NEXT.map((c) => { const p = proj(c.lon, c.lat); return (
        <g key={c.k} data-pin-next><circle cx={p.x} cy={p.y} r="4" fill="none" stroke={dark ? "#6b8ad1" : "#7d9ee6"} strokeWidth="1.5" strokeDasharray="2 2" /></g>
      ); })}
      {[...GCC.map((c) => ({ k: c.k, x: proj(c.lon, c.lat).x, y: proj(c.lon, c.lat).y, l: c.city, col: dark ? "#60a5fa" : "#2563eb" })), { k: "hq", x: hq.x, y: hq.y, l: "HQ · Greater Noida", col: dark ? "#34d399" : "#059669" }].map((p) => (
        <g key={p.k} data-pin>
          <circle data-pulse cx={p.x} cy={p.y} r="6" fill={p.col} opacity="0.35" style={{ transformOrigin: `${p.x}px ${p.y}px`, transformBox: "view-box" }} />
          <circle cx={p.x} cy={p.y} r="6" fill={p.col} stroke={dark ? "#050b1a" : "#fff"} strokeWidth="2.5" />
          {labels && <text data-pin-label x={p.x + (p.k === "sa" ? -12 : p.k === "qa" ? 4 : 12)} y={p.y + (p.k === "sa" ? 18 : p.k === "qa" ? -12 : p.k === "ae" ? 18 : 5)} textAnchor={p.k === "sa" ? "end" : "start"} fontSize="15" fontWeight="600" fill={txt} style={{ paintOrder: "stroke" }} stroke={dark ? "#050b1a" : "#fff"} strokeWidth="4" strokeLinejoin="round">{p.l}</text>}
        </g>
      ))}
    </g>
  );
}

/** Arcs from HQ to each live GCC city; drawn with pathLength=1 so GSAP can animate dashoffset. */
export function Arcs({ dark = true }: { dark?: boolean }) {
  const hq = proj(HQ.lon, HQ.lat);
  return (
    <g fill="none">
      {GCC.map((c) => <path key={c.k} data-arc d={arc(hq, proj(c.lon, c.lat), 0.28)} pathLength={1} strokeDasharray="1" stroke={dark ? "url(#arcg)" : "#2563eb"} strokeWidth="2" strokeLinecap="round" opacity={dark ? 1 : 0.6} />)}
      <defs><linearGradient id="arcg" x1="1" x2="0"><stop offset="0" stopColor="#34d399" /><stop offset="1" stopColor="#60a5fa" /></linearGradient></defs>
    </g>
  );
}
