"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import Logo from "@/components/ui/Logo";
import LanguageToggle from "@/components/LanguageToggle";

export default function Navbar({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever the route changes (adjust-state-during-render
  // pattern — avoids a setState-in-effect cascade).
  const [prevPath, setPrevPath] = useState(pathname);
  if (pathname !== prevPath) {
    setPrevPath(pathname);
    setOpen(false);
  }

  const base = `/${locale}`;
  const links = [
    { href: base, label: dict.nav.home },
    { href: `${base}/about`, label: dict.nav.about },
    { href: `${base}/services`, label: dict.nav.services },
    { href: `${base}/sectors`, label: dict.nav.sectors },
    { href: `${base}/stories`, label: dict.nav.stories },
    { href: `${base}/blog`, label: dict.nav.blog },
    { href: `${base}/explore`, label: dict.nav.exploreShort },
    { href: `${base}/contact`, label: dict.nav.contact },
  ];

  const isActive = (href: string) =>
    href === base ? pathname === base : pathname.startsWith(href);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`mx-auto mt-3 flex max-w-7xl items-center justify-between gap-4 rounded-2xl px-4 py-2.5 transition-all duration-300 sm:px-6 ${
          scrolled
            ? "glass-light mx-3 shadow-[0_10px_40px_-18px_rgba(10,20,40,0.45)] sm:mx-6 text-navy-900"
            : "mx-3 sm:mx-6 text-white"
        }`}
      >
        <Link href={base} className="cursor-pointer" aria-label="Roaia home">
          <Logo locale={locale} tone={scrolled ? "dark" : "light"} />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-0.5 xl:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`relative rounded-lg px-3 py-2 text-[15px] font-medium transition-colors cursor-pointer hover:text-gold-500 ${
                isActive(l.href) ? "text-gold-500" : ""
              }`}
            >
              {l.label}
              {isActive(l.href) && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gold-500"
                />
              )}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <LanguageToggle locale={locale} className="hidden sm:inline-flex" />
          <Link
            href={`${base}/contact`}
            className="hidden rounded-full bg-gold-500 px-5 py-2.5 text-sm font-semibold text-navy-950 shadow-[0_8px_24px_-8px_rgba(202,138,4,0.7)] transition-all hover:bg-gold-400 hover:shadow-[0_10px_30px_-8px_rgba(202,138,4,0.85)] cursor-pointer md:inline-flex"
          >
            {dict.nav.cta}
          </Link>
          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-current/20 cursor-pointer xl:hidden"
            aria-label={dict.nav.menu}
            aria-expanded={open}
          >
            <span className="relative block h-4 w-5">
              <span
                className={`absolute left-0 top-0 h-0.5 w-5 bg-current transition-transform ${open ? "translate-y-[7px] rotate-45" : ""}`}
              />
              <span
                className={`absolute left-0 top-[7px] h-0.5 w-5 bg-current transition-opacity ${open ? "opacity-0" : ""}`}
              />
              <span
                className={`absolute left-0 top-[14px] h-0.5 w-5 bg-current transition-transform ${open ? "-translate-y-[7px] -rotate-45" : ""}`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="glass-light mx-3 mt-2 overflow-hidden rounded-2xl p-2 text-navy-900 shadow-xl xl:hidden"
          >
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`block rounded-xl px-4 py-3 text-base font-medium transition-colors hover:bg-navy-900/5 cursor-pointer ${
                  isActive(l.href) ? "text-gold-600" : ""
                }`}
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-2 flex items-center justify-between gap-2 border-t border-navy-900/10 px-2 pt-3">
              <LanguageToggle locale={locale} />
              <Link
                href={`${base}/contact`}
                className="rounded-full bg-gold-500 px-5 py-2.5 text-sm font-semibold text-navy-950 cursor-pointer"
              >
                {dict.nav.cta}
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
