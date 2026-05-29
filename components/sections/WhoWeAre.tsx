import Image from "next/image";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { BLUR } from "@/lib/images";
import { Reveal } from "@/components/ui/Reveal";
import { CheckIcon } from "@/components/ui/Icons";

export default function WhoWeAre({ dict }: { dict: Dictionary }) {
  const a = dict.about;
  return (
    <section className="bg-cloud py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-gold-600">
              <span className="h-px w-6 bg-gold-500" />
              {a.whoWeAre.title}
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-display mt-3 text-3xl font-bold leading-tight text-navy-900 sm:text-4xl">
              {a.title}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">{a.lead}</p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-4 leading-relaxed text-slate-600">{a.whoWeAre.body}</p>
          </Reveal>
          <Reveal delay={0.2}>
            <ul className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {a.whoWeAre.points.map((p) => (
                <li key={p} className="flex items-center gap-2.5 text-sm font-medium text-navy-800">
                  <CheckIcon className="h-4 w-4 flex-none text-gold-600" strokeWidth={2.2} />
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Brand visual + key stats */}
        <Reveal delay={0.1}>
          <div className="space-y-5">
            <div className="overflow-hidden rounded-[2rem] border border-navy-900/8 shadow-[0_30px_80px_-40px_rgba(10,20,40,0.6)]">
              <Image
                src="/brand/boardroom-logo.jpg"
                alt={dict.brand.full}
                width={1424}
                height={752}
                placeholder="blur"
                blurDataURL={BLUR}
                className="h-auto w-full object-cover"
                sizes="(max-width: 1024px) 100vw, 600px"
              />
            </div>
            <div className="relative overflow-hidden rounded-[2rem] border border-navy-900/8 bg-navy-950 p-7">
              <div className="ring-grid-dark pointer-events-none absolute inset-0 opacity-50" aria-hidden />
              <div
                className="animate-float-slow pointer-events-none absolute -end-12 -top-12 h-40 w-40 rounded-full bg-gold-500/20 blur-3xl"
                aria-hidden
              />
              <div className="relative grid grid-cols-2 gap-5 sm:grid-cols-4">
                {dict.stats.map((s) => (
                  <div key={s.label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                    <div className="font-display text-2xl font-bold text-gradient-gold">
                      {s.prefix}
                      {s.value}
                      {s.suffix}
                    </div>
                    <p className="mt-1 text-xs leading-snug text-white/55">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
