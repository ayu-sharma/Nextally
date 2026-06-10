/** Icon + title + body card. Reusable across landing and internal screens. */
export function FeatureCard({
  icon,
  title,
  body,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
}) {
  return (
    <div className="lift group rounded-2xl border border-black/[0.07] bg-white p-6 shadow-card hover:border-gold/35">
      <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl border border-black/[0.07] bg-panel/60 text-gold-ink transition-colors group-hover:border-gold/40 group-hover:bg-gold/10">
        {icon}
      </div>
      <h4 className="font-medium text-foreground">{title}</h4>
      <p className="mt-2 text-sm leading-relaxed text-foreground/60">{body}</p>
    </div>
  );
}
