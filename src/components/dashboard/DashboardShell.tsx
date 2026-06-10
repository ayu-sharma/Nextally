"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cx } from "@/lib/cx";
import { Icon, type IconName } from "@/components/common/Icon";
import { Wordmark } from "@/components/common/Wordmark";

export type NavItem = { label: string; icon: IconName; href: string; active?: boolean; badge?: number };

export type ShellUser = { name: string; role: string; initials: string; theatre?: string };

export function DashboardShell({
  role,
  nav,
  user,
  switchTo,
  title,
  subtitle,
  actions,
  children,
}: {
  role: "Manager" | "Owner";
  nav: NavItem[];
  user: ShellUser;
  switchTo: { label: string; href: string };
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center justify-between px-5">
        <Wordmark href="/" />
        <button
          aria-label="Close menu"
          onClick={() => setOpen(false)}
          className="grid h-9 w-9 place-items-center rounded-lg text-foreground/60 hover:bg-black/[0.04] lg:hidden"
        >
          <Icon.Close className="h-5 w-5" />
        </button>
      </div>

      <div className="px-3 pt-2">
        <div className="rounded-xl border border-gold/25 bg-gold/[0.06] px-3 py-2.5">
          <div className="text-[10px] uppercase tracking-wider text-gold-ink/80">Workspace</div>
          <div className="mt-0.5 text-sm font-medium text-foreground">{role} console</div>
        </div>
      </div>

      <nav className="mt-3 flex-1 space-y-1 px-3">
        {nav.map((item) => {
          const Glyph = Icon[item.icon];
          return (
            <a
              key={item.label}
              href={item.href}
              className={cx(
                "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors",
                item.active
                  ? "bg-foreground text-background"
                  : "text-foreground/65 hover:bg-black/[0.04] hover:text-foreground"
              )}
            >
              <Glyph className="h-[18px] w-[18px]" />
              <span className="flex-1">{item.label}</span>
              {item.badge ? (
                <span
                  className={cx(
                    "rounded-full px-1.5 py-0.5 text-[10px] font-semibold",
                    item.active ? "bg-background/20 text-background" : "bg-gold text-ink"
                  )}
                >
                  {item.badge}
                </span>
              ) : null}
            </a>
          );
        })}
      </nav>

      <div className="space-y-2 px-3 pb-4">
        <a
          href={switchTo.href}
          className="flex items-center gap-2 rounded-xl border border-black/[0.08] px-3 py-2.5 text-sm text-foreground/70 transition-colors hover:bg-black/[0.04]"
        >
          <Icon.Grid className="h-[18px] w-[18px]" />
          {switchTo.label}
        </a>
        <div className="flex items-center gap-3 rounded-xl border border-black/[0.07] bg-panel/40 px-3 py-2.5">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-gold to-amber-600 text-xs font-semibold text-ink">
            {user.initials}
          </span>
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-medium text-foreground">{user.name}</div>
            <div className="truncate text-[11px] text-foreground/50">{user.theatre ?? user.role}</div>
          </div>
          <button aria-label="Sign out" className="grid h-8 w-8 place-items-center rounded-lg text-foreground/45 hover:bg-black/[0.05] hover:text-foreground">
            <Icon.Logout className="h-[18px] w-[18px]" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-svh bg-background">
      {/* Sidebar — desktop */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-black/[0.07] bg-paper/80 backdrop-blur-xl lg:block">
        {sidebar}
      </aside>

      {/* Sidebar — mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-foreground/30 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              className="fixed inset-y-0 left-0 z-50 w-72 border-r border-black/[0.07] bg-paper lg:hidden"
            >
              {sidebar}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main */}
      <div className="lg:pl-64">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-black/[0.07] bg-background/80 px-4 backdrop-blur-xl sm:px-6">
          <button
            aria-label="Open menu"
            onClick={() => setOpen(true)}
            className="grid h-10 w-10 place-items-center rounded-lg border border-black/[0.08] text-foreground lg:hidden"
          >
            <Icon.Grid className="h-5 w-5" />
          </button>

          <div className="hidden items-center gap-2 rounded-xl border border-black/[0.07] bg-white px-3 py-2 text-sm text-foreground/45 sm:flex sm:w-72">
            <Icon.Search className="h-4 w-4" />
            <span>Search movies, shows, screens…</span>
          </div>

          <div className="ml-auto flex items-center gap-2">
            <button aria-label="Notifications" className="relative grid h-10 w-10 place-items-center rounded-lg border border-black/[0.07] bg-white text-foreground/65 hover:text-foreground">
              <Icon.Bell className="h-[18px] w-[18px]" />
              <span className="absolute right-2.5 top-2.5 h-1.5 w-1.5 rounded-full bg-rose" />
            </button>
            <span className="hidden items-center gap-2 rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-2 text-xs font-medium text-emerald-700 sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-shimmer" />
              Live
            </span>
          </div>
        </header>

        {/* Page heading + content */}
        <main className="px-4 py-6 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-3xl tracking-tight text-foreground sm:text-4xl"
              >
                {title}
              </motion.h1>
              {subtitle && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                  className="mt-1 text-foreground/55"
                >
                  {subtitle}
                </motion.p>
              )}
            </div>
            {actions}
          </div>

          {children}
        </main>
      </div>
    </div>
  );
}
