import type { Dictionary } from "@/lib/i18n/dictionaries";
import SectionHeading from "@/components/ui/SectionHeading";
import { Stagger, Item } from "@/components/ui/Reveal";
import { sectorIcons } from "@/components/ui/Icons";

export default function SectorsGrid({
  dict,
  withHeading = true,
}: {
  dict: Dictionary;
  withHeading?: boolean;
}) {
  const s = dict.sectors;
  return (
    <section className="bg-cloud py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {withHeading && <SectionHeading eyebrow={s.eyebrow} title={s.title} lead={s.lead} />}
        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.07}>
          {s.items.map((item, i) => {
            const Icon = sectorIcons[i] ?? sectorIcons[0];
            return (
              <Item
                key={item.name}
                className="group relative overflow-hidden rounded-3xl border border-navy-900/8 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/30 hover:shadow-[0_24px_60px_-30px_rgba(10,20,40,0.4)]"
              >
                <div
                  className="pointer-events-none absolute -end-8 -top-8 h-28 w-28 rounded-full bg-gold-500/5 transition-transform duration-500 group-hover:scale-150"
                  aria-hidden
                />
                <span className="relative inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-mist text-gold-600 transition-colors duration-300 group-hover:bg-navy-900 group-hover:text-gold-300">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="font-display relative mt-5 text-lg font-bold text-navy-900">
                  {item.name}
                </h3>
                <p className="relative mt-2 text-sm leading-relaxed text-slate-600">{item.text}</p>
              </Item>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
