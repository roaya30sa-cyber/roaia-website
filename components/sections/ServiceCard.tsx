"use client";

import { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import type { Locale } from "@/lib/i18n/config";
import { serviceIcons, CheckIcon, ArrowIcon } from "@/components/ui/Icons";

type ServiceItem = {
  id: string;
  name: string;
  en: string;
  tagline: string;
  description: string;
  features: string[];
  tags: string[];
};

export default function ServiceCard({
  service,
  index,
  locale,
  learnMore,
}: {
  service: ServiceItem;
  index: number;
  locale: Locale;
  learnMore: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const sx = useSpring(rx, { stiffness: 150, damping: 18 });
  const sy = useSpring(ry, { stiffness: 150, damping: 18 });

  // Pointer-tracked spotlight position
  const px = useMotionValue(50);
  const py = useMotionValue(0);
  const glow = useMotionTemplate`radial-gradient(420px circle at ${px}% ${py}px, rgba(202,138,4,0.14), transparent 60%)`;

  const Icon = serviceIcons[service.id] ?? serviceIcons.tenders;

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    px.set((x / r.width) * 100);
    py.set(y);
    ry.set(((x / r.width) - 0.5) * 9);
    rx.set((0.5 - y / r.height) * 9);
  }

  function onLeave() {
    rx.set(0);
    ry.set(0);
    px.set(50);
    py.set(0);
  }

  return (
    <motion.div
      ref={ref}
      id={service.id}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      initial={reduce ? false : { opacity: 0, y: 30 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateX: reduce ? 0 : sx, rotateY: reduce ? 0 : sy, transformPerspective: 1000 }}
      className="group relative scroll-mt-28 rounded-3xl border border-navy-900/8 bg-white p-7 shadow-[0_1px_2px_rgba(10,20,40,0.04)] transition-shadow duration-300 hover:shadow-[0_24px_60px_-28px_rgba(10,20,40,0.35)]"
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: glow }}
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px rounded-t-3xl bg-gradient-to-r from-transparent via-gold-400/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative" style={{ transform: reduce ? undefined : "translateZ(40px)" }}>
        <div className="flex items-center gap-4">
          <span className="inline-flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br from-navy-900 to-navy-700 text-gold-300 shadow-inner ring-1 ring-gold-500/20">
            <Icon className="h-6 w-6" />
          </span>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-600">
              {service.en}
            </p>
            <h3 className="font-display text-xl font-bold text-navy-900">{service.name}</h3>
          </div>
        </div>

        <p className="mt-4 text-sm font-medium text-navy-700">{service.tagline}</p>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{service.description}</p>

        <ul className="mt-5 space-y-2.5">
          {service.features.map((f) => (
            <li key={f} className="flex items-start gap-2.5 text-sm text-slate-700">
              <CheckIcon className="mt-0.5 h-4 w-4 flex-none text-gold-600" />
              <span>{f}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-2">
          {service.tags.map((t) => (
            <span
              key={t}
              className="rounded-full bg-mist px-3 py-1 text-xs font-medium text-navy-700"
              dir="rtl"
            >
              {t}
            </span>
          ))}
        </div>

        <Link
          href={`/${locale}/services/${service.id}`}
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy-900 transition-colors hover:text-gold-600 cursor-pointer"
        >
          {learnMore}
          <ArrowIcon className={`h-4 w-4 ${locale === "ar" ? "rotate-180" : ""}`} />
        </Link>
      </div>
    </motion.div>
  );
}
