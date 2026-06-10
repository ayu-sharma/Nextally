"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cx } from "@/lib/cx";
import { Icon } from "@/components/common/Icon";
import { Panel, PanelHeader } from "@/components/dashboard/Panel";
import {
  inr,
  MOVIES,
  SCREENS,
  SHOW_TIMES,
  TICKET_CATEGORIES,
  type Sale,
} from "@/constants/dashboard";

function Select({
  label,
  icon,
  value,
  onChange,
  options,
}: {
  label: string;
  icon: React.ReactNode;
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-foreground/55">{label}</span>
      <div className="flex items-center gap-2 rounded-xl border border-black/[0.1] bg-white px-3 transition-colors focus-within:border-gold/50">
        <span className="text-gold-ink">{icon}</span>
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full appearance-none bg-transparent py-2.5 text-sm text-foreground outline-none"
        >
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <Icon.Arrow className="h-4 w-4 rotate-90 text-foreground/35" />
      </div>
    </label>
  );
}

export function TicketEntry({ onSave }: { onSave: (sale: Sale) => void }) {
  const [movie, setMovie] = useState(MOVIES[0]);
  const [screen, setScreen] = useState(SCREENS[0]);
  const [time, setTime] = useState(SHOW_TIMES[0]);
  const [qty, setQty] = useState<number[]>(TICKET_CATEGORIES.map(() => 0));
  const [saved, setSaved] = useState(false);

  const totals = useMemo(() => {
    let revenue = 0;
    let gst = 0;
    let tickets = 0;
    TICKET_CATEGORIES.forEach((c, i) => {
      const gross = c.price * qty[i];
      revenue += gross;
      gst += gross - gross / (1 + c.gstRate);
      tickets += qty[i];
    });
    return { revenue, gst, tickets, net: revenue - gst };
  }, [qty]);

  const setQtyAt = (i: number, v: number) =>
    setQty((prev) => prev.map((q, idx) => (idx === i ? Math.max(0, v) : q)));

  const handleSave = () => {
    if (totals.tickets === 0) return;
    onSave({
      movie,
      screen,
      time,
      tickets: totals.tickets,
      revenue: totals.revenue,
      gst: Math.round(totals.gst),
    });
    setQty(TICKET_CATEGORIES.map(() => 0));
    setSaved(true);
    setTimeout(() => setSaved(false), 2200);
  };

  return (
    <Panel>
      <PanelHeader
        title="Enter ticket sales"
        subtitle="Pick a show, type tickets sold — revenue & GST compute live"
        action={
          <span className="hidden items-center gap-1.5 rounded-full bg-gold/12 px-2.5 py-1 text-[11px] font-medium text-gold-ink sm:inline-flex">
            <Icon.Sparkle className="h-3.5 w-3.5" /> Auto-GST
          </span>
        }
      />

      <div className="space-y-5 p-5">
        <div className="grid gap-3 sm:grid-cols-3">
          <Select label="Movie" icon={<Icon.Film className="h-4 w-4" />} value={movie} onChange={setMovie} options={MOVIES} />
          <Select label="Screen" icon={<Icon.Screen className="h-4 w-4" />} value={screen} onChange={setScreen} options={SCREENS} />
          <Select label="Show time" icon={<Icon.Clock className="h-4 w-4" />} value={time} onChange={setTime} options={SHOW_TIMES} />
        </div>

        {/* Category rows */}
        <div className="overflow-hidden rounded-xl border border-black/[0.08]">
          <div className="grid grid-cols-[1.2fr_0.8fr_0.6fr_1fr_1fr] gap-2 border-b border-black/[0.06] bg-panel/40 px-4 py-2.5 text-[10px] uppercase tracking-wider text-foreground/45">
            <span>Category</span>
            <span>Price</span>
            <span>GST</span>
            <span className="text-center">Tickets</span>
            <span className="text-right">Revenue</span>
          </div>
          {TICKET_CATEGORIES.map((c, i) => {
            const gross = c.price * qty[i];
            return (
              <div
                key={c.name}
                className="grid grid-cols-[1.2fr_0.8fr_0.6fr_1fr_1fr] items-center gap-2 px-4 py-3 text-sm odd:bg-panel/20"
              >
                <span className="font-medium text-foreground">{c.name}</span>
                <span className="text-foreground/70">{inr(c.price)}</span>
                <span className="text-foreground/55">{Math.round(c.gstRate * 100)}%</span>
                <div className="flex items-center justify-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setQtyAt(i, qty[i] - 1)}
                    className="grid h-7 w-7 place-items-center rounded-lg border border-black/[0.1] text-foreground/60 transition-colors hover:bg-black/[0.04]"
                  >
                    −
                  </button>
                  <input
                    type="number"
                    min={0}
                    value={qty[i]}
                    onChange={(e) => setQtyAt(i, parseInt(e.target.value) || 0)}
                    className="w-12 rounded-lg border border-black/[0.1] bg-white py-1 text-center text-sm tabular-nums outline-none focus:border-gold/50"
                  />
                  <button
                    type="button"
                    onClick={() => setQtyAt(i, qty[i] + 1)}
                    className="grid h-7 w-7 place-items-center rounded-lg border border-black/[0.1] text-foreground/60 transition-colors hover:bg-black/[0.04]"
                  >
                    +
                  </button>
                </div>
                <span className="text-right font-medium tabular-nums text-foreground">{inr(gross)}</span>
              </div>
            );
          })}
        </div>

        {/* Totals */}
        <div className="grid gap-3 sm:grid-cols-4">
          {[
            { l: "Tickets", v: totals.tickets.toLocaleString("en-IN") },
            { l: "Revenue", v: inr(totals.revenue) },
            { l: "GST", v: inr(Math.round(totals.gst)), gold: true },
            { l: "Net (taxable)", v: inr(Math.round(totals.net)) },
          ].map((t) => (
            <motion.div
              key={t.l}
              layout
              className="rounded-xl border border-black/[0.07] bg-panel/40 px-4 py-3"
            >
              <div className="text-[11px] text-foreground/55">{t.l}</div>
              <div className={cx("mt-0.5 font-display text-xl tabular-nums", t.gold ? "text-gold-ink" : "text-foreground")}>
                {t.v}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex items-center justify-end gap-3">
          <AnimatePresence>
            {saved && (
              <motion.span
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-600"
              >
                <Icon.Check className="h-4 w-4" /> Sale recorded
              </motion.span>
            )}
          </AnimatePresence>
          <button
            type="button"
            onClick={handleSave}
            disabled={totals.tickets === 0}
            className={cx(
              "inline-flex h-11 items-center justify-center gap-2 rounded-xl px-6 text-sm font-semibold transition-all",
              totals.tickets === 0
                ? "cursor-not-allowed bg-black/[0.06] text-foreground/35"
                : "glow-gold bg-gold text-ink hover:bg-gold-soft"
            )}
          >
            <Icon.Plus className="h-4 w-4" /> Save sale
          </button>
        </div>
      </div>
    </Panel>
  );
}
