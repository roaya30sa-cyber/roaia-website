"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import TenderJourney from "@/components/sections/TenderJourney";

export default function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const reduce = useReducedMotion();
  const base = `/${locale}`;

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
  };
  const up = {
    hidden: { opacity: 0, y: 28 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } },
  };

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-navy-950">
      {/* Background gradients */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 70% 10%, #15243f 0%, #0a1428 45%, #060b18 100%)",
        }}
        aria-hidden
      />
      <div className="ring-grid-dark pointer-events-none absolute inset-0 opacity-50" aria-hidden />

      {/* Static fallback orbs (always present, animation paused under reduced-motion) */}
      <div
        className="animate-float-slow pointer-events-none absolute end-[8%] top-[18%] h-72 w-72 rounded-full bg-gold-500/20 blur-[90px]"
        aria-hidden
      />
      <div
        className="animate-float-slow pointer-events-none absolute start-[6%] bottom-[12%] h-80 w-80 rounded-full bg-navy-600/40 blur-[100px]"
        aria-hidden
      />

      {/* Content — copy on one side, the interactive tender journey on the other */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-5 py-28 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <motion.div
          variants={reduce ? undefined : container}
          initial={reduce ? false : "hidden"}
          animate={reduce ? undefined : "show"}
          className="max-w-2xl"
        >
          <motion.span
            variants={reduce ? undefined : up}
            className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/10 px-4 py-1.5 text-sm font-medium text-gold-300 backdrop-blur"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
            {dict.hero.eyebrow}
          </motion.span>

          <motion.h1
            variants={reduce ? undefined : up}
            className="font-display mt-6 text-4xl font-bold leading-[1.1] text-white sm:text-6xl lg:text-7xl"
          >
            {dict.hero.titleLine1}
            <br />
            <span className="text-gradient-gold">{dict.hero.titleLine2}</span>
          </motion.h1>

          <motion.p
            variants={reduce ? undefined : up}
            className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70"
          >
            {dict.hero.subtitle}
          </motion.p>

          <motion.div variants={reduce ? undefined : up} className="mt-9 flex flex-wrap gap-4">
            <Link
              href={`${base}/contact`}
              className="group inline-flex items-center gap-2 rounded-full bg-gold-500 px-7 py-3.5 text-base font-semibold text-navy-950 shadow-[0_12px_36px_-10px_rgba(202,138,4,0.75)] transition-all hover:bg-gold-400 cursor-pointer"
            >
              {dict.hero.ctaPrimary}
              <Arrow locale={locale} />
            </Link>
            <Link
              href={`${base}/services`}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-base font-semibold text-white transition-colors hover:border-gold-400 hover:text-gold-300 cursor-pointer"
            >
              {dict.hero.ctaSecondary}
            </Link>
          </motion.div>
        </motion.div>

        {/* Interactive tender journey */}
        <div className="w-full lg:max-w-md lg:justify-self-end">
          <TenderJourney locale={locale} journey={dict.heroJourney} />
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute inset-x-0 bottom-6 z-10 flex justify-center">
        <span className="flex flex-col items-center gap-2 text-xs text-white/50">
          {dict.hero.scroll}
          <span className="flex h-9 w-5 items-start justify-center rounded-full border border-white/25 p-1">
            <motion.span
              className="h-2 w-1 rounded-full bg-gold-400"
              animate={reduce ? undefined : { y: [0, 10, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            />
          </span>
        </span>
      </div>
    </section>
  );
}

function Arrow({ locale }: { locale: Locale }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`transition-transform group-hover:translate-x-0.5 ${locale === "ar" ? "rotate-180" : ""}`}
      aria-hidden
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
