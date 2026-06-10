import { cx } from "@/lib/cx";

/** White surface container used throughout the dashboard. */
export function Panel({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cx(
        "rounded-2xl border border-black/[0.07] bg-white shadow-card",
        className
      )}
    >
      {children}
    </div>
  );
}

export function PanelHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-3 border-b border-black/[0.06] px-5 py-4">
      <div>
        <h3 className="font-medium text-foreground">{title}</h3>
        {subtitle && <p className="mt-0.5 text-xs text-foreground/55">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}
