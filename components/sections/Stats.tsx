import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import CountUp from "@/components/ui/CountUp";
import { Stagger, Item } from "@/components/ui/Reveal";

export default function Stats({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section className="relative -mt-px bg-navy-950 py-16">
      <div className="ring-grid-dark pointer-events-none absolute inset-0 opacity-40" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Stagger className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {dict.stats.map((s) => (
            <Item key={s.label} className="text-center">
              <div className="font-display text-4xl font-bold text-gradient-gold sm:text-5xl">
                <CountUp to={s.value} prefix={s.prefix} suffix={s.suffix} locale={locale} />
              </div>
              <p className="mx-auto mt-2 max-w-[14rem] text-sm leading-relaxed text-white/60">
                {s.label}
              </p>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
