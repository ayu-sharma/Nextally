"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Icon } from "@/components/common/Icon";
import { Panel, PanelHeader } from "@/components/dashboard/Panel";
import { inr, type Sale } from "@/constants/dashboard";

export function RecentSales({ sales }: { sales: Sale[] }) {
  return (
    <Panel>
      <PanelHeader
        title="Recent sales"
        subtitle={`${sales.length} entries today`}
        action={
          <button className="inline-flex items-center gap-1.5 rounded-lg border border-black/[0.08] px-3 py-1.5 text-xs font-medium text-foreground/70 hover:bg-black/[0.04]">
            <Icon.Receipt className="h-4 w-4" /> Export
          </button>
        }
      />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] text-sm">
          <thead>
            <tr className="border-b border-black/[0.06] text-left text-[10px] uppercase tracking-wider text-foreground/45">
              <th className="px-5 py-2.5 font-medium">Movie</th>
              <th className="px-5 py-2.5 font-medium">Screen</th>
              <th className="px-5 py-2.5 font-medium">Show</th>
              <th className="px-5 py-2.5 text-right font-medium">Tickets</th>
              <th className="px-5 py-2.5 text-right font-medium">Revenue</th>
              <th className="px-5 py-2.5 text-right font-medium">GST</th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence initial={false}>
              {sales.map((s, i) => (
                <motion.tr
                  key={`${s.movie}-${s.screen}-${s.time}-${i}`}
                  initial={{ opacity: 0, backgroundColor: "rgba(225,160,43,0.12)" }}
                  animate={{ opacity: 1, backgroundColor: "rgba(225,160,43,0)" }}
                  transition={{ duration: 0.6 }}
                  className="border-b border-black/[0.04] last:border-0"
                >
                  <td className="px-5 py-3 font-medium text-foreground">{s.movie}</td>
                  <td className="px-5 py-3 text-foreground/65">{s.screen}</td>
                  <td className="px-5 py-3 text-foreground/65">{s.time}</td>
                  <td className="px-5 py-3 text-right tabular-nums text-foreground/80">{s.tickets}</td>
                  <td className="px-5 py-3 text-right font-medium tabular-nums text-foreground">{inr(s.revenue)}</td>
                  <td className="px-5 py-3 text-right tabular-nums text-gold-ink">{inr(s.gst)}</td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
    </Panel>
  );
}
