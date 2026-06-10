import { cx } from "@/lib/cx";
import { Icon } from "@/components/common/Icon";
import { Eyebrow } from "@/components/common/Eyebrow";
import { PRICING_TIERS } from "@/constants/landing";

export function Pricing() {
  return (
    <section id="pricing" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <Eyebrow>Pricing</Eyebrow>
        <h2 className="mt-5 text-balance font-display text-4xl tracking-tight text-foreground sm:text-5xl">
          Priced for theatres, not ERPs
        </h2>
        <p className="mt-4 text-foreground/60">
          Start free. Upgrade when you grow. Cancel anytime.
        </p>
      </div>

      <div className="mt-14 grid gap-5 lg:grid-cols-3">
        {PRICING_TIERS.map((t) => (
          <div
            key={t.name}
            className={cx(
              "lift relative flex flex-col rounded-2xl border p-7 shadow-card",
              t.featured
                ? "border-gold/35 bg-gold/[0.04]"
                : "border-black/[0.07] bg-white"
            )}
          >
            {t.featured && (
              <span className="absolute -top-3 left-7 inline-flex items-center gap-1 rounded-full bg-gold px-3 py-1 text-[11px] font-semibold text-ink shadow-card">
                <Icon.Sparkle className="h-3.5 w-3.5" /> Most popular
              </span>
            )}
            <div className="font-medium text-foreground">{t.name}</div>
            <div className="mt-3 flex items-end gap-1">
              <span className="font-display text-4xl text-foreground">{t.price}</span>
              {t.cadence && <span className="pb-1 text-sm text-foreground/50">{t.cadence}</span>}
            </div>
            <p className="mt-2 text-sm text-foreground/60">{t.tagline}</p>

            <ul className="mt-6 space-y-3">
              {t.features.map((f) => (
                <li key={f} className="flex items-center gap-2.5 text-sm text-foreground/75">
                  <Icon.Check className={cx("h-4 w-4", t.featured ? "text-gold-ink" : "text-foreground/45")} />
                  {f}
                </li>
              ))}
            </ul>

            <a
              href="#cta"
              className={cx(
                "mt-7 inline-flex h-11 items-center justify-center rounded-xl text-sm font-semibold transition-all",
                t.featured
                  ? "glow-gold bg-gold text-ink hover:bg-gold-soft"
                  : "border border-black/[0.1] bg-white text-foreground hover:bg-panel"
              )}
            >
              {t.cta}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
