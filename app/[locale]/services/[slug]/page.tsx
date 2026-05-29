import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { isLocale, locales, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import {
  buildMetadata,
  serviceJsonLd,
  breadcrumbJsonLd,
  jsonLdScript,
} from "@/lib/seo";
import { getServiceDetail, serviceSlugs } from "@/lib/content/services";
import { stories } from "@/lib/content/stories";
import { pick } from "@/lib/content/types";
import { serviceImage, img, BLUR } from "@/lib/images";
import { serviceIcons, CheckIcon, ArrowIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";

export function generateStaticParams() {
  return locales.flatMap((locale) => serviceSlugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const typedLocale = isLocale(locale) ? locale : "ar";
  const detail = getServiceDetail(slug);
  if (!detail) return {};
  const c = pick(detail, typedLocale);
  const markets =
    typedLocale === "ar"
      ? ["السعودية", "الرياض", "مصر", "رؤية للحلول الأعمال"]
      : ["Saudi Arabia", "Riyadh", "Egypt", "Roaia Business Solutions"];
  return buildMetadata({
    locale: typedLocale,
    path: `/services/${slug}`,
    title: `${c.title} — ${typedLocale === "ar" ? "رؤية للحلول الأعمال" : "Roaia Business Solutions"}`,
    description: c.overview.slice(0, 180),
    keywords: [c.title, c.kicker, c.tagline, ...markets],
    image: img(serviceImage(slug), { w: 1200, h: 630 }),
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const typedLocale = locale as Locale;
  const detail = getServiceDetail(slug);
  if (!detail) notFound();

  const dict = await getDictionary(typedLocale);
  const c = pick(detail, typedLocale);
  const sd = dict.serviceDetail;
  const base = `/${typedLocale}`;
  const Icon = serviceIcons[detail.icon] ?? serviceIcons.tenders;
  const cover = serviceImage(slug);

  const related = stories
    .filter((s) => s.serviceId === slug)
    .map((s) => ({ slug: s.slug, c: pick(s, typedLocale), image: s.image }));

  const faqJson = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: c.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            serviceJsonLd({ locale: typedLocale, name: c.title, description: c.overview, slug }),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            breadcrumbJsonLd(
              [
                { name: sd.breadcrumbHome, path: "" },
                { name: sd.breadcrumbServices, path: "/services" },
                { name: c.title, path: `/services/${slug}` },
              ],
              typedLocale,
            ),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(faqJson) }}
      />

      {/* Hero with cover image */}
      <section className="relative overflow-hidden bg-navy-950 pt-32 pb-20">
        <Image
          src={img(cover, { w: 1800, q: 60 })}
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
              "linear-gradient(180deg, rgba(6,11,24,0.7) 0%, rgba(6,11,24,0.82) 60%, #060b18 100%)",
          }}
          aria-hidden
        />
        <div className="ring-grid-dark pointer-events-none absolute inset-0 opacity-40" aria-hidden />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8">
          <Reveal>
            <nav className="flex flex-wrap items-center gap-2 text-sm text-white/55">
              <Link href={base} className="transition-colors hover:text-gold-300 cursor-pointer">
                {sd.breadcrumbHome}
              </Link>
              <span aria-hidden>/</span>
              <Link
                href={`${base}/services`}
                className="transition-colors hover:text-gold-300 cursor-pointer"
              >
                {sd.breadcrumbServices}
              </Link>
              <span aria-hidden>/</span>
              <span className="text-gold-300">{c.title}</span>
            </nav>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="mt-7 flex items-center gap-4">
              <span className="inline-flex h-16 w-16 flex-none items-center justify-center rounded-2xl bg-gradient-to-br from-gold-400 to-gold-600 text-navy-950 shadow-[0_18px_44px_-16px_rgba(202,138,4,0.8)]">
                <Icon className="h-8 w-8" />
              </span>
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-300">
                {c.kicker}
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <h1 className="font-display mt-6 text-4xl font-bold leading-[1.12] text-white sm:text-5xl">
              {c.title}
            </h1>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="mt-4 text-xl font-medium text-gold-200">{c.tagline}</p>
          </Reveal>
          <Reveal delay={0.24}>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/70">{c.hero}</p>
          </Reveal>
        </div>
      </section>

      {/* Overview */}
      <section className="bg-cloud py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
              {sd.overviewLabel}
            </span>
            <p className="mt-4 text-lg leading-loose text-navy-800">{c.overview}</p>
          </Reveal>
        </div>
      </section>

      {/* Problem / Solution */}
      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-5xl gap-6 px-5 sm:px-8 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-3xl border border-navy-900/8 bg-cloud p-8">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-500">
                {sd.challengeKicker}
              </span>
              <h2 className="font-display mt-3 text-2xl font-bold text-navy-900">
                {c.problem.title}
              </h2>
              <p className="mt-4 leading-relaxed text-navy-700">{c.problem.body}</p>
              <ul className="mt-5 space-y-3">
                {c.problem.points.map((p) => (
                  <li key={p} className="flex gap-3 text-navy-700">
                    <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-navy-400" />
                    <span className="leading-relaxed">{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="h-full rounded-3xl border border-gold-500/20 bg-gradient-to-br from-navy-900 to-navy-800 p-8 text-white">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
                {sd.solutionKicker}
              </span>
              <h2 className="font-display mt-3 text-2xl font-bold text-white">{c.solution.title}</h2>
              <p className="mt-4 leading-relaxed text-white/75">{c.solution.body}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Spotlight (tenders: Etimad + RFP) */}
      {c.spotlight && (
        <section className="relative overflow-hidden bg-navy-950 py-24">
          <div
            className="animate-float-slow pointer-events-none absolute end-[8%] top-[12%] h-72 w-72 rounded-full bg-gold-500/15 blur-[100px]"
            aria-hidden
          />
          <div className="ring-grid-dark pointer-events-none absolute inset-0 opacity-50" aria-hidden />
          <div className="relative mx-auto max-w-5xl px-5 sm:px-8">
            <Reveal>
              <div className="text-center">
                <span className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/10 px-4 py-1.5 text-sm font-medium text-gold-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
                  {c.spotlight.title}
                </span>
                <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/70">
                  {c.spotlight.lead}
                </p>
              </div>
            </Reveal>
            <div className="mt-12 grid gap-5 sm:grid-cols-2">
              {c.spotlight.items.map((it, i) => (
                <Reveal key={it.title} delay={i * 0.06}>
                  <div className="group h-full rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur transition-colors hover:border-gold-500/40">
                    <div className="flex items-center gap-3">
                      <span className="font-display text-2xl font-bold text-gold-400">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-display text-lg font-bold text-white">{it.title}</h3>
                    </div>
                    <p className="mt-3 leading-relaxed text-white/65">{it.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Process */}
      <section className="bg-cloud py-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-3xl font-bold text-navy-900">{sd.processLabel}</h2>
          </Reveal>
          <div className="mt-10 space-y-4">
            {c.process.map((step, i) => (
              <Reveal key={step.no} delay={i * 0.05}>
                <div className="flex gap-5 rounded-2xl border border-navy-900/8 bg-white p-6 transition-shadow hover:shadow-[0_18px_50px_-30px_rgba(10,20,40,0.4)]">
                  <span className="font-display text-3xl font-bold text-gold-500">{step.no}</span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-navy-900">{step.title}</h3>
                    <p className="mt-1.5 leading-relaxed text-navy-600">{step.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-3xl font-bold text-navy-900">{sd.deliverablesLabel}</h2>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {c.deliverables.map((d, i) => (
              <Reveal key={d} delay={i * 0.04}>
                <div className="flex items-start gap-3 rounded-2xl bg-cloud p-5">
                  <span className="mt-0.5 inline-flex h-7 w-7 flex-none items-center justify-center rounded-full bg-gold-500/15 text-gold-600">
                    <CheckIcon className="h-4 w-4" />
                  </span>
                  <span className="leading-relaxed text-navy-800">{d}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-cloud py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-3xl font-bold text-navy-900">{sd.faqLabel}</h2>
          </Reveal>
          <div className="mt-8 space-y-3">
            {c.faq.map((f, i) => (
              <Reveal key={f.q} delay={i * 0.04}>
                <details className="group rounded-2xl border border-navy-900/8 bg-white p-5 open:shadow-[0_18px_50px_-30px_rgba(10,20,40,0.4)]">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold text-navy-900">
                    {f.q}
                    <span className="inline-flex h-7 w-7 flex-none items-center justify-center rounded-full bg-navy-900/5 text-navy-700 transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 leading-relaxed text-navy-600">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Related stories */}
      {related.length > 0 && (
        <section className="bg-white py-20">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <Reveal>
              <h2 className="font-display text-3xl font-bold text-navy-900">{sd.relatedLabel}</h2>
            </Reveal>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {related.map((r, i) => (
                <Reveal key={r.slug} delay={i * 0.06}>
                  <Link
                    href={`${base}/stories/${r.slug}`}
                    className="group block overflow-hidden rounded-3xl border border-navy-900/8 bg-cloud transition-all hover:border-gold-500/30 hover:shadow-[0_20px_60px_-34px_rgba(10,20,40,0.5)] cursor-pointer"
                  >
                    <div className="relative aspect-[16/9] overflow-hidden">
                      <Image
                        src={img(r.image, { w: 800, h: 450 })}
                        alt={r.c.title}
                        fill
                        placeholder="blur"
                        blurDataURL={BLUR}
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, 50vw"
                      />
                    </div>
                    <div className="p-6">
                      <span className="text-xs font-semibold uppercase tracking-wider text-gold-600">
                        {r.c.sector}
                      </span>
                      <h3 className="font-display mt-2 text-lg font-bold leading-snug text-navy-900">
                        {r.c.title}
                      </h3>
                      <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-600">
                        {dict.storiesPage.read}
                        <ArrowIcon className="h-4 w-4 rtl:rotate-180" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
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
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">{dict.cta.title}</h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/65">{dict.cta.lead}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href={`${base}/contact`}
                className="inline-flex items-center gap-2 rounded-full bg-gold-500 px-7 py-3.5 text-sm font-semibold text-navy-950 shadow-[0_10px_30px_-8px_rgba(202,138,4,0.85)] transition-all hover:bg-gold-400 cursor-pointer"
              >
                {sd.cta}
                <ArrowIcon className="h-4 w-4 rtl:rotate-180" />
              </Link>
              <Link
                href={`${base}/services`}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-gold-400 hover:text-gold-300 cursor-pointer"
              >
                {sd.allServices}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
