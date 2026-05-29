import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { isLocale, locales, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { buildMetadata, breadcrumbJsonLd, jsonLdScript } from "@/lib/seo";
import { getStory, storySlugs } from "@/lib/content/stories";
import { getServiceDetail } from "@/lib/content/services";
import { pick } from "@/lib/content/types";
import { img, BLUR } from "@/lib/images";
import { Reveal } from "@/components/ui/Reveal";
import { CheckIcon, ArrowIcon } from "@/components/ui/Icons";

export function generateStaticParams() {
  return locales.flatMap((locale) => storySlugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const typedLocale = isLocale(locale) ? locale : "ar";
  const story = getStory(slug);
  if (!story) return {};
  const c = pick(story, typedLocale);
  return buildMetadata({
    locale: typedLocale,
    path: `/stories/${slug}`,
    title: `${c.title} — ${typedLocale === "ar" ? "رؤية للحلول الأعمال" : "Roaia Business Solutions"}`,
    description: c.summary,
    image: img(story.image, { w: 1200, h: 630 }),
  });
}

export default async function StoryDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const typedLocale = locale as Locale;
  const story = getStory(slug);
  if (!story) notFound();

  const dict = await getDictionary(typedLocale);
  const c = pick(story, typedLocale);
  const sp = dict.storiesPage;
  const base = `/${typedLocale}`;

  const service = getServiceDetail(story.serviceId);
  const serviceName = service ? pick(service, typedLocale).title : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            breadcrumbJsonLd(
              [
                { name: dict.nav.home, path: "" },
                { name: sp.eyebrow, path: "/stories" },
                { name: c.title, path: `/stories/${slug}` },
              ],
              typedLocale,
            ),
          ),
        }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-950 pt-32 pb-20">
        <Image
          src={img(story.image, { w: 1800, q: 55 })}
          alt={c.title}
          fill
          priority
          placeholder="blur"
          blurDataURL={BLUR}
          className="object-cover opacity-25"
          sizes="100vw"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(6,11,24,0.7) 0%, rgba(6,11,24,0.85) 60%, #060b18 100%)",
          }}
          aria-hidden
        />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8">
          <Reveal>
            <nav className="flex flex-wrap items-center gap-2 text-sm text-white/55">
              <Link href={base} className="transition-colors hover:text-gold-300 cursor-pointer">
                {dict.nav.home}
              </Link>
              <span aria-hidden>/</span>
              <Link
                href={`${base}/stories`}
                className="transition-colors hover:text-gold-300 cursor-pointer"
              >
                {sp.eyebrow}
              </Link>
            </nav>
          </Reveal>
          <Reveal delay={0.06}>
            <span className="mt-7 inline-flex rounded-full bg-gold-500 px-3.5 py-1.5 text-xs font-semibold text-navy-950">
              {c.sector}
            </span>
          </Reveal>
          <Reveal delay={0.12}>
            <h1 className="font-display mt-5 text-4xl font-bold leading-[1.12] text-white sm:text-5xl">
              {c.title}
            </h1>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/70">{c.summary}</p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-sm">
              <div>
                <span className="text-white/45">{sp.clientLabel}: </span>
                <span className="font-medium text-white/80">{c.client}</span>
              </div>
              {serviceName && (
                <div>
                  <span className="text-white/45">{sp.relatedService}: </span>
                  <Link
                    href={`${base}/services/${story.serviceId}`}
                    className="font-medium text-gold-300 hover:underline cursor-pointer"
                  >
                    {serviceName}
                  </Link>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Results band */}
      <section className="border-b border-navy-900/8 bg-white py-12">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-6 px-5 sm:px-8 lg:grid-cols-4">
          {c.results.map((r, i) => (
            <Reveal key={r.label} delay={i * 0.06}>
              <div className="text-center">
                <p className="font-display text-3xl font-bold text-gold-600 sm:text-4xl">{r.value}</p>
                <p className="mt-2 text-sm leading-snug text-navy-600">{r.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Challenge + Approach */}
      <section className="bg-cloud py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-2xl font-bold text-navy-900">{sp.challengeLabel}</h2>
            <p className="mt-4 text-lg leading-loose text-navy-700">{c.challenge}</p>
          </Reveal>

          <Reveal delay={0.08}>
            <h2 className="font-display mt-14 text-2xl font-bold text-navy-900">{sp.approachLabel}</h2>
            <ul className="mt-6 space-y-4">
              {c.approach.map((a) => (
                <li key={a} className="flex items-start gap-3 rounded-2xl bg-white p-5">
                  <span className="mt-0.5 inline-flex h-7 w-7 flex-none items-center justify-center rounded-full bg-gold-500/15 text-gold-600">
                    <CheckIcon className="h-4 w-4" />
                  </span>
                  <span className="leading-relaxed text-navy-800">{a}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Testimonial */}
      {c.testimonial && (
        <section className="bg-white py-16">
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <Reveal>
              <figure className="rounded-3xl bg-gradient-to-br from-navy-900 to-navy-800 p-9 text-white">
                <span className="font-display text-5xl leading-none text-gold-400">“</span>
                <blockquote className="mt-2 text-xl leading-relaxed text-white/90">
                  {c.testimonial.quote}
                </blockquote>
                <figcaption className="mt-6 text-sm">
                  <span className="font-semibold text-gold-300">{c.testimonial.author}</span>
                  <span className="text-white/55"> — {c.testimonial.role}</span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="relative overflow-hidden bg-navy-950 py-20">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: "radial-gradient(90% 80% at 50% 0%, #15243f 0%, #0a1428 60%, #060b18 100%)",
          }}
          aria-hidden
        />
        <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
          <Reveal>
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">{sp.cta}</h2>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href={`${base}/contact`}
                className="inline-flex items-center gap-2 rounded-full bg-gold-500 px-7 py-3.5 text-sm font-semibold text-navy-950 shadow-[0_10px_30px_-8px_rgba(202,138,4,0.85)] transition-all hover:bg-gold-400 cursor-pointer"
              >
                {dict.cta.button}
                <ArrowIcon className="h-4 w-4 rtl:rotate-180" />
              </Link>
              <Link
                href={`${base}/stories`}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-gold-400 hover:text-gold-300 cursor-pointer"
              >
                {sp.back}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
