"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cx } from "@/lib/cx";
import { Icon } from "@/components/common/Icon";
import { DashboardShell, type NavItem } from "@/components/dashboard/DashboardShell";
import { StatCard } from "@/components/dashboard/StatCard";
import { TicketEntry } from "./TicketEntry";
import { NowPlaying } from "./NowPlaying";
import { RecentSales } from "./RecentSales";
import {
  inr,
  MANAGER_KPIS,
  RECENT_SALES,
  type Sale,
} from "@/constants/dashboard";

const NAV: NavItem[] = [
  { label: "Overview", icon: "Grid", href: "/dashboard/manager", active: true },
  { label: "Ticket sales", icon: "Ticket", href: "#entry" },
  { label: "Now playing", icon: "Film", href: "#now" },
  { label: "Shows", icon: "Clock", href: "#" },
  { label: "Reports", icon: "Chart", href: "#" },
  { label: "Settings", icon: "Settings", href: "#" },
];

export function ManagerDashboard() {
  const [sales, setSales] = useState<Sale[]>(RECENT_SALES);
  const [closed, setClosed] = useState(false);

  const dayTotals = useMemo(() => {
    const revenue = sales.reduce((a, s) => a + s.revenue, 0);
    const gst = sales.reduce((a, s) => a + s.gst, 0);
    const tickets = sales.reduce((a, s) => a + s.tickets, 0);
    return { revenue, gst, tickets };
  }, [sales]);

  return (
    <DashboardShell
      role="Manager"
      nav={NAV}
      user={{ name: "Rohit Sharma", role: "Manager", initials: "RS", theatre: "Nextally Kangra" }}
      switchTo={{ label: "Switch to Owner view", href: "/dashboard/owner" }}
      title="Good evening, Rohit"
      subtitle="Nextally Kangra · Wednesday, 10 June"
      actions={
        <button
          onClick={() => setClosed((c) => !c)}
          className={cx(
            "inline-flex h-11 items-center gap-2 rounded-xl px-5 text-sm font-semibold transition-all",
            closed
              ? "border border-black/[0.1] bg-white text-foreground/70 hover:bg-black/[0.04]"
              : "bg-foreground text-background hover:opacity-90"
          )}
        >
          <Icon.Lock className="h-4 w-4" />
          {closed ? "Reopen day" : "Close day"}
        </button>
      }
    >
      <AnimatePresence>
        {closed && (
          <motion.div
            initial={{ opacity: 0, y: -8, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -8, height: 0 }}
            className="mb-6 overflow-hidden"
          >
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.07] px-5 py-4">
              <span className="inline-flex items-center gap-2 font-medium text-emerald-700">
                <Icon.Check className="h-5 w-5" /> Day closed — records are read-only
              </span>
              <span className="text-sm text-foreground/65">
                {dayTotals.tickets.toLocaleString("en-IN")} tickets · {inr(dayTotals.revenue)} revenue ·{" "}
                <span className="text-gold-ink">{inr(dayTotals.gst)} GST</span>
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* KPIs */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-6">
        {MANAGER_KPIS.map((k, i) => (
          <StatCard key={k.label} kpi={k} index={i} />
        ))}
      </div>

      {/* Main grid */}
      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <div id="entry" className="xl:col-span-2">
          {closed ? (
            <div className="flex h-full min-h-[320px] flex-col items-center justify-center rounded-2xl border border-dashed border-black/[0.12] bg-white/50 p-8 text-center">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-panel/60 text-foreground/50">
                <Icon.Lock className="h-6 w-6" />
              </span>
              <p className="mt-3 font-medium text-foreground">Entries locked for today</p>
              <p className="mt-1 text-sm text-foreground/55">Reopen the day to record more sales.</p>
            </div>
          ) : (
            <TicketEntry onSave={(sale) => setSales((prev) => [sale, ...prev])} />
          )}
        </div>
        <div id="now">
          <NowPlaying />
        </div>
      </div>

      <div className="mt-6">
        <RecentSales sales={sales} />
      </div>
    </DashboardShell>
  );
}
