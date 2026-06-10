import { Icon } from "@/components/common/Icon";
import { Eyebrow } from "@/components/common/Eyebrow";
import { SECURITY_ITEMS } from "@/constants/landing";

export function Security() {
  return (
    <section className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="overflow-hidden rounded-3xl border border-black/[0.07] bg-panel/40 p-8 sm:p-12">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <Eyebrow>Trust & control</Eyebrow>
              <h2 className="mt-5 text-balance font-display text-4xl tracking-tight text-foreground sm:text-5xl">
                Your numbers, behind the right doors
              </h2>
              <p className="mt-4 max-w-md text-foreground/60">
                Revenue data stays locked to the people and devices you trust.
              </p>
              <a
                href="#cta"
                className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-gold-ink hover:text-amber-700"
              >
                Lock down your theatre
                <Icon.Arrow className="h-4 w-4" />
              </a>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {SECURITY_ITEMS.map((i) => {
                const Glyph = Icon[i.icon];
                return (
                  <div
                    key={i.title}
                    className="lift rounded-2xl border border-black/[0.07] bg-white p-5 shadow-card hover:border-gold/35"
                  >
                    <div className="mb-3 grid h-10 w-10 place-items-center rounded-lg bg-gold/12 text-gold-ink">
                      <Glyph className="h-5 w-5" />
                    </div>
                    <h4 className="font-medium text-foreground">{i.title}</h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-foreground/60">{i.body}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
