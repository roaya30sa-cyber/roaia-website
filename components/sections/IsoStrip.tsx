import type { Dictionary } from "@/lib/i18n/dictionaries";
import SectionHeading from "@/components/ui/SectionHeading";
import { Stagger, Item } from "@/components/ui/Reveal";

export default function IsoStrip({ dict }: { dict: Dictionary }) {
  const iso = dict.iso;
  return (
    <section className="bg-mist py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow={iso.eyebrow} title={iso.title} />
        <Stagger className="mt-14 grid gap-6 md:grid-cols-3">
          {iso.items.map((item) => (
            <Item
              key={item.code}
              className="group relative overflow-hidden rounded-3xl border border-navy-900/8 bg-gradient-to-b from-white to-mist p-8 text-center transition-shadow duration-300 hover:shadow-[0_24px_60px_-30px_rgba(10,20,40,0.4)]"
            >
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border-2 border-gold-500/30 bg-white">
                <span className="font-display text-sm font-bold text-gold-600">{item.code}</span>
              </div>
              <h3 className="font-display mt-5 text-lg font-bold text-navy-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.text}</p>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
