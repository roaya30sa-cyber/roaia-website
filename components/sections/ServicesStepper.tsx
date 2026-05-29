"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Locale } from "@/lib/i18n/config";
import { serviceIcons, ArrowIcon, CheckIcon } from "@/components/ui/Icons";

export type ExplorerItem = {
  slug: string;
  icon: string;
  title: string;
  kicker: string;
  tagline: string;
  hero: string;
  highlights: string[];
  steps: { no: string; title: string; text: string }[];
};

type Labels = {
  hint: string;
  view: string;
  selected: string;
  prev: string;
  next: string;
};

/**
 * An animated services "stepper" — a tabbed browser that focuses one service
 * pillar at a time with a sliding transition, a mini process timeline, and a
 * direct CTA. Replaces the old WebGL ring: pure Framer-Motion, RTL-aware,
 * keyboard-accessible (APG tabs pattern), and renders on every device.
 */
export default function ServicesStepper({
  items,
  locale,
  labels,
}: {
  items: ExplorerItem[];
  locale: Locale;
  labels: Labels;
}) {
  const reduce = useReducedMotion();
  const rtl = locale === "ar";
  const count = items.length;

  // [active index, slide direction]
  const [[active, dir], setState] = useState<[number, number]>([0, 0]);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const go = (i: number) => setState(([prev]) => [i, i > prev ? 1 : -1]);
  const goNext = () => go((active + 1) % count);
  const goPrev = () => go((active - 1 + count) % count);

  // Roving-tabindex keyboard navigation (arrow keys respect RTL).
  const onKeyDown = (e: React.KeyboardEvent) => {
    let ni = active;
    switch (e.key) {
      case "ArrowRight":
        ni = rtl ? active - 1 : active + 1;
        break;
      case "ArrowLeft":
        ni = rtl ? active + 1 : active - 1;
        break;
      case "Home":
        ni = 0;
        break;
      case "End":
        ni = count - 1;
        break;
      default:
        return;
    }
    e.preventDefault();
    ni = (ni + count) % count;
    go(ni);
    tabRefs.current[ni]?.focus();
  };

  const item = items[active];
  const Icon = serviceIcons[item.icon] ?? serviceIcons.tenders;
  const forward = rtl ? "rotate-180" : "";

  // Direction-aware slide (flipped for RTL so "next" always slides inward).
  const eff = dir * (rtl ? -1 : 1);
  const slide = {
    enter: (d: number) => ({ x: reduce ? 0 : d * 48, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: reduce ? 0 : d * -48, opacity: 0 }),
  };

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <p className="mb-5 text-center text-sm text-white/55">{labels.hint}</p>

      {/* Tabs */}
      <div
        role="tablist"
        aria-orientation="horizontal"
        onKeyDown={onKeyDown}
        className="flex flex-wrap justify-center gap-2"
      >
        {items.map((it, i) => {
          const TabIcon = serviceIcons[it.icon] ?? serviceIcons.tenders;
          const selected = i === active;
          return (
            <button
              key={it.slug}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              role="tab"
              id={`stab-${it.slug}`}
              aria-selected={selected}
              aria-controls={`spanel-${it.slug}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => go(i)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                selected
                  ? "bg-gold-500 text-navy-950"
                  : "border border-white/12 bg-white/[0.03] text-white/70 hover:border-gold-400/50 hover:text-gold-200"
              }`}
            >
              <TabIcon className="h-4 w-4" />
              {it.title}
            </button>
          );
        })}
      </div>

      {/* Panel */}
      <div className="relative mt-8 overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.8)] sm:p-9">
        {/* soft accent glow */}
        <div
          className="pointer-events-none absolute -end-16 -top-16 h-56 w-56 rounded-full bg-gold-500/10 blur-3xl"
          aria-hidden
        />

        {/* Top bar: counter + prev/next */}
        <div className="relative flex items-center justify-between">
          <span className="font-display text-sm font-bold tracking-wider text-white/45">
            <span className="text-gold-400">{String(active + 1).padStart(2, "0")}</span>
            {" / "}
            {String(count).padStart(2, "0")}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label={labels.prev}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-gold-400/60 hover:text-gold-200 cursor-pointer"
            >
              <ArrowIcon className={`h-4 w-4 ${rtl ? "" : "rotate-180"}`} />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label={labels.next}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-gold-400/60 hover:text-gold-200 cursor-pointer"
            >
              <ArrowIcon className={`h-4 w-4 ${forward}`} />
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait" custom={eff} initial={false}>
          <motion.div
            key={item.slug}
            id={`spanel-${item.slug}`}
            role="tabpanel"
            aria-labelledby={`stab-${item.slug}`}
            tabIndex={0}
            custom={eff}
            variants={slide}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: reduce ? 0 : 0.35, ease: "easeOut" }}
            className="relative mt-6 grid gap-8 outline-none lg:grid-cols-[1.05fr_0.95fr]"
          >
            {/* Left: identity + value + CTA */}
            <div>
              <div className="flex items-center gap-4">
                <span className="inline-flex h-14 w-14 flex-none items-center justify-center rounded-2xl bg-gradient-to-br from-navy-800 to-navy-700 text-gold-300 ring-1 ring-gold-500/25">
                  <Icon className="h-7 w-7" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-400">
                    {labels.selected} · {item.kicker}
                  </p>
                  <h3 className="font-display mt-0.5 text-2xl font-bold text-white sm:text-3xl">
                    {item.title}
                  </h3>
                </div>
              </div>

              <p className="mt-5 text-base leading-relaxed text-white/70">{item.hero}</p>

              <ul className="mt-5 space-y-2.5">
                {item.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-white/65">
                    <CheckIcon className="mt-0.5 h-4 w-4 flex-none text-gold-400" />
                    <span className="leading-relaxed">{h}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={`/${locale}/services/${item.slug}`}
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-gold-500 px-6 py-3 text-sm font-semibold text-navy-950 shadow-[0_12px_30px_-10px_rgba(202,138,4,0.7)] transition-all hover:bg-gold-400 cursor-pointer"
              >
                {labels.view}
                <ArrowIcon className={`h-4 w-4 ${forward}`} />
              </Link>
            </div>

            {/* Right: mini process timeline */}
            <div className="rounded-2xl border border-white/10 bg-navy-950/40 p-5 sm:p-6">
              <ol className="space-y-4">
                {item.steps.map((st, i) => {
                  const last = i === item.steps.length - 1;
                  return (
                    <li key={st.no} className="flex gap-3.5">
                      <div className="flex flex-col items-center">
                        <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full border border-gold-500/40 bg-gold-500/10 text-[12px] font-bold text-gold-300">
                          {st.no}
                        </span>
                        {!last && <span className="my-1 w-px flex-1 bg-white/10" />}
                      </div>
                      <div className={last ? "" : "pb-1"}>
                        <p className="text-sm font-semibold text-white">{st.title}</p>
                        <p className="mt-0.5 text-[13px] leading-relaxed text-white/55">{st.text}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
