"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { CheckIcon } from "@/components/ui/Icons";

type Journey = Dictionary["heroJourney"];

/** Milliseconds each stage stays in focus before auto-advancing. */
const DWELL = 3200;

/**
 * An interactive "tender journey" timeline that animates a bid through its five
 * stages on the Etimad platform (opportunity → award). It auto-advances, pauses
 * on hover/focus, and lets the visitor click any stage. Pure Framer-Motion/SVG —
 * no WebGL — so it renders crisply on every device and is fully RTL-aware.
 */
export default function TenderJourney({
  locale,
  journey,
}: {
  locale: Locale;
  journey: Journey;
}) {
  const reduce = useReducedMotion();
  const stages = journey.stages;
  const count = stages.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  // Auto-advance through the stages (looping). Paused on hover/focus and fully
  // disabled when the visitor prefers reduced motion.
  useEffect(() => {
    if (reduce || paused) return;
    const id = setInterval(() => setActive((i) => (i + 1) % count), DWELL);
    return () => clearInterval(id);
  }, [reduce, paused, count]);

  const origin = locale === "ar" ? "right" : "left";

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="relative w-full"
    >
      {/* soft gold glow behind the card */}
      <div
        className="pointer-events-none absolute -inset-6 -z-10 rounded-[2.5rem] bg-gold-500/10 blur-3xl"
        aria-hidden
      />

      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)] backdrop-blur-xl sm:p-7">
        {/* Header */}
        <div className="flex items-center justify-between gap-3">
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-400">
            {journey.kicker}
          </span>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-white/55">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-gold-400/70 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-gold-400" />
            </span>
            {journey.live}
          </span>
        </div>
        <p className="font-display mt-1.5 text-xl font-bold text-white">{journey.caption}</p>

        {/* Segmented progress */}
        <div className="mt-4 flex gap-1.5" aria-hidden>
          {stages.map((_, i) => (
            <span key={i} className="relative h-1 flex-1 overflow-hidden rounded-full bg-white/10">
              <motion.span
                className="absolute inset-0 rounded-full bg-gradient-to-r from-gold-400 to-gold-500"
                style={{ transformOrigin: origin }}
                initial={false}
                animate={{ scaleX: i <= active ? 1 : 0 }}
                transition={
                  i === active && !reduce && !paused
                    ? { duration: DWELL / 1000, ease: "linear" }
                    : { duration: 0.25 }
                }
              />
            </span>
          ))}
        </div>

        {/* Stages */}
        <ol className="mt-5">
          {stages.map((s, i) => {
            const isActive = i === active;
            const isDone = i < active;
            const isLast = i === count - 1;
            return (
              <li key={i}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-current={isActive ? "step" : undefined}
                  className="group flex w-full gap-3.5 text-start cursor-pointer"
                >
                  {/* Node + connector */}
                  <div className="flex flex-col items-center">
                    <span
                      className={`relative flex h-8 w-8 flex-none items-center justify-center rounded-full text-[12px] font-bold transition-colors duration-300 ${
                        isActive
                          ? "bg-gold-500 text-navy-950 shadow-[0_0_0_4px_rgba(202,138,4,0.18)]"
                          : isDone
                            ? "border border-gold-500/40 bg-gold-500/15 text-gold-300"
                            : "border border-white/15 bg-white/[0.03] text-white/45 group-hover:border-gold-400/50 group-hover:text-gold-200"
                      }`}
                    >
                      {isDone ? <CheckIcon className="h-4 w-4" /> : String(i + 1).padStart(2, "0")}
                    </span>
                    {!isLast && (
                      <span
                        className={`my-1 w-px flex-1 transition-colors duration-300 ${
                          isDone ? "bg-gold-500/50" : "bg-white/10"
                        }`}
                      />
                    )}
                  </div>

                  {/* Content */}
                  <div className={isLast ? "pb-0.5" : "pb-4"}>
                    <h3
                      className={`text-sm font-semibold leading-7 transition-colors duration-300 ${
                        isActive ? "text-white" : "text-white/70 group-hover:text-white/90"
                      }`}
                    >
                      {s.title}
                    </h3>
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.p
                          initial={reduce ? false : { opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
                          transition={{ duration: 0.3, ease: "easeOut" }}
                          className="overflow-hidden text-[13px] leading-relaxed text-white/55"
                        >
                          <span className="block pt-1">{s.desc}</span>
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </motion.div>
  );
}
