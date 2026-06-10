import { Eyebrow } from "@/components/common/Eyebrow";
import { FAQS } from "@/constants/landing";

export function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24">
      <div className="text-center">
        <Eyebrow>Questions</Eyebrow>
        <h2 className="mt-5 text-balance font-display text-4xl tracking-tight text-foreground sm:text-5xl">
          Everything you&apos;re wondering
        </h2>
      </div>

      <div className="mt-12 divide-y divide-black/[0.07] overflow-hidden rounded-2xl border border-black/[0.07] bg-white shadow-card">
        {FAQS.map((f) => (
          <details key={f.q} className="group px-6 [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-foreground">
              <span className="font-medium">{f.q}</span>
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-black/[0.1] text-foreground/60 transition-transform group-open:rotate-45">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
                  <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </span>
            </summary>
            <p className="-mt-1 pb-5 pr-10 text-sm leading-relaxed text-foreground/65">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
