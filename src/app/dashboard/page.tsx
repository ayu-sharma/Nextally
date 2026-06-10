"use client";

import { motion } from "framer-motion";
import { Icon } from "@/components/common/Icon";
import { Wordmark } from "@/components/common/Wordmark";

const ROLES = [
  {
    href: "/dashboard/manager",
    icon: "Ticket" as const,
    title: "Manager",
    desc: "Run the floor — add shows, record ticket sales, and watch revenue & GST add up live.",
    points: ["Enter ticket sales", "Now playing & occupancy", "Close the day"],
  },
  {
    href: "/dashboard/owner",
    icon: "Wallet" as const,
    title: "Owner",
    desc: "See the money — revenue, GST and profit across every theatre, plus device approvals.",
    points: ["Revenue & GST charts", "Theatre & manager performance", "Approve new devices"],
  },
];

export default function DashboardChooser() {
  return (
    <div className="relative min-h-svh overflow-hidden bg-background">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-gold/15 blur-3xl" />

      <div className="relative mx-auto flex min-h-svh max-w-4xl flex-col items-center justify-center px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center text-center"
        >
          <Wordmark href="/" />
          <h1 className="mt-8 font-display text-4xl tracking-tight text-foreground sm:text-5xl">
            Choose your console
          </h1>
          <p className="mt-3 max-w-md text-foreground/55">
            Two views, one source of truth. Pick the workspace that fits your role.
          </p>
        </motion.div>

        <div className="mt-12 grid w-full gap-5 sm:grid-cols-2">
          {ROLES.map((r, i) => {
            const Glyph = Icon[r.icon];
            return (
              <motion.a
                key={r.title}
                href={r.href}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -4 }}
                className="group relative flex flex-col rounded-2xl border border-black/[0.08] bg-white p-6 shadow-card transition-colors hover:border-gold/40"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gold/12 text-gold-ink transition-transform group-hover:scale-105">
                  <Glyph className="h-6 w-6" />
                </span>
                <h2 className="mt-4 font-display text-2xl text-foreground">{r.title}</h2>
                <p className="mt-1.5 text-sm text-foreground/60">{r.desc}</p>
                <ul className="mt-4 space-y-1.5">
                  {r.points.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-sm text-foreground/70">
                      <Icon.Check className="h-4 w-4 text-gold-ink" /> {p}
                    </li>
                  ))}
                </ul>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-ink">
                  Open {r.title.toLowerCase()} console
                  <Icon.Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </motion.a>
            );
          })}
        </div>

        <a href="/" className="mt-10 text-sm text-foreground/50 transition-colors hover:text-foreground">
          ← Back to site
        </a>
      </div>
    </div>
  );
}
