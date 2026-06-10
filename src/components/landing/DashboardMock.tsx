"use client";

import { useEffect, useRef, useState } from "react";
import { cx } from "@/lib/cx";
import { Icon } from "@/components/common/Icon";
import {
  DASHBOARD_RANGES,
  DASHBOARD_ROWS,
  DASHBOARD_SEED,
} from "@/constants/landing";

const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

const LAST_RANGE = DASHBOARD_RANGES.length - 1;

/** Fixed number of bar slots so the chart morphs (instead of popping) between ranges. */
const SLOTS = 12;

/** Linearly resample an array of values to a fixed length. */
function resample(values: number[], n: number): number[] {
  if (values.length === n) return values;
  if (values.length === 1) return Array(n).fill(values[0]);
  const out: number[] = [];
  for (let i = 0; i < n; i++) {
    const t = (i / (n - 1)) * (values.length - 1);
    const lo = Math.floor(t);
    const hi = Math.ceil(t);
    out.push(values[lo] + (values[hi] - values[lo]) * (t - lo));
  }
  return out;
}

/** Decorative owner-dashboard preview that gently updates "live". */
export function DashboardMock() {
  const [rangeIdx, setRangeIdx] = useState(LAST_RANGE);
  const [bars, setBars] = useState(() => resample(DASHBOARD_RANGES[LAST_RANGE].bars, SLOTS));
  const [today, setToday] = useState(DASHBOARD_SEED.today);
  const [gst, setGst] = useState(DASHBOARD_SEED.gst);
  const [tick, setTick] = useState(false);
  const idxRef = useRef(LAST_RANGE);

  const setRange = (i: number) => {
    idxRef.current = i;
    setRangeIdx(i);
    setBars(resample(DASHBOARD_RANGES[i].bars, SLOTS));
  };

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    // Cycle through the chart ranges (1M → 6M → 12M).
    const rangeTimer = setInterval(() => {
      const next = (idxRef.current + 1) % DASHBOARD_RANGES.length;
      setRange(next);
    }, 4200);

    // Bars breathe slowly with small smooth deltas around the active range.
    const barTimer = setInterval(() => {
      const base = resample(DASHBOARD_RANGES[idxRef.current].bars, SLOTS);
      setBars(
        base.map((h, i) =>
          Math.max(28, Math.min(98, h + Math.sin(Date.now() / 900 + i) * 6))
        )
      );
    }, 1400);

    // Revenue & GST tick gently upward.
    const moneyTimer = setInterval(() => {
      const delta = Math.floor(40 + Math.random() * 260);
      setToday((v) => v + delta);
      setGst((v) => v + Math.floor(delta * 0.16));
      setTick(true);
      setTimeout(() => setTick(false), 600);
    }, 2600);

    return () => {
      clearInterval(rangeTimer);
      clearInterval(barTimer);
      clearInterval(moneyTimer);
    };
  }, []);

  const range = DASHBOARD_RANGES[rangeIdx];
  const maxBar = Math.max(...bars, 1);

  const kpis = [
    { l: "Today", v: inr(today), d: "+12%", live: true },
    { l: "This month", v: "₹14.2L", d: "+8%", live: false },
    { l: "GST collected", v: inr(gst), d: "this yr", live: true },
    { l: "Net profit", v: "₹6.8L", d: "+5%", live: false },
  ];

  return (
    <div className="relative">
      {/* Glow behind */}
      <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[2rem] bg-[radial-gradient(55%_55%_at_70%_20%,rgba(225,160,43,0.16),transparent_70%)] blur-2xl" />

      <div className="overflow-hidden rounded-2xl border border-black/[0.08] bg-white shadow-[0_20px_50px_-32px_rgba(33,28,23,0.25)]">
        {/* Window chrome */}
        <div className="flex items-center gap-2 border-b border-black/[0.06] bg-panel/60 px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-rose/70" />
          <span className="h-3 w-3 rounded-full bg-gold" />
          <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
          <div className="ml-3 flex items-center gap-2 rounded-md bg-black/[0.04] px-2.5 py-1 text-[11px] text-foreground/55">
            <Icon.Lock className="h-3 w-3" />
            app.nextally.in / owner
          </div>
          <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-emerald-500/12 px-2 py-0.5 text-[10px] font-medium text-emerald-700">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </span>
            Live
          </span>
        </div>

        <div className="space-y-3.5 p-4 sm:p-5">
          {/* KPI cards */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {kpis.map((c) => (
              <div key={c.l} className="rounded-xl border border-black/[0.06] bg-panel/50 p-3">
                <div className="text-[11px] text-foreground/55">{c.l}</div>
                <div
                  className={
                    "mt-1 font-display text-xl text-foreground transition-colors duration-500 " +
                    (c.live && tick ? "text-gold-ink" : "")
                  }
                >
                  {c.v}
                </div>
                <div className="mt-0.5 text-[10px] font-medium text-emerald-600">▲ {c.d}</div>
              </div>
            ))}
          </div>

          {/* Chart */}
          <div className="rounded-xl border border-black/[0.06] bg-panel/40 p-4">
            <div className="mb-2 flex items-center justify-between gap-2">
              <div key={range.id} className="animate-fadein text-xs font-medium text-foreground/70">
                Revenue · {range.title}
              </div>
              <div className="flex items-center gap-0.5 rounded-lg border border-black/[0.06] bg-white/70 p-0.5">
                {DASHBOARD_RANGES.map((r, i) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setRange(i)}
                    className={cx(
                      "rounded-md px-2 py-0.5 text-[10px] font-medium transition-colors",
                      i === rangeIdx
                        ? "bg-gold text-ink"
                        : "text-foreground/55 hover:text-foreground"
                    )}
                  >
                    {r.id}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-2 flex items-end justify-between">
              <div key={range.id} className="animate-fadein flex items-baseline gap-2">
                <span className="font-display text-2xl text-foreground">{range.total}</span>
                <span className="text-[11px] font-medium text-emerald-600">▲ {range.delta}</span>
              </div>
              <div className="flex items-center gap-3 text-[10px] text-foreground/50">
                <span className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-sm bg-gold" /> Revenue
                </span>
                <span className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-sm bg-foreground/20" /> GST
                </span>
              </div>
            </div>

            <div className="flex h-24 items-end gap-1.5">
              {bars.map((h, i) => {
                const norm = (h / maxBar) * 100;
                return (
                  <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                    <div
                      className="w-full rounded-t-sm bg-gradient-to-t from-amber-300 to-gold transition-[height] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                      style={{ height: `${norm}%` }}
                    />
                    <div
                      className="w-full rounded-t-sm bg-foreground/15 transition-[height] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                      style={{ height: `${norm * 0.22}%` }}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recent table — auto-scrolling live feed */}
          <div className="overflow-hidden rounded-xl border border-black/[0.06]">
            <div className="grid grid-cols-[1.4fr_0.8fr_0.8fr_0.7fr] gap-2 border-b border-black/[0.06] bg-panel/30 px-3 py-2 text-[10px] uppercase tracking-wider text-foreground/45">
              <span>Movie</span>
              <span>Show</span>
              <span>Revenue</span>
              <span className="text-right">GST</span>
            </div>
            <div className="group relative h-[116px] overflow-hidden">
              {/* Soft fades at top & bottom */}
              <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-6 bg-gradient-to-b from-white to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-6 bg-gradient-to-t from-white to-transparent" />
              <div className="animate-vscroll group-hover:[animation-play-state:paused]">
                {[...DASHBOARD_ROWS, ...DASHBOARD_ROWS].map((r, i) => (
                  <div
                    key={i}
                    className="grid grid-cols-[1.4fr_0.8fr_0.8fr_0.7fr] items-center gap-2 px-3 py-2.5 text-xs text-foreground/75 odd:bg-panel/40"
                  >
                    <span className="font-medium text-foreground">{r[0]}</span>
                    <span className="text-foreground/55">{r[1]}</span>
                    <span>{r[2]}</span>
                    <span className="text-right font-medium text-gold-ink">{r[3]}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating GST chip */}
      <div className="absolute -bottom-5 -left-4 hidden rounded-xl border border-black/[0.07] bg-white px-3.5 py-2.5 shadow-card sm:flex sm:items-center sm:gap-2.5">
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-500/12 text-emerald-600">
          <Icon.Check className="h-4 w-4" />
        </span>
        <div>
          <div className="text-[11px] font-medium text-foreground">Day closed</div>
          <div className="text-[10px] text-foreground/55">GST auto-filed · read only</div>
        </div>
      </div>
    </div>
  );
}
