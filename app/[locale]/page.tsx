import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { buildMetadata } from "@/lib/seo";
import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import ServicesGrid from "@/components/sections/ServicesGrid";
import VisionMission from "@/components/sections/VisionMission";
import SectorsGrid from "@/components/sections/SectorsGrid";
import IsoStrip from "@/components/sections/IsoStrip";
import Partners from "@/components/sections/Partners";
import FaqHome from "@/components/sections/FaqHome";
import ImageBand from "@/components/ui/ImageBand";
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
    path: "",
    title: dict.meta.title,
    description: dict.meta.description,
    keywords:
      typedLocale === "ar"
        ? ["إدارة المناقصات", "منصة اعتماد", "تأهيل الأيزو", "التمويل والاستثمار", "التحول الرقمي", "استشارات استراتيجية", "السعودية", "مصر"]
        : ["tender management", "Etimad platform", "ISO certification", "finance and investment", "digital transformation", "strategic consulting", "Saudi Arabia", "Egypt"],
  });
}

export default async function HomePage({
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
      <Hero locale={typedLocale} dict={dict} />
      <Stats locale={typedLocale} dict={dict} />
      <ServicesGrid locale={typedLocale} dict={dict} />
      <VisionMission dict={dict} />
      <ImageBand
        src="/brand/digital-growth.jpg"
        alt={typedLocale === "ar" ? "التحول الرقمي والنمو المستدام" : "Digital transformation and sustainable growth"}
        kicker={typedLocale === "ar" ? "التحول الرقمي" : "Digital transformation"}
        title={typedLocale === "ar" ? "نزرع التقنية لينمو أعمالك" : "We plant technology so your business grows"}
      />
      <SectorsGrid dict={dict} />
      <IsoStrip dict={dict} />
      <Partners dict={dict} />
      <FaqHome dict={dict} />
      <CTA locale={typedLocale} dict={dict} />
    </>
  );
}
