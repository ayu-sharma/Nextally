import { Icon } from "@/components/common/Icon";
import { Eyebrow } from "@/components/common/Eyebrow";
import { DashboardMock } from "@/components/landing/DashboardMock";
import { HERO_POINTS } from "@/constants/landing";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-24 sm:pt-28">
      {/* Single soft top wash */}
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[480px] bg-[radial-gradient(45%_45%_at_50%_0%,rgba(225,160,43,0.12),transparent_70%)]" />

      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-12 text-center sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:pb-16 lg:text-left">
        {/* Copy */}
        <div className="animate-rise flex flex-col items-center lg:items-start">
          <Eyebrow>Built for independent theatres</Eyebrow>

          <h1 className="mt-5 text-balance font-display text-5xl leading-[1.03] tracking-tight text-foreground sm:text-6xl">
            Know exactly what you{" "}
            <span className="text-gradient-gold">earned</span> — and the{" "}
            <span className="italic text-gradient-gold">GST</span> you owe.
          </h1>

          <p className="mt-5 max-w-md text-pretty text-base leading-relaxed text-foreground/65 sm:text-lg">
            Log each show in seconds. See revenue by day, month and year — with GST
            worked out automatically.
          </p>

          <div className="mt-6 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
            <a
              href="#cta"
              className="group glow-gold inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gold px-6 font-semibold text-ink transition-all hover:bg-gold-soft sm:w-auto"
            >
              Start free — no card
              <Icon.Arrow className="h-4.5 w-4.5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#how"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-black/[0.1] bg-white px-6 font-medium text-foreground/85 shadow-card transition-colors hover:bg-panel sm:w-auto"
            >
              See how it works
            </a>
          </div>

          <div className="mt-5 flex flex-col items-start gap-2 text-sm text-foreground/55 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-x-6 sm:gap-y-2 lg:justify-start">
            {HERO_POINTS.map((point) => (
              <span key={point} className="flex items-center gap-2">
                <Icon.Check className="h-4 w-4 text-gold-ink" /> {point}
              </span>
            ))}
          </div>
        </div>

        {/* Mockup */}
        <div className="animate-rise [animation-delay:120ms]">
          <DashboardMock />
        </div>
      </div>
    </section>
  );
}
