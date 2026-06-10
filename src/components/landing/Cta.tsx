import { Icon } from "@/components/common/Icon";
import { Eyebrow } from "@/components/common/Eyebrow";

export function Cta() {
  return (
    <section id="cta" className="scroll-mt-24 px-5 pb-20 sm:px-8">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-gold/25 bg-gold/[0.04] px-6 py-16 text-center shadow-card sm:px-12 sm:py-20">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(55%_60%_at_50%_0%,rgba(225,160,43,0.12),transparent_70%)]" />

        <Eyebrow>Curtain up</Eyebrow>
        <h2 className="mx-auto mt-6 max-w-2xl text-balance font-display text-4xl leading-tight tracking-tight text-foreground sm:text-6xl">
          Ditch the notebook. Know your numbers tonight.
        </h2>
        <p className="mx-auto mt-5 max-w-md text-foreground/65">
          Set up in an evening. GST handled from the first show.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#"
            className="group glow-gold inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gold px-7 font-semibold text-ink transition-all hover:bg-gold-soft"
          >
            Start free — no card
            <Icon.Arrow className="h-4.5 w-4.5 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#"
            className="inline-flex h-12 items-center justify-center rounded-xl border border-black/[0.1] bg-white px-7 font-medium text-foreground/85 shadow-card transition-colors hover:bg-panel"
          >
            Book a 15-min demo
          </a>
        </div>
      </div>
    </section>
  );
}
