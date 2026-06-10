import { Wordmark } from "@/components/common/Wordmark";
import { FOOTER_COLUMNS } from "@/constants/landing";

export function Footer() {
  return (
    <footer className="border-t border-black/[0.07] bg-panel/50">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <Wordmark />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-foreground/55">
              Theatre revenue and GST, on autopilot.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {FOOTER_COLUMNS.map((c) => (
              <div key={c.heading}>
                <div className="text-sm font-medium text-foreground">{c.heading}</div>
                <ul className="mt-3 space-y-2.5">
                  {c.links.map((l) => (
                    <li key={l}>
                      <a href="#" className="text-sm text-foreground/55 transition-colors hover:text-gold-ink">
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-black/[0.07] pt-6 sm:flex-row">
          <p className="text-xs text-foreground/50">
            © {new Date().getFullYear()} Nextally. Made in India for independent theatres.
          </p>
          <div className="flex items-center gap-2 text-xs text-foreground/50">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-shimmer" />
            All systems operational
          </div>
        </div>
      </div>
    </footer>
  );
}
