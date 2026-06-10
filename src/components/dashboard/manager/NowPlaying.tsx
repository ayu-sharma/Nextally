"use client";

import { motion } from "framer-motion";
import { cx } from "@/lib/cx";
import { Icon } from "@/components/common/Icon";
import { Panel, PanelHeader } from "@/components/dashboard/Panel";
import { NOW_PLAYING } from "@/constants/dashboard";

const STATUS: Record<string, { label: string; cls: string }> = {
  live: { label: "Live", cls: "bg-emerald-500/12 text-emerald-700" },
  upcoming: { label: "Upcoming", cls: "bg-gold/12 text-gold-ink" },
  done: { label: "Ended", cls: "bg-black/[0.05] text-foreground/50" },
};

export function NowPlaying() {
  return (
    <Panel>
      <PanelHeader title="Now playing" subtitle="Across all screens" />
      <div className="divide-y divide-black/[0.05]">
        {NOW_PLAYING.map((s, i) => {
          const st = STATUS[s.status];
          return (
            <motion.div
              key={`${s.movie}-${s.screen}-${s.time}`}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35, delay: i * 0.05 }}
              className="flex items-center gap-3 px-5 py-3.5"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-panel/60 text-gold-ink">
                <Icon.Film className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="truncate text-sm font-medium text-foreground">{s.movie}</span>
                  <span className={cx("rounded-full px-1.5 py-0.5 text-[10px] font-medium", st.cls)}>{st.label}</span>
                </div>
                <div className="mt-0.5 text-xs text-foreground/55">
                  {s.screen} · {s.time}
                </div>
              </div>
              {s.status !== "upcoming" && (
                <div className="w-24 shrink-0">
                  <div className="mb-1 flex justify-between text-[10px] text-foreground/45">
                    <span>Occupancy</span>
                    <span className="tabular-nums">{s.occupancy}%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-black/[0.06]">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${s.occupancy}%` }}
                      transition={{ duration: 0.8, delay: 0.2 + i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full rounded-full bg-gradient-to-r from-amber-300 to-gold"
                    />
                  </div>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </Panel>
  );
}
