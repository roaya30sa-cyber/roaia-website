import type { Dictionary } from "@/lib/i18n/dictionaries";
import SectionHeading from "@/components/ui/SectionHeading";
import { Stagger, Item } from "@/components/ui/Reveal";

export default function Methodology({ dict }: { dict: Dictionary }) {
  const m = dict.about.methodology;
  return (
    <section className="bg-cloud py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow={m.eyebrow} title={m.title} lead={m.lead} />
        <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {m.steps.map((step, i) => (
            <Item key={step.no} className="relative">
              <div className="group relative h-full rounded-3xl border border-navy-900/8 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-30px_rgba(10,20,40,0.4)]">
                <span className="font-display block text-3xl font-bold text-gradient-gold">
                  {step.no}
                </span>
                <h3 className="font-display mt-4 text-lg font-bold text-navy-900">{step.title}</h3>
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-600">
                  {step.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{step.text}</p>
              </div>
              {i < m.steps.length - 1 && (
                <span
                  className="pointer-events-none absolute end-[-14px] top-1/2 hidden h-7 w-7 -translate-y-1/2 items-center justify-center text-gold-400 lg:flex"
                  aria-hidden
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5 rtl:rotate-180" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              )}
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
