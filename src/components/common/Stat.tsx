"use client";

import { useCountUp } from "@/lib/useCountUp";

/** Animated count-up statistic. Reusable in dashboards and marketing. */
export function Stat({
  target,
  prefix = "",
  suffix = "",
  label,
}: {
  target: number;
  prefix?: string;
  suffix?: string;
  label: string;
}) {
  const { ref, value } = useCountUp(target);
  return (
    <div className="text-center sm:text-left">
      <div className="font-display text-4xl sm:text-5xl tracking-tight text-foreground">
        {prefix}
        <span ref={ref}>{value.toLocaleString("en-IN")}</span>
        {suffix}
      </div>
      <div className="mt-1 text-sm text-foreground/55">{label}</div>
    </div>
  );
}
