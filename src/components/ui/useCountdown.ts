"use client";
import { useEffect, useState } from "react";

export function useCountdown(target: string) {
  const end = new Date(target).getTime();
  const calc = () => {
    const ms = Math.max(0, end - Date.now());
    return { d: Math.floor(ms / 864e5), h: Math.floor(ms / 36e5) % 24, m: Math.floor(ms / 6e4) % 60, s: Math.floor(ms / 1e3) % 60 };
  };
  const [t, setT] = useState<ReturnType<typeof calc> | null>(null);
  useEffect(() => {
    const tick = () => setT(calc());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [end]);
  return t;
}
