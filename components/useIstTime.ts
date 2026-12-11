"use client";

import { useEffect, useState } from "react";

const readIst = () => {
  const d = new Date();
  return new Date(d.getTime() + d.getTimezoneOffset() * 60000 + 5.5 * 3600000);
};

/** Current time in Bengaluru (IST). Null until mounted, which avoids a hydration mismatch. */
export function useIstTime(everyMs = 30000) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const first = setTimeout(() => setNow(readIst()));
    const id = setInterval(() => setNow(readIst()), everyMs);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, [everyMs]);
  return now;
}

const pad = (n: number) => String(n).padStart(2, "0");
export const hhmm = (d: Date) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;
export const hhmmss = (d: Date) => `${hhmm(d)}:${pad(d.getSeconds())}`;
/** 13.5 → "13:30" */
export const fromHours = (h: number) => `${pad(Math.floor(h) % 24)}:${pad(Math.round((h % 1) * 60))}`;
