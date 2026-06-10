import { cx } from "@/lib/cx";
import { Icon } from "@/components/common/Icon";

/** Brand wordmark — reused in nav, footer, and internal app shells. */
export function Wordmark({
  className,
  href = "#top",
}: {
  className?: string;
  href?: string;
}) {
  return (
    <a href={href} className={cx("group inline-flex items-center gap-2.5", className)}>
      <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-gold to-amber-600 text-ink shadow-[0_8px_20px_-8px_rgba(225,160,43,0.8)]">
        <Icon.Ticket className="h-5 w-5" />
      </span>
      <span className="font-display text-xl tracking-tight text-foreground">Nextally</span>
    </a>
  );
}
