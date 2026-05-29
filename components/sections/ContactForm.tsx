"use client";

import { useId, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { CheckIcon } from "@/components/ui/Icons";

export default function ContactForm({ dict }: { dict: Dictionary }) {
  const f = dict.contact.form;
  const reduce = useReducedMotion();
  const uid = useId();
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    // Simulated async submit (no backend wired)
    setTimeout(() => {
      setSubmitting(false);
      setSent(true);
    }, 800);
  }

  const fieldClass =
    "w-full rounded-xl border border-navy-900/12 bg-white px-4 py-3 text-sm text-navy-900 outline-none transition-colors placeholder:text-slate-400 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20";
  const labelClass = "mb-1.5 block text-sm font-medium text-navy-800";

  return (
    <div className="rounded-3xl border border-navy-900/8 bg-white p-7 shadow-[0_24px_60px_-40px_rgba(10,20,40,0.45)] sm:p-9">
      <h3 className="font-display text-xl font-bold text-navy-900">{f.title}</h3>

      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div
            key="success"
            initial={reduce ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-8 flex flex-col items-center gap-4 rounded-2xl bg-mist px-6 py-12 text-center"
          >
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-gold-500 text-navy-950">
              <CheckIcon className="h-7 w-7" strokeWidth={2.4} />
            </span>
            <p className="max-w-sm text-base font-medium text-navy-800">{f.success}</p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={false}
            exit={reduce ? undefined : { opacity: 0 }}
            onSubmit={onSubmit}
            className="mt-6 grid gap-4"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor={`${uid}-name`} className={labelClass}>
                  {f.name}
                </label>
                <input id={`${uid}-name`} name="name" type="text" required placeholder={f.namePh} className={fieldClass} />
              </div>
              <div>
                <label htmlFor={`${uid}-email`} className={labelClass}>
                  {f.email}
                </label>
                <input id={`${uid}-email`} name="email" type="email" required placeholder={f.emailPh} dir="ltr" className={fieldClass} />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor={`${uid}-company`} className={labelClass}>
                  {f.company}
                </label>
                <input id={`${uid}-company`} name="company" type="text" placeholder={f.companyPh} className={fieldClass} />
              </div>
              <div>
                <label htmlFor={`${uid}-service`} className={labelClass}>
                  {f.service}
                </label>
                <select id={`${uid}-service`} name="service" className={fieldClass} defaultValue="">
                  <option value="" disabled>
                    —
                  </option>
                  {dict.services.items.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor={`${uid}-message`} className={labelClass}>
                {f.message}
              </label>
              <textarea
                id={`${uid}-message`}
                name="message"
                required
                rows={4}
                placeholder={f.messagePh}
                className={`${fieldClass} resize-none`}
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 px-7 py-3.5 text-base font-semibold text-navy-950 shadow-[0_12px_36px_-12px_rgba(202,138,4,0.75)] transition-all hover:bg-gold-400 disabled:cursor-not-allowed disabled:opacity-70 cursor-pointer"
            >
              {submitting && (
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-navy-950/30 border-t-navy-950" />
              )}
              {f.send}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
