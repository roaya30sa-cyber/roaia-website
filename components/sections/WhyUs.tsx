import type { Dictionary } from "@/lib/i18n/dictionaries";
import SectionHeading from "@/components/ui/SectionHeading";
import { Stagger, Item } from "@/components/ui/Reveal";
import { CheckIcon } from "@/components/ui/Icons";

export default function WhyUs({ dict }: { dict: Dictionary }) {
  const w = dict.about.whyUs;
  return (
    <section className="bg-mist py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow={w.eyebrow} title={w.title} />
        <Stagger className="mt-14 grid gap-6 md:grid-cols-3">
          {w.items.map((item) => (
            <Item
              key={item.title}
              className="flex gap-4 rounded-3xl border border-navy-900/8 bg-white p-7 transition-shadow duration-300 hover:shadow-[0_24px_60px_-30px_rgba(10,20,40,0.4)]"
            >
              <span className="inline-flex h-11 w-11 flex-none items-center justify-center rounded-2xl bg-gradient-to-br from-gold-500 to-gold-600 text-navy-950 shadow-[0_8px_20px_-8px_rgba(202,138,4,0.7)]">
                <CheckIcon className="h-5 w-5" strokeWidth={2.2} />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-navy-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.text}</p>
              </div>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
