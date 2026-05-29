import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowIcon } from "@/components/ui/Icons";
import { BLUR } from "@/lib/images";

export default function CTA({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-24">
      <Image
        src="/brand/handshake-growth.jpg"
        alt=""
        fill
        placeholder="blur"
        blurDataURL={BLUR}
        className="object-cover opacity-20"
        sizes="100vw"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(90% 120% at 50% 0%, rgba(21,36,63,0.82) 0%, rgba(10,20,40,0.9) 55%, #060b18 100%)",
        }}
        aria-hidden
      />
      <div className="ring-grid-dark pointer-events-none absolute inset-0 opacity-40" aria-hidden />
      <div
        className="animate-float-slow pointer-events-none absolute start-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-500/15 blur-[110px]"
        aria-hidden
      />
      <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
        <Reveal>
          <h2 className="font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
            {dict.cta.title}
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-white/65">
            {dict.cta.lead}
          </p>
        </Reveal>
        <Reveal delay={0.16}>
          <Link
            href={`/${locale}/contact`}
            className="group mt-9 inline-flex items-center gap-2 rounded-full bg-gold-500 px-8 py-4 text-base font-semibold text-navy-950 shadow-[0_14px_40px_-12px_rgba(202,138,4,0.8)] transition-all hover:bg-gold-400 cursor-pointer"
          >
            {dict.cta.button}
            <ArrowIcon
              className={`h-5 w-5 transition-transform group-hover:translate-x-0.5 ${
                locale === "ar" ? "rotate-180 group-hover:-translate-x-0.5" : ""
              }`}
            />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
