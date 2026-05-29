import type { Dictionary } from "@/lib/i18n/dictionaries";
import { faqPageJsonLd, jsonLdScript } from "@/lib/seo";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Homepage FAQ. Renders visible, crawlable Q&A plus FAQPage structured data so
 * the answers are eligible for Google's expandable FAQ rich results — a strong
 * click-through driver for high-intent buyer queries (tenders/Etimad, ISO, finance).
 */
export default function FaqHome({ dict }: { dict: Dictionary }) {
  const f = dict.homeFaq;
  return (
    <section className="bg-cloud py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(faqPageJsonLd(f.items)) }}
      />
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <Reveal>
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
              {f.eyebrow}
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold text-navy-900 sm:text-4xl">
              {f.title}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-navy-600">
              {f.lead}
            </p>
          </div>
        </Reveal>

        <div className="mt-10 space-y-3">
          {f.items.map((item, i) => (
            <Reveal key={item.q} delay={i * 0.04}>
              <details className="group rounded-2xl border border-navy-900/8 bg-white p-5 open:shadow-[0_18px_50px_-30px_rgba(10,20,40,0.4)]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold text-navy-900">
                  {item.q}
                  <span className="inline-flex h-7 w-7 flex-none items-center justify-center rounded-full bg-navy-900/5 text-navy-700 transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 leading-relaxed text-navy-600">{item.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
