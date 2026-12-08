"use client";
import { useEffect, useState } from "react";

/** Current time, ticking every `ms`. Null until mounted so server and client markup match. */
export function useNow(ms = 1000) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = setInterval(tick, ms);
    return () => clearInterval(id);
  }, [ms]);
  return now;
}
