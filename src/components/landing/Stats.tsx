import { Stat } from "@/components/common/Stat";
import { STATS } from "@/constants/landing";

export function Stats() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
      <div className="grid grid-cols-2 gap-8 rounded-2xl border border-black/[0.07] bg-white p-8 shadow-card sm:grid-cols-4 sm:p-10">
        {STATS.map((s) => (
          <Stat key={s.label} {...s} />
        ))}
      </div>
    </section>
  );
}
