"use client";
import { useLayoutEffect, useRef, useState } from "react";

/**
 * Renders children at a fixed "real" design size (e.g. 1440x900) and scales the whole
 * thing to the width of its container, so mock-up screens keep real-app density.
 */
export default function ScaledScreen({
  width = 1440, height = 900, className = "", children,
}: { width?: number; height?: number; className?: string; children: React.ReactNode }) {
  const outer = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.5);
  useLayoutEffect(() => {
    const el = outer.current!;
    const ro = new ResizeObserver(() => setScale(el.clientWidth / width));
    ro.observe(el);
    return () => ro.disconnect();
  }, [width]);
  return (
    <div ref={outer} className={`relative w-full overflow-hidden ${className}`} style={{ aspectRatio: `${width} / ${height}` }}>
      <div style={{ width, height, transform: `scale(${scale})`, transformOrigin: "top left" }} className="absolute left-0 top-0">
        {children}
      </div>
    </div>
  );
}
