/** Small uppercase label that sits above section headings. */
export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-gold-ink">
      <span className="h-1.5 w-1.5 rounded-full bg-gold animate-shimmer" />
      {children}
    </span>
  );
}
