import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { buildMetadata } from "@/lib/seo";
import PageHeader from "@/components/sections/PageHeader";
import WhoWeAre from "@/components/sections/WhoWeAre";
import ImageBand from "@/components/ui/ImageBand";
import VisionMission from "@/components/sections/VisionMission";
import Values from "@/components/sections/Values";
import Timeline from "@/components/sections/Timeline";
import Methodology from "@/components/sections/Methodology";
import WhyUs from "@/components/sections/WhyUs";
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
    path: "/about",
    title: `${dict.nav.about} — ${dict.brand.full}`,
    description: dict.about.lead,
  });
}

export default async function AboutPage({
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
      <PageHeader eyebrow={dict.about.eyebrow} title={dict.about.title} lead={dict.about.lead} />
      <WhoWeAre dict={dict} />
      <ImageBand
        src="/brand/signing-pen.jpg"
        alt={dict.brand.full}
        kicker={dict.about.eyebrow}
        title={
          typedLocale === "ar"
            ? "شراكة موثوقة من العقد حتى الإنجاز"
            : "A trusted partnership, from contract to delivery"
        }
      />
      <VisionMission dict={dict} />
      <Values dict={dict} />
      <Timeline dict={dict} />
      <Methodology dict={dict} />
      <WhyUs dict={dict} />
      <CTA locale={typedLocale} dict={dict} />
    </>
  );
}
