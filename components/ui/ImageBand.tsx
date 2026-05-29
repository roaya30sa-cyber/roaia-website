import Image from "next/image";
import { BLUR } from "@/lib/images";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Full-bleed image band with a dark bottom gradient and optional headline.
 * Direction-agnostic: text sits at the bottom-start so it reads correctly in
 * both LTR and RTL layouts.
 */
export default function ImageBand({
  src,
  alt,
  kicker,
  title,
}: {
  src: string;
  alt: string;
  kicker?: string;
  title?: string;
}) {
  return (
    <section className="relative h-[320px] w-full overflow-hidden sm:h-[440px]">
      <Image
        src={src}
        alt={alt}
        fill
        placeholder="blur"
        blurDataURL={BLUR}
        className="object-cover"
        sizes="100vw"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(0deg, rgba(6,11,24,0.92) 0%, rgba(6,11,24,0.45) 45%, rgba(6,11,24,0.12) 100%)",
        }}
        aria-hidden
      />
      {(kicker || title) && (
        <div className="absolute inset-0 flex items-end pb-10 sm:pb-14">
          <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
            <Reveal>
              <div className="max-w-2xl">
                {kicker && (
                  <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-gold-300">
                    <span className="h-px w-6 bg-gold-500" />
                    {kicker}
                  </span>
                )}
                {title && (
                  <h2 className="font-display mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl">
                    {title}
                  </h2>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      )}
    </section>
  );
}
