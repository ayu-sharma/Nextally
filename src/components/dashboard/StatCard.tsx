"use client";

import { motion } from "framer-motion";
import { cx } from "@/lib/cx";
import { Icon } from "@/components/common/Icon";
import { CountUp } from "@/components/common/CountUp";
import { inr, inrCompact, type Kpi } from "@/constants/dashboard";

function formatValue(kpi: Kpi) {
  if (kpi.format === "plain") return (n: number) => Math.round(n).toLocaleString("en-IN");
  if (kpi.format === "inr") return (n: number) => inrCompact(n);
  return (n: number) => inr(n);
}

export function StatCard({ kpi, index = 0 }: { kpi: Kpi; index?: number }) {
  const Glyph = Icon[kpi.icon];
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      className="group rounded-2xl border border-black/[0.07] bg-white p-5 shadow-card transition-colors hover:border-gold/30"
    >
      <div className="flex items-center justify-between">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-gold/12 text-gold-ink transition-transform group-hover:scale-105">
          <Glyph className="h-5 w-5" />
        </span>
        {kpi.delta && (
          <span
            className={cx(
              "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium",
              kpi.trend === "down"
                ? "bg-rose/10 text-rose"
                : kpi.trend === "up"
                ? "bg-emerald-500/12 text-emerald-700"
                : "bg-black/[0.04] text-foreground/55"
            )}
          >
            {kpi.trend === "up" && "▲"}
            {kpi.trend === "down" && "▼"}
            {kpi.delta}
          </span>
        )}
      </div>
      <div className="mt-4 font-display text-3xl tracking-tight text-foreground">
        <CountUp value={kpi.value} format={formatValue(kpi)} />
      </div>
      <div className="mt-1 text-sm text-foreground/55">{kpi.label}</div>
      {kpi.hint && <div className="mt-0.5 text-[11px] text-foreground/40">{kpi.hint}</div>}
    </motion.div>
  );
}
