import type { Dictionary } from "@/lib/i18n/dictionaries";
import { Reveal } from "@/components/ui/Reveal";

export default function VisionMission({ dict }: { dict: Dictionary }) {
  const { vision, mission } = dict.about;
  const cards = [vision, mission];
  return (
    <section className="bg-mist py-24">
      <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:px-8 md:grid-cols-2">
        {cards.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.1}>
            <div className="group relative h-full overflow-hidden rounded-3xl border border-navy-900/8 bg-navy-950 p-9 text-white">
              <div
                className="ring-grid-dark pointer-events-none absolute inset-0 opacity-50"
                aria-hidden
              />
              <div
                className="animate-float-slow pointer-events-none absolute -end-10 -top-10 h-40 w-40 rounded-full bg-gold-500/15 blur-3xl"
                aria-hidden
              />
              <div className="relative">
                <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-gold-300">
                  <span className="h-px w-6 bg-gold-500" />
                  {c.label}
                </span>
                <h3 className="font-display mt-4 text-2xl font-bold tracking-wide text-white/90">
                  {c.title}
                </h3>
                <p className="mt-4 text-lg leading-relaxed text-white/70">{c.text}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
