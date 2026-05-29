import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { buildMetadata } from "@/lib/seo";
import { stories } from "@/lib/content/stories";
import { pick } from "@/lib/content/types";
import { img, BLUR } from "@/lib/images";
import PageHeader from "@/components/sections/PageHeader";
import CTA from "@/components/sections/CTA";
import ImageBand from "@/components/ui/ImageBand";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowIcon } from "@/components/ui/Icons";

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
    path: "/stories",
    title: `${dict.storiesPage.title} — ${dict.brand.full}`,
    description: dict.storiesPage.lead,
  });
}

export default async function StoriesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const typedLocale = locale as Locale;
  const dict = await getDictionary(typedLocale);
  const sp = dict.storiesPage;
  const base = `/${typedLocale}`;

  const items = stories
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((s) => ({ slug: s.slug, image: s.image, c: pick(s, typedLocale) }));

  return (
    <>
      <PageHeader eyebrow={sp.eyebrow} title={sp.title} lead={sp.lead} />

      <section className="bg-cloud py-24">
        <div className="mx-auto grid max-w-7xl gap-7 px-5 sm:px-8 lg:grid-cols-2">
          {items.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 2) * 0.08}>
              <Link
                href={`${base}/stories/${s.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-navy-900/8 bg-white transition-all hover:border-gold-500/30 hover:shadow-[0_28px_70px_-38px_rgba(10,20,40,0.55)] cursor-pointer"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={img(s.image, { w: 900, h: 560 })}
                    alt={s.c.title}
                    fill
                    placeholder="blur"
                    blurDataURL={BLUR}
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />
                  <span className="absolute bottom-4 start-4 rounded-full bg-gold-500 px-3 py-1 text-xs font-semibold text-navy-950">
                    {s.c.sector}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h2 className="font-display text-xl font-bold leading-snug text-navy-900">
                    {s.c.title}
                  </h2>
                  <p className="mt-3 flex-1 leading-relaxed text-navy-600">{s.c.summary}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {s.c.results.slice(0, 2).map((r) => (
                      <span
                        key={r.label}
                        className="rounded-full bg-mist px-3 py-1 text-xs font-medium text-navy-700"
                      >
                        <span className="font-bold text-gold-700">{r.value}</span> · {r.label}
                      </span>
                    ))}
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-600">
                    {sp.read}
                    <ArrowIcon className="h-4 w-4 rtl:rotate-180" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <ImageBand
        src="/brand/technical-proposal.jpg"
        alt={sp.title}
        kicker={sp.eyebrow}
        title={typedLocale === "ar" ? "عروض فنية احترافية تُترجم إلى نتائج" : "Professional technical proposals that turn into results"}
      />

      <CTA locale={typedLocale} dict={dict} />
    </>
  );
}
