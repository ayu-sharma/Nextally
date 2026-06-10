"use client";

import { motion } from "framer-motion";
import { cx } from "@/lib/cx";
import { Icon } from "@/components/common/Icon";
import { DashboardShell, type NavItem } from "@/components/dashboard/DashboardShell";
import { StatCard } from "@/components/dashboard/StatCard";
import { BarChart } from "@/components/dashboard/BarChart";
import { Panel, PanelHeader } from "@/components/dashboard/Panel";
import { DeviceApprovals } from "./DeviceApprovals";
import {
  inrCompact,
  MANAGERS,
  OWNER_KPIS,
  OWNER_SECONDARY,
  REVENUE_SERIES,
  THEATRES,
  TOP_MOVIES,
} from "@/constants/dashboard";

const NAV: NavItem[] = [
  { label: "Overview", icon: "Grid", href: "/dashboard/owner", active: true },
  { label: "Theatres", icon: "Building", href: "#theatres" },
  { label: "Revenue & GST", icon: "Chart", href: "#charts" },
  { label: "Managers", icon: "Users", href: "#managers" },
  { label: "Device approvals", icon: "Device", href: "#devices", badge: 3 },
  { label: "Reports", icon: "Receipt", href: "#" },
  { label: "Settings", icon: "Settings", href: "#" },
];

function TheatresTable() {
  return (
    <Panel>
      <PanelHeader title="Revenue by theatre" subtitle="Financial year to date" />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[620px] text-sm">
          <thead>
            <tr className="border-b border-black/[0.06] text-left text-[10px] uppercase tracking-wider text-foreground/45">
              <th className="px-5 py-2.5 font-medium">Theatre</th>
              <th className="px-5 py-2.5 font-medium">Screens</th>
              <th className="px-5 py-2.5 text-right font-medium">Revenue</th>
              <th className="px-5 py-2.5 text-right font-medium">GST</th>
              <th className="px-5 py-2.5 text-right font-medium">Trend</th>
            </tr>
          </thead>
          <tbody>
            {THEATRES.map((t, i) => (
              <motion.tr
                key={t.name}
                initial={{ opacity: 0, y: 6 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
                className="border-b border-black/[0.04] last:border-0"
              >
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <span className="grid h-9 w-9 place-items-center rounded-lg bg-panel/60 text-gold-ink">
                      <Icon.Building className="h-[18px] w-[18px]" />
                    </span>
                    <div>
                      <div className="font-medium text-foreground">{t.name}</div>
                      <div className="text-xs text-foreground/50">{t.location}</div>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3.5 text-foreground/65">{t.screens}</td>
                <td className="px-5 py-3.5 text-right font-medium tabular-nums text-foreground">{inrCompact(t.revenue)}</td>
                <td className="px-5 py-3.5 text-right tabular-nums text-gold-ink">{inrCompact(t.gst)}</td>
                <td className="px-5 py-3.5 text-right">
                  <span
                    className={cx(
                      "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium",
                      t.trend === "up" ? "bg-emerald-500/12 text-emerald-700" : "bg-rose/10 text-rose"
                    )}
                  >
                    {t.trend === "up" ? <Icon.TrendUp className="h-3.5 w-3.5" /> : <Icon.TrendDown className="h-3.5 w-3.5" />}
                    {t.delta}
                  </span>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}

function TopMovies() {
  const max = Math.max(...TOP_MOVIES.map((m) => m.revenue));
  return (
    <Panel>
      <PanelHeader title="Top movies" subtitle="By revenue this year" />
      <div className="space-y-4 p-5">
        {TOP_MOVIES.map((m, i) => (
          <div key={m.movie}>
            <div className="mb-1.5 flex items-center justify-between text-sm">
              <span className="font-medium text-foreground">{m.movie}</span>
              <span className="tabular-nums text-foreground/65">{inrCompact(m.revenue)}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-black/[0.06]">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${(m.revenue / max) * 100}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-amber-300 to-gold"
              />
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function ManagersList() {
  return (
    <Panel>
      <PanelHeader
        title="Managers"
        subtitle={`${MANAGERS.filter((m) => m.status === "online").length} online now`}
        action={
          <button className="inline-flex items-center gap-1.5 rounded-lg border border-black/[0.08] px-3 py-1.5 text-xs font-medium text-foreground/70 hover:bg-black/[0.04]">
            <Icon.Plus className="h-4 w-4" /> Invite
          </button>
        }
      />
      <div className="divide-y divide-black/[0.05]">
        {MANAGERS.map((m, i) => (
          <motion.div
            key={m.name}
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
            className="flex items-center gap-3 px-5 py-3.5"
          >
            <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-gold to-amber-600 text-xs font-semibold text-ink">
              {m.initials}
              <span
                className={cx(
                  "absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white",
                  m.status === "online" ? "bg-emerald-500" : "bg-foreground/25"
                )}
              />
            </span>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-medium text-foreground">{m.name}</div>
              <div className="truncate text-xs text-foreground/55">{m.theatre}</div>
            </div>
            <span className="shrink-0 text-xs text-foreground/45">{m.lastActive}</span>
          </motion.div>
        ))}
      </div>
    </Panel>
  );
}

export function OwnerDashboard() {
  return (
    <DashboardShell
      role="Owner"
      nav={NAV}
      user={{ name: "Vikram Singh", role: "Owner", initials: "VS", theatre: "All theatres" }}
      switchTo={{ label: "Switch to Manager view", href: "/dashboard/manager" }}
      title="Owner overview"
      subtitle="4 theatres · FY 2025–26"
      actions={
        <button className="inline-flex h-11 items-center gap-2 rounded-xl bg-foreground px-5 text-sm font-semibold text-background transition-opacity hover:opacity-90">
          <Icon.Receipt className="h-4 w-4" /> Export report
        </button>
      }
    >
      {/* Primary finance KPIs */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {OWNER_KPIS.map((k, i) => (
          <StatCard key={k.label} kpi={k} index={i} />
        ))}
      </div>

      {/* Charts + top movies */}
      <div id="charts" className="mt-6 grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <Panel>
            <PanelHeader
              title="Revenue & GST by month"
              subtitle="Last 12 months"
              action={
                <div className="hidden items-center gap-1 rounded-lg bg-panel/50 p-0.5 text-xs sm:flex">
                  {["12M", "6M", "1M"].map((r, i) => (
                    <button
                      key={r}
                      className={cx(
                        "rounded-md px-2.5 py-1 font-medium",
                        i === 0 ? "bg-white text-foreground shadow-card" : "text-foreground/55"
                      )}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              }
            />
            <BarChart data={REVENUE_SERIES} />
          </Panel>
        </div>
        <TopMovies />
      </div>

      {/* Secondary KPIs */}
      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {OWNER_SECONDARY.map((k, i) => (
          <StatCard key={k.label} kpi={k} index={i} />
        ))}
      </div>

      {/* Theatres + managers/devices */}
      <div id="theatres" className="mt-6 grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <TheatresTable />
        </div>
        <div id="managers">
          <ManagersList />
        </div>
      </div>

      <div id="devices" className="mt-6 grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <DeviceApprovals />
        </div>
        <Panel className="flex flex-col justify-between p-5">
          <div>
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gold/12 text-gold-ink">
              <Icon.Shield className="h-5 w-5" />
            </span>
            <h3 className="mt-3 font-medium text-foreground">Access & security</h3>
            <p className="mt-1 text-sm text-foreground/55">
              Every manager device needs your approval before it can record sales. Revoke access anytime.
            </p>
          </div>
          <div className="mt-4 space-y-2">
            {[
              { l: "Two-step sign-in", on: true },
              { l: "Auto-lock closed days", on: true },
              { l: "New device alerts", on: true },
            ].map((s) => (
              <div key={s.l} className="flex items-center justify-between rounded-xl border border-black/[0.06] bg-panel/30 px-3 py-2.5 text-sm">
                <span className="text-foreground/75">{s.l}</span>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> On
                </span>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </DashboardShell>
  );
}
