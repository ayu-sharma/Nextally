import { Icon } from "@/components/common/Icon";
import { Eyebrow } from "@/components/common/Eyebrow";
import { FeatureCard } from "@/components/common/FeatureCard";
import { MANAGER_FEATURES, OWNER_FEATURES, type Feature } from "@/constants/landing";

function FeatureGrid({ items }: { items: Feature[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((f) => {
        const Glyph = Icon[f.icon];
        return (
          <FeatureCard
            key={f.title}
            icon={<Glyph className="h-5 w-5" />}
            title={f.title}
            body={f.body}
          />
        );
      })}
    </div>
  );
}

export function Features() {
  return (
    <section id="features" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <Eyebrow>Two roles, zero overlap</Eyebrow>
        <h2 className="mt-5 text-balance font-display text-4xl tracking-tight text-foreground sm:text-5xl">
          Built around how theatres run
        </h2>
        <p className="mt-4 text-foreground/60">
          Managers operate. Owners oversee. Each gets a focused screen.
        </p>
      </div>

      {/* Manager */}
      <div className="mt-14">
        <div className="mb-6 flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-gold/15 text-gold-ink">
            <Icon.Ticket className="h-5 w-5" />
          </span>
          <div>
            <div className="font-display text-xl text-foreground">For the Manager</div>
            <div className="text-sm text-foreground/55">Runs the floor, logs the day</div>
          </div>
        </div>
        <FeatureGrid items={MANAGER_FEATURES} />
      </div>

      {/* Owner */}
      <div className="mt-12">
        <div className="mb-6 flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-gold/15 text-gold-ink">
            <Icon.Chart className="h-5 w-5" />
          </span>
          <div>
            <div className="font-display text-xl text-foreground">For the Owner</div>
            <div className="text-sm text-foreground/55">Sees the money, not the busywork</div>
          </div>
        </div>
        <FeatureGrid items={OWNER_FEATURES} />
      </div>
    </section>
  );
}
