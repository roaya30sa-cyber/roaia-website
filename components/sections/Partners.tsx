import Image from "next/image";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import SectionHeading from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { MapPinIcon } from "@/components/ui/Icons";
import { BLUR } from "@/lib/images";

export default function Partners({ dict }: { dict: Dictionary }) {
  const tokens = dict.services.items.map((s) => s.en);
  const loop = [...tokens, ...tokens];

  return (
    <section className="overflow-hidden bg-mist py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow={dict.partners.eyebrow} title={dict.partners.title} lead={dict.partners.lead} />

        <Reveal delay={0.05}>
          <div className="mt-12 overflow-hidden rounded-3xl border border-navy-900/8 shadow-[0_30px_80px_-44px_rgba(10,20,40,0.5)]">
            <Image
              src="/brand/partners-wall.jpg"
              alt={dict.partners.title}
              width={1504}
              height={704}
              placeholder="blur"
              blurDataURL={BLUR}
              className="h-auto w-full object-cover"
              sizes="(max-width: 768px) 100vw, 1152px"
            />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {dict.contact.markets.map((m, i) => (
              <div
                key={m}
                className="flex items-center gap-4 rounded-3xl border border-navy-900/8 bg-white p-7 transition-shadow duration-300 hover:shadow-[0_24px_60px_-30px_rgba(10,20,40,0.4)]"
              >
                <span className="inline-flex h-14 w-14 flex-none items-center justify-center rounded-2xl bg-gradient-to-br from-navy-900 to-navy-700 text-gold-300">
                  <MapPinIcon className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gold-600">
                    {dict.contact.marketsLabel} {i + 1}
                  </p>
                  <p className="font-display text-lg font-bold text-navy-900">{m}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Capability marquee */}
      <div className="relative mt-14" aria-hidden>
        <div className="pointer-events-none absolute inset-y-0 start-0 z-10 w-24 bg-gradient-to-r from-mist to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 end-0 z-10 w-24 bg-gradient-to-l from-mist to-transparent" />
        <div className="flex w-max animate-marquee items-center gap-10">
          {loop.map((t, i) => (
            <span
              key={`${t}-${i}`}
              className="font-display whitespace-nowrap text-xl font-semibold text-navy-900/25"
            >
              {t}
              <span className="ms-10 text-gold-500/40">◆</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
