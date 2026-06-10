"use client";

import { useCountUp } from "@/lib/useCountUp";

/** Animated number that counts up when scrolled into view, with custom formatting. */
export function CountUp({
  value,
  format,
  duration,
}: {
  value: number;
  format?: (n: number) => string;
  duration?: number;
}) {
  const { ref, value: v } = useCountUp(value, duration);
  return <span ref={ref}>{format ? format(v) : v.toLocaleString("en-IN")}</span>;
}
