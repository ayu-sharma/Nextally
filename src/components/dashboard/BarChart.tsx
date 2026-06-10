"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { cx } from "@/lib/cx";
import { inrCompact, type MonthPoint } from "@/constants/dashboard";

export function BarChart({ data }: { data: MonthPoint[] }) {
  const [active, setActive] = useState<number | null>(null);
  const max = Math.max(...data.map((d) => d.revenue), 1);

  return (
    <div className="px-5 py-5">
      <div className="mb-4 flex items-center gap-4 text-[11px] text-foreground/55">
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-gold" /> Revenue
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-foreground/20" /> GST
        </span>
      </div>

      <div className="flex h-52 items-end gap-2">
        {data.map((d, i) => {
          const h = (d.revenue / max) * 100;
          const gstH = (d.gst / max) * 100;
          const isActive = active === i;
          return (
            <div
              key={d.month}
              className="group relative flex flex-1 flex-col items-center justify-end gap-2"
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
            >
              {/* Tooltip */}
              <div
                className={cx(
                  "pointer-events-none absolute -top-1 z-10 -translate-y-full rounded-lg border border-black/[0.08] bg-white px-2.5 py-1.5 text-center shadow-card transition-all",
                  isActive ? "opacity-100" : "opacity-0"
                )}
              >
                <div className="text-[11px] font-semibold text-foreground">{inrCompact(d.revenue)}</div>
                <div className="text-[10px] text-gold-ink">GST {inrCompact(d.gst)}</div>
              </div>

              <div className="flex w-full items-end justify-center gap-0.5">
                <motion.div
                  initial={{ height: 0 }}
                  whileInView={{ height: `${h}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: i * 0.04, ease: [0.16, 1, 0.3, 1] }}
                  style={{ minHeight: 4 }}
                  className={cx(
                    "w-2/3 rounded-t-md bg-gradient-to-t from-amber-300 to-gold transition-opacity",
                    active !== null && !isActive ? "opacity-50" : "opacity-100"
                  )}
                />
                <motion.div
                  initial={{ height: 0 }}
                  whileInView={{ height: `${gstH}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: i * 0.04 + 0.08, ease: [0.16, 1, 0.3, 1] }}
                  style={{ minHeight: 3 }}
                  className={cx(
                    "w-1/3 rounded-t-md bg-foreground/20 transition-opacity",
                    active !== null && !isActive ? "opacity-50" : "opacity-100"
                  )}
                />
              </div>
              <span className="text-[10px] text-foreground/45">{d.month}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
