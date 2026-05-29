import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { isLocale, locales, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { buildMetadata, articleJsonLd, breadcrumbJsonLd, jsonLdScript } from "@/lib/seo";
import { getPost, postSlugs, posts } from "@/lib/content/blog";
import { pick, type Block } from "@/lib/content/types";
import { img, BLUR } from "@/lib/images";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowIcon } from "@/components/ui/Icons";

export function generateStaticParams() {
  return locales.flatMap((locale) => postSlugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const typedLocale = isLocale(locale) ? locale : "ar";
  const post = getPost(slug);
  if (!post) return {};
  const c = pick(post, typedLocale);
  return buildMetadata({
    locale: typedLocale,
    path: `/blog/${slug}`,
    title: `${c.title} — ${typedLocale === "ar" ? "رؤية للحلول الأعمال" : "Roaia Business Solutions"}`,
    description: c.excerpt,
    image: img(post.image, { w: 1200, h: 630 }),
  });
}

function BlockRenderer({ block }: { block: Block }) {
  switch (block.type) {
    case "h2":
      return (
        <h2 className="font-display mt-12 text-2xl font-bold text-navy-900">{block.text}</h2>
      );
    case "p":
      return <p className="mt-5 text-lg leading-loose text-navy-700">{block.text}</p>;
    case "ul":
      return (
        <ul className="mt-5 space-y-3">
          {block.items.map((it) => (
            <li key={it} className="flex items-start gap-3 text-lg leading-relaxed text-navy-700">
              <span className="mt-2.5 h-1.5 w-1.5 flex-none rounded-full bg-gold-500" />
              <span>{it}</span>
            </li>
          ))}
        </ul>
      );
    case "quote":
      return (
        <blockquote className="mt-8 border-s-4 border-gold-500 bg-cloud px-6 py-5 text-xl font-medium italic leading-relaxed text-navy-800">
          {block.text}
        </blockquote>
      );
    default:
      return null;
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const typedLocale = locale as Locale;
  const post = getPost(slug);
  if (!post) notFound();

  const dict = await getDictionary(typedLocale);
  const c = pick(post, typedLocale);
  const bp = dict.blogPage;
  const base = `/${typedLocale}`;

  const dateFmt = new Intl.DateTimeFormat(typedLocale === "ar" ? "ar-SA" : "en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const related = posts
    .filter((p) => p.slug !== slug && pick(p, typedLocale).category === c.category)
    .slice(0, 2)
    .map((p) => ({ slug: p.slug, image: p.image, readingMinutes: p.readingMinutes, c: pick(p, typedLocale) }));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            articleJsonLd({
              locale: typedLocale,
              title: c.title,
              description: c.excerpt,
              slug,
              image: img(post.image, { w: 1200, h: 630 }),
              date: post.date,
            }),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            breadcrumbJsonLd(
              [
                { name: dict.nav.home, path: "" },
                { name: bp.eyebrow, path: "/blog" },
                { name: c.title, path: `/blog/${slug}` },
              ],
              typedLocale,
            ),
          ),
        }}
      />

      {/* Header */}
      <section className="relative overflow-hidden bg-navy-950 pt-32 pb-16">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(110% 80% at 70% 0%, #15243f 0%, #0a1428 55%, #060b18 100%)",
          }}
          aria-hidden
        />
        <div className="ring-grid-dark pointer-events-none absolute inset-0 opacity-40" aria-hidden />
        <div className="relative mx-auto max-w-3xl px-5 sm:px-8">
          <Reveal>
            <nav className="flex flex-wrap items-center gap-2 text-sm text-white/55">
              <Link href={base} className="transition-colors hover:text-gold-300 cursor-pointer">
                {dict.nav.home}
              </Link>
              <span aria-hidden>/</span>
              <Link
                href={`${base}/blog`}
                className="transition-colors hover:text-gold-300 cursor-pointer"
              >
                {bp.eyebrow}
              </Link>
            </nav>
          </Reveal>
          <Reveal delay={0.06}>
            <div className="mt-7 flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-gold-300">
              <span>{c.category}</span>
              <span className="h-1 w-1 rounded-full bg-white/30" />
              <span className="text-white/55">
                {post.readingMinutes} {bp.minutes}
              </span>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <h1 className="font-display mt-4 text-3xl font-bold leading-[1.15] text-white sm:text-4xl">
              {c.title}
            </h1>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="mt-4 text-white/45">
              {bp.publishedOn} {dateFmt.format(new Date(post.date))}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Cover */}
      <div className="bg-navy-950">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <Reveal>
            <div className="relative aspect-[16/8] -translate-y-0 overflow-hidden rounded-3xl">
              <Image
                src={img(post.image, { w: 1400, q: 65 })}
                alt={c.title}
                fill
                priority
                placeholder="blur"
                blurDataURL={BLUR}
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 896px"
              />
            </div>
          </Reveal>
        </div>
      </div>

      {/* Body */}
      <article className="bg-white py-16">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          {c.body.map((block, i) => (
            <BlockRenderer key={i} block={block} />
          ))}
        </div>
      </article>

      {/* Related */}
      {related.length > 0 && (
        <section className="bg-cloud py-16">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <h2 className="font-display text-2xl font-bold text-navy-900">{bp.related}</h2>
            <div className="mt-7 grid gap-6 sm:grid-cols-2">
              {related.map((r, i) => (
                <Reveal key={r.slug} delay={i * 0.06}>
                  <Link
                    href={`${base}/blog/${r.slug}`}
                    className="group flex gap-4 rounded-2xl border border-navy-900/8 bg-white p-4 transition-all hover:border-gold-500/30 hover:shadow-[0_18px_50px_-32px_rgba(10,20,40,0.5)] cursor-pointer"
                  >
                    <div className="relative h-24 w-28 flex-none overflow-hidden rounded-xl">
                      <Image
                        src={img(r.image, { w: 280, h: 200 })}
                        alt={r.c.title}
                        fill
                        placeholder="blur"
                        blurDataURL={BLUR}
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="112px"
                      />
                    </div>
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-gold-600">
                        {r.c.category}
                      </span>
                      <h3 className="font-display mt-1 text-base font-bold leading-snug text-navy-900">
                        {r.c.title}
                      </h3>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Back link */}
      <section className="bg-white pb-20 text-center">
        <Link
          href={`${base}/blog`}
          className="inline-flex items-center gap-2 rounded-full border border-navy-900/15 px-7 py-3.5 text-sm font-semibold text-navy-900 transition-colors hover:border-gold-500 hover:text-gold-600 cursor-pointer"
        >
          <ArrowIcon className="h-4 w-4 ltr:rotate-180" />
          {bp.back}
        </Link>
      </section>
    </>
  );
}
