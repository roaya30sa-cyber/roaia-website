import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import SectionHeading from "@/components/ui/SectionHeading";
import ServiceCard from "@/components/sections/ServiceCard";

export default function ServicesGrid({
  locale,
  dict,
  withHeading = true,
}: {
  locale: Locale;
  dict: Dictionary;
  withHeading?: boolean;
}) {
  const s = dict.services;
  return (
    <section className="bg-mist py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {withHeading && <SectionHeading eyebrow={s.eyebrow} title={s.title} lead={s.lead} />}
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {s.items.map((item, i) => (
            <ServiceCard
              key={item.id}
              service={item}
              index={i}
              locale={locale}
              learnMore={dict.common.learnMore}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
