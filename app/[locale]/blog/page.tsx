import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { buildMetadata } from "@/lib/seo";
import { posts } from "@/lib/content/blog";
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
    path: "/blog",
    title: `${dict.blogPage.title} — ${dict.brand.full}`,
    description: dict.blogPage.lead,
  });
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const typedLocale = locale as Locale;
  const dict = await getDictionary(typedLocale);
  const bp = dict.blogPage;
  const base = `/${typedLocale}`;

  const items = posts
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((p) => ({
      slug: p.slug,
      image: p.image,
      date: p.date,
      readingMinutes: p.readingMinutes,
      c: pick(p, typedLocale),
    }));

  const dateFmt = new Intl.DateTimeFormat(typedLocale === "ar" ? "ar-SA" : "en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const [feature, ...rest] = items;

  return (
    <>
      <PageHeader eyebrow={bp.eyebrow} title={bp.title} lead={bp.lead} />

      <section className="bg-cloud py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          {/* Featured */}
          <Reveal>
            <Link
              href={`${base}/blog/${feature.slug}`}
              className="group grid overflow-hidden rounded-3xl border border-navy-900/8 bg-white transition-all hover:border-gold-500/30 hover:shadow-[0_28px_70px_-38px_rgba(10,20,40,0.55)] cursor-pointer lg:grid-cols-2"
            >
              <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto">
                <Image
                  src={img(feature.image, { w: 1100, h: 700 })}
                  alt={feature.c.title}
                  fill
                  priority
                  placeholder="blur"
                  blurDataURL={BLUR}
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="flex flex-col justify-center p-8 sm:p-10">
                <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-gold-600">
                  <span>{feature.c.category}</span>
                  <span className="h-1 w-1 rounded-full bg-navy-300" />
                  <span className="text-navy-500">
                    {feature.readingMinutes} {bp.minutes}
                  </span>
                </div>
                <h2 className="font-display mt-4 text-2xl font-bold leading-snug text-navy-900 sm:text-3xl">
                  {feature.c.title}
                </h2>
                <p className="mt-4 leading-relaxed text-navy-600">{feature.c.excerpt}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-600">
                  {bp.read}
                  <ArrowIcon className="h-4 w-4 rtl:rotate-180" />
                </span>
              </div>
            </Link>
          </Reveal>

          {/* Grid */}
          <div className="mt-8 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 0.07}>
                <Link
                  href={`${base}/blog/${p.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-navy-900/8 bg-white transition-all hover:border-gold-500/30 hover:shadow-[0_24px_60px_-34px_rgba(10,20,40,0.5)] cursor-pointer"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={img(p.image, { w: 700, h: 440 })}
                      alt={p.c.title}
                      fill
                      placeholder="blur"
                      blurDataURL={BLUR}
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-600">
                      <span>{p.c.category}</span>
                      <span className="h-1 w-1 rounded-full bg-navy-300" />
                      <span className="text-navy-500">
                        {p.readingMinutes} {bp.minutes}
                      </span>
                    </div>
                    <h3 className="font-display mt-3 text-lg font-bold leading-snug text-navy-900">
                      {p.c.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-600">
                      {p.c.excerpt}
                    </p>
                    <span className="mt-4 text-xs text-navy-400">{dateFmt.format(new Date(p.date))}</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ImageBand
        src="/brand/approval-pen.jpg"
        alt={bp.title}
        kicker={bp.eyebrow}
        title={typedLocale === "ar" ? "رؤى وخبرات موثوقة من خبراء رؤية" : "Trusted insights from Roaia's experts"}
      />

      <CTA locale={typedLocale} dict={dict} />
    </>
  );
}
