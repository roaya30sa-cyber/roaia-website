import type { Dictionary } from "@/lib/i18n/dictionaries";
import SectionHeading from "@/components/ui/SectionHeading";
import { Stagger, Item } from "@/components/ui/Reveal";

export default function Values({ dict }: { dict: Dictionary }) {
  const v = dict.about.values;
  return (
    <section className="bg-cloud py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow={v.eyebrow} title={v.title} lead={v.lead} />
        <Stagger className="mt-14 grid gap-6 md:grid-cols-3">
          {v.items.map((item, i) => (
            <Item
              key={item.title}
              className="group relative overflow-hidden rounded-3xl border border-navy-900/8 bg-white p-8 transition-shadow duration-300 hover:shadow-[0_24px_60px_-30px_rgba(10,20,40,0.4)]"
            >
              <span className="font-display text-5xl font-bold text-gold-500/15 transition-colors group-hover:text-gold-500/30">
                0{i + 1}
              </span>
              <h3 className="font-display mt-4 text-xl font-bold text-navy-900">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.text}</p>
              <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-gold-500 to-gold-300 transition-transform duration-300 group-hover:scale-x-100" />
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
