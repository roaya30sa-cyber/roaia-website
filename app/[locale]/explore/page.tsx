import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { buildMetadata } from "@/lib/seo";
import { serviceDetails } from "@/lib/content/services";
import { pick } from "@/lib/content/types";
import PageHeader from "@/components/sections/PageHeader";
import CTA from "@/components/sections/CTA";
import ServicesStepper, { type ExplorerItem } from "@/components/sections/ServicesStepper";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const typedLocale = isLocale(locale) ? locale : "ar";
  const dict = await getDictionary(typedLocale);
  return buildMetadata({
    locale: typedLocale,
    path: "/explore",
    title: `${dict.explorePage.title} — ${dict.brand.full}`,
    description: dict.explorePage.lead,
  });
}

export default async function ExplorePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const typedLocale = locale as Locale;
  const dict = await getDictionary(typedLocale);
  const ep = dict.explorePage;

  const items: ExplorerItem[] = serviceDetails.map((s) => {
    const c = pick(s, typedLocale);
    return {
      slug: s.slug,
      icon: s.icon,
      title: c.title,
      kicker: c.kicker,
      tagline: c.tagline,
      hero: c.hero,
      highlights: c.deliverables.slice(0, 4),
      steps: c.process,
    };
  });

  return (
    <>
      <PageHeader eyebrow={ep.eyebrow} title={ep.title} lead={ep.lead} />

      <section className="relative overflow-hidden bg-navy-950 pb-24">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(90% 70% at 50% 0%, #15243f 0%, #0a1428 55%, #060b18 100%)",
          }}
          aria-hidden
        />
        <div className="ring-grid-dark pointer-events-none absolute inset-0 opacity-30" aria-hidden />
        <div className="relative">
          <ServicesStepper
            items={items}
            locale={typedLocale}
            labels={{
              hint: ep.hint,
              view: ep.view,
              selected: ep.selected,
              prev: ep.prev,
              next: ep.next,
            }}
          />
        </div>
      </section>

      <CTA locale={typedLocale} dict={dict} />
    </>
  );
}
