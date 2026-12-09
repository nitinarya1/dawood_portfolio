"use client";

import { useEffect, useState } from "react";

/** Current time in Bengaluru (IST), updated every 30 s. Null until mounted (avoids hydration mismatch). */
export function useIstTime() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const read = () => {
      const d = new Date();
      return new Date(d.getTime() + d.getTimezoneOffset() * 60000 + 5.5 * 3600000);
    };
    setNow(read());
    const id = setInterval(() => setNow(read()), 30000);
    return () => clearInterval(id);
  }, []);
  return now;
}

export const hhmm = (d: Date) => `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
