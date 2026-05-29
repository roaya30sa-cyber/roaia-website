import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { buildMetadata } from "@/lib/seo";
import PageHeader from "@/components/sections/PageHeader";
import ServicesGrid from "@/components/sections/ServicesGrid";
import ImageBand from "@/components/ui/ImageBand";
import IsoStrip from "@/components/sections/IsoStrip";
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
    path: "/services",
    title: `${dict.services.title} — ${dict.brand.full}`,
    description: dict.services.lead,
  });
}

export default async function ServicesPage({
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
      <PageHeader
        eyebrow={dict.services.eyebrow}
        title={dict.services.title}
        lead={dict.services.lead}
      />
      <ServicesGrid locale={typedLocale} dict={dict} withHeading={false} />
      <ImageBand
        src="/brand/proposal-laptop.jpg"
        alt={dict.services.title}
        kicker={dict.services.eyebrow}
        title={
          typedLocale === "ar"
            ? "من كراسة الشروط إلى العرض الفائز"
            : "From the RFP to a winning bid"
        }
      />
      <IsoStrip dict={dict} />
      <CTA locale={typedLocale} dict={dict} />
    </>
  );
}
