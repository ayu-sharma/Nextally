import { Icon } from "@/components/common/Icon";
import { BEFORE_POINTS, AFTER_POINTS } from "@/constants/landing";

export function ProblemSolution() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
      <div className="grid items-stretch gap-5 lg:grid-cols-2">
        {/* Before */}
        <div className="relative overflow-hidden rounded-2xl border border-black/[0.07] bg-white p-8 shadow-card">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-rose/25 bg-rose/10 px-3 py-1 text-xs font-medium text-rose">
            Today
          </div>
          <h3 className="font-display text-2xl text-foreground">Notebooks & late-night Excel</h3>
          <ul className="mt-5 space-y-3 text-foreground/60">
            {BEFORE_POINTS.map((t) => (
              <li key={t} className="flex gap-3">
                <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-rose/12 text-rose">
                  <span className="h-0.5 w-2.5 bg-current" />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* After */}
        <div className="relative overflow-hidden rounded-2xl border border-gold/25 bg-gold/[0.04] p-8 shadow-card">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/15 px-3 py-1 text-xs font-medium text-gold-ink">
            With Nextally
          </div>
          <h3 className="font-display text-2xl text-foreground">One entry, numbers do the rest</h3>
          <ul className="mt-5 space-y-3 text-foreground/75">
            {AFTER_POINTS.map((t) => (
              <li key={t} className="flex gap-3">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold/20 text-gold-ink">
                  <Icon.Check className="h-3.5 w-3.5" />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
