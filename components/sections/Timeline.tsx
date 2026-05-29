import type { Dictionary } from "@/lib/i18n/dictionaries";
import SectionHeading from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export default function Timeline({ dict }: { dict: Dictionary }) {
  const t = dict.about.timeline;
  return (
    <section className="relative overflow-hidden bg-navy-950 py-24">
      <div className="ring-grid-dark pointer-events-none absolute inset-0 opacity-40" aria-hidden />
      <div className="relative mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} tone="light" />
        <ol className="relative mt-16 space-y-12">
          {/* vertical rail */}
          <span
            className="absolute bottom-2 top-2 start-[7px] w-px bg-gradient-to-b from-gold-500/60 via-gold-500/25 to-transparent md:start-1/2"
            aria-hidden
          />
          {t.items.map((item, i) => {
            const left = i % 2 === 0;
            return (
              <li key={item.year} className="relative md:grid md:grid-cols-2 md:gap-10">
                <Reveal
                  delay={0.05}
                  className={`ps-9 md:ps-0 ${
                    left ? "md:pe-12 md:text-end" : "md:col-start-2 md:ps-12"
                  }`}
                >
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm transition-colors hover:border-gold-500/30">
                    <span className="font-display text-2xl font-bold text-gradient-gold">
                      {item.year}
                    </span>
                    <h3 className="font-display mt-1 text-lg font-bold text-white">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/60">{item.text}</p>
                  </div>
                </Reveal>
                {/* node */}
                <span
                  className="absolute top-6 start-0 flex h-4 w-4 -translate-x-[0px] items-center justify-center md:start-1/2 md:-translate-x-1/2"
                  aria-hidden
                >
                  <span className="h-4 w-4 rounded-full border-2 border-gold-400 bg-navy-950" />
                  <span className="absolute h-4 w-4 animate-ping rounded-full bg-gold-400/40" />
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
