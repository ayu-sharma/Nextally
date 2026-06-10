import { Icon } from "@/components/common/Icon";
import { Eyebrow } from "@/components/common/Eyebrow";
import { GST_ROWS, GST_BULLETS } from "@/constants/landing";

const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

export function Gst() {
  // GST is computed as tax-inclusive: gst = gross - gross / (1 + rate)
  const parsed = GST_ROWS.map((r) => {
    const rate = parseInt(r.gst) / 100;
    const gross = r.price * r.sold;
    const gst = gross - gross / (1 + rate);
    return { ...r, gross, gst };
  });
  const totalGross = parsed.reduce((a, r) => a + r.gross, 0);
  const totalGst = parsed.reduce((a, r) => a + r.gst, 0);

  return (
    <section id="gst" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <Eyebrow>The hard part, automated</Eyebrow>
          <h2 className="mt-5 text-balance font-display text-4xl tracking-tight text-foreground sm:text-5xl">
            Set the slab once. We do the math.
          </h2>
          <p className="mt-5 text-foreground/65">
            Tickets are taxed at different rates — often{" "}
            <span className="font-medium text-foreground">12%</span> and{" "}
            <span className="font-medium text-foreground">18%</span>. Set the rate per
            category and Nextally pulls the GST from every sale automatically.
          </p>

          <ul className="mt-6 space-y-3">
            {GST_BULLETS.map((t) => (
              <li key={t} className="flex items-center gap-3 text-foreground/75">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-gold/15 text-gold-ink">
                  <Icon.Check className="h-3.5 w-3.5" />
                </span>
                {t}
              </li>
            ))}
          </ul>

          <p className="mt-6 text-xs text-foreground/45">
            Rates shown are illustrative. Nextally lets you configure the exact slabs
            that apply to your screens.
          </p>
        </div>

        {/* Live calc card */}
        <div className="relative">
          <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[2rem] bg-[radial-gradient(55%_55%_at_50%_40%,rgba(225,160,43,0.1),transparent_70%)] blur-2xl" />
          <div className="overflow-hidden rounded-2xl border border-black/[0.07] bg-white shadow-card">
            <div className="flex items-center justify-between border-b border-black/[0.06] bg-panel/50 px-5 py-4">
              <div className="text-sm font-medium text-foreground">Avengers · 10:00 AM</div>
              <span className="rounded-full bg-gold/15 px-2.5 py-0.5 text-[11px] font-medium text-gold-ink">
                Auto-calculated
              </span>
            </div>

            <div className="grid grid-cols-[1.1fr_0.7fr_0.6fr_0.8fr] gap-2 px-5 py-3 text-[10px] uppercase tracking-wider text-foreground/45">
              <span>Category</span>
              <span>Price</span>
              {/* <span>GST</span> */}
              <span>Sold</span>
              <span className="text-right">GST ₹</span>
            </div>

            {parsed.map((r) => (
              <div
                key={r.cat}
                className="grid grid-cols-[1.1fr_0.7fr_0.6fr_0.8fr] items-center gap-2 px-5 py-3 text-sm odd:bg-panel/40"
              >
                <span className="font-medium text-foreground">{r.cat}</span>
                <span className="text-foreground/70">₹{r.price}</span>
                {/* <span className="text-foreground/55">{r.gst}</span> */}
                <span className="text-foreground/70">{r.sold}</span>
                <span className="text-right font-medium text-gold-ink">{inr(r.gst)}</span>
              </div>
            ))}

            <div className="space-y-2 border-t border-black/[0.06] px-5 py-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-foreground/60">Gross revenue</span>
                <span className="font-medium text-foreground">{inr(totalGross)}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-foreground/60">GST collected</span>
                <span className="font-medium text-gold-ink">{inr(totalGst)}</span>
              </div>
              <div className="flex items-center justify-between border-t border-black/[0.06] pt-2 text-sm">
                <span className="text-foreground/60">Taxable (net)</span>
                <span className="font-display text-xl text-foreground">
                  {inr(totalGross - totalGst)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
