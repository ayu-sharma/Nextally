import { Icon } from "@/components/common/Icon";
import { Eyebrow } from "@/components/common/Eyebrow";
import { HOW_STEPS } from "@/constants/landing";

export function How() {
  return (
    <section id="how" className="relative scroll-mt-24 py-16 sm:py-24">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-dots [mask-image:radial-gradient(70%_60%_at_50%_50%,black,transparent)]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Three steps</Eyebrow>
          <h2 className="mt-5 text-balance font-display text-4xl tracking-tight text-foreground sm:text-5xl">
            From show ends to GST sorted
          </h2>
        </div>

        <div className="relative mt-14 grid gap-5 lg:grid-cols-3">
          {/* Connector line */}
          <div className="pointer-events-none absolute left-0 right-0 top-9 hidden h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent lg:block" />
          {HOW_STEPS.map((s) => {
            const Glyph = Icon[s.icon];
            return (
              <div
                key={s.n}
                className="relative rounded-2xl border border-black/[0.07] bg-white p-7 shadow-card"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-gold/25 to-gold/5 text-gold-ink">
                    <Glyph className="h-5 w-5" />
                  </span>
                  <span className="font-display text-4xl text-foreground/10">{s.n}</span>
                </div>
                <h3 className="mt-5 text-lg font-medium text-foreground">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/60">{s.body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
