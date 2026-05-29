import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { buildMetadata } from "@/lib/seo";
import PageHeader from "@/components/sections/PageHeader";
import SectorsGrid from "@/components/sections/SectorsGrid";
import ImageBand from "@/components/ui/ImageBand";
import Partners from "@/components/sections/Partners";
import CTA from "@/components/sections/CTA";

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
    path: "/sectors",
    title: `${dict.sectors.title} — ${dict.brand.full}`,
    description: dict.sectors.lead,
  });
}

export default async function SectorsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const typedLocale = locale as Locale;
  const dict = await getDictionary(typedLocale);

  return (
    <>
      <PageHeader eyebrow={dict.sectors.eyebrow} title={dict.sectors.title} lead={dict.sectors.lead} />
      <SectorsGrid dict={dict} withHeading={false} />
      <ImageBand
        src="/brand/corporate-tower.jpg"
        alt={dict.sectors.title}
        kicker={dict.sectors.eyebrow}
        title={typedLocale === "ar" ? "خبرة قطاعية تبني المؤسسات الرائدة" : "Sector expertise that builds leading enterprises"}
      />
      <Partners dict={dict} />
      <CTA locale={typedLocale} dict={dict} />
    </>
  );
}
