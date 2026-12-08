import DotMap from "@/components/sections/locations/DotMap";

/** Covers drawn in code from what each post is about; no stock imagery. Solid fields, no glows. */
const BG: Record<string, [string, string]> = {
  scurve: ["#10244f", "#fff"], phone: ["#0f3d33", "#fff"], bahrain: ["#efe9dd", "#10244f"],
  ecc: ["#2563eb", "#fff"], evm: ["#f3f4f7", "#10244f"], roadmap: ["#050b1a", "#fff"],
};

function Motif({ m, fg }: { m: string; fg: string }) {
  switch (m) {
    case "scurve": {
      const pts = (k: number) => Array.from({ length: 21 }, (_, i) => { const t = i / 20; const y = 1 / (1 + Math.exp(-10 * (t - 0.5 - k))); return `${40 + t * 320},${220 - y * 170}`; }).join(" ");
      return (<g fill="none" strokeWidth="2.5">
        {[0, 1, 2, 3].map((i) => <line key={i} x1="40" x2="360" y1={50 + i * 57} y2={50 + i * 57} stroke={fg} strokeOpacity=".12" strokeWidth="1" />)}
        <polyline data-draw pathLength={1} strokeDasharray="1" points={pts(0)} stroke={fg} strokeOpacity=".45" />
        <polyline data-draw pathLength={1} strokeDasharray="1" points={pts(0.08)} stroke="#60a5fa" />
        <text x="40" y="36" fontSize="13" fill={fg} fillOpacity=".7" fontFamily="var(--font-code)">PLANNED vs ACTUAL · CUMULATIVE</text>
      </g>);
    }
    case "phone":
      return (<g>
        <rect x="150" y="30" width="100" height="200" rx="18" fill="none" stroke={fg} strokeWidth="2.5" />
        <rect x="185" y="40" width="30" height="7" rx="3.5" fill={fg} fillOpacity=".5" />
        <text x="236" y="85" textAnchor="end" fontSize="20" fill={fg} fontFamily="serif">مرحبا</text>
        {[100, 122, 144].map((y, i) => <rect key={y} x="164" y={y} width={i === 1 ? 50 : 72} height="10" rx="5" fill={fg} fillOpacity=".25" />)}
        <rect x="164" y="178" width="72" height="28" rx="8" fill="#34d399" />
        <text x="200" y="197" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0f3d33" fontFamily="var(--font-code)">PDPL ✓</text>
        <text x="40" y="58" fontSize="13" fill={fg} fillOpacity=".7" fontFamily="var(--font-code)">NAFATH · MADA</text>
      </g>);
    case "bahrain":
      return (<g>
        <foreignObject x="0" y="0" width="400" height="260"><DotMap dark={false} viewBox="150 80 160 105" className="h-full w-full" /></foreignObject>
        <circle cx="287" cy="190" r="16" fill="none" stroke="#2563eb" strokeWidth="2.5" />
        <text x="310" y="170" fontSize="15" fontWeight="600" fill="#10244f" fontFamily="var(--font-code)">MANAMA</text>
      </g>);
    case "ecc":
      return (<g fontFamily="var(--font-head)" fill={fg}>
        <text x="40" y="150" fontSize="74" fillOpacity=".45">ECC</text>
        <text x="190" y="150" fontSize="54" fillOpacity=".8">→</text>
        <text x="250" y="150" fontSize="74">S/4</text>
        <text x="40" y="200" fontSize="13" fontFamily="var(--font-code)" fillOpacity=".75">UNIVERSAL JOURNAL · ACDOCA</text>
      </g>);
    case "evm":
      return (<g fill={fg}>
        <text x="200" y="125" textAnchor="middle" fontSize="54" fontFamily="var(--font-head)">CPI = EV ÷ AC</text>
        <text x="200" y="175" textAnchor="middle" fontSize="28" fontFamily="var(--font-head)" fillOpacity=".55">SPI = EV ÷ PV</text>
        <text x="200" y="215" textAnchor="middle" fontSize="12" fontFamily="var(--font-code)" fillOpacity=".6">CNE1 · CNE2 · CNE5</text>
      </g>);
    case "roadmap":
      return (<g>
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} data-grow-x x={50 + i * 58} y={60 + i * 32} width={[60, 70, 120, 150, 70][i]} height="18" fill={i === 2 ? "#60a5fa" : fg} fillOpacity={i === 2 ? 1 : 0.3} />)}
        {[0, 1, 2, 3, 4].map((i) => <text key={i} x="40" y={74 + i * 32} textAnchor="end" fontSize="11" fill={fg} fillOpacity=".55" fontFamily="var(--font-code)">P{i + 1}</text>)}
      </g>);
  }
  return null;
}

export default function Cover({ motif, className = "" }: { motif: string; className?: string }) {
  const [bg, fg] = BG[motif] ?? BG.evm;
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: bg }}>
      <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid meet" className="absolute inset-0 h-full w-full"><Motif m={motif} fg={fg} /></svg>
    </div>
  );
}
