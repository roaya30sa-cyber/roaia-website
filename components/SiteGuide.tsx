"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { GuideMood } from "@/components/three/GuideCharacter";

const GuideCharacter = dynamic(() => import("@/components/three/GuideCharacter"), {
  ssr: false,
  loading: () => null,
});

const STORAGE_KEY = "roaia-guide-hidden";

type Guide = Dictionary["guide"];
type TipKey = keyof Guide["tips"];

/** Map the current route (locale-stripped) to a guidance tip. */
function tipKeyForPath(pathname: string, locale: Locale): TipKey {
  let p = pathname;
  if (p === `/${locale}`) p = "/";
  else if (p.startsWith(`/${locale}/`)) p = p.slice(locale.length + 1);
  const seg = p.split("/").filter(Boolean);
  switch (seg[0]) {
    case undefined:
      return "home";
    case "about":
      return "about";
    case "services":
      return seg[1] ? "serviceDetail" : "services";
    case "sectors":
      return "sectors";
    case "stories":
      return "stories";
    case "blog":
      return "blog";
    case "explore":
      return "explore";
    case "contact":
      return "contact";
    default:
      return "home";
  }
}

function ChatIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v7A2.5 2.5 0 0 1 17.5 15H9l-4 4v-4H6.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M5 12h14M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function SiteGuide({ locale, guide }: { locale: Locale; guide: Guide }) {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [ready, setReady] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [bubbleOpen, setBubbleOpen] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [mood, setMood] = useState<GuideMood>("greeting");
  const [message, setMessage] = useState("");

  const settleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tuckTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const chatIdx = useRef(0);
  const nudgeIdx = useRef(0);
  const nudgeCount = useRef(0);
  const greeted = useRef(false);
  const lastPath = useRef(pathname);

  const tip = guide.tips[tipKeyForPath(pathname, locale)];

  // Open the bubble with a line and matching body language. He leans in/points
  // first (or waves on a greeting), then settles into a gentle "talking" nod.
  const announce = useCallback((text: string, greet = false) => {
    setMessage(text);
    setBubbleOpen(true);
    setMood(greet ? "greeting" : "pointing");
    if (settleTimer.current) clearTimeout(settleTimer.current);
    settleTimer.current = setTimeout(() => setMood("talking"), greet ? 2600 : 1600);
  }, []);

  // Mount only on the client; restore the user's earlier "hide" choice. State is
  // applied inside a rAF callback (off the effect's synchronous path) so the
  // first client paint matches the server (avoids a hydration mismatch).
  useEffect(() => {
    let storedHidden = false;
    try {
      storedHidden = localStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      /* ignore */
    }
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    // Defer with a timer (not rAF): rAF is fully paused in a backgrounded tab,
    // which would leave the guide unmounted until the tab is focused. A timeout
    // still fires (just throttled) so the guide always appears, and it keeps the
    // state update off the effect's synchronous path (avoids a hydration flash).
    const timer = setTimeout(() => {
      setHidden(storedHidden);
      setReducedMotion(mq.matches);
      setMounted(true);
    }, 0);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => {
      clearTimeout(timer);
      mq.removeEventListener("change", onChange);
    };
  }, []);

  // Defer loading the 3D character until the page is idle — but always mount it.
  // requestIdleCallback can stall indefinitely on a busy/headless page, so we
  // give it a hard `timeout` and a plain setTimeout fallback to guarantee it runs.
  useEffect(() => {
    if (!mounted || hidden) return;
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    let idleId: number | undefined;
    const timer = setTimeout(() => {
      if (w.requestIdleCallback) idleId = w.requestIdleCallback(() => setReady(true), { timeout: 1500 });
      else setReady(true);
    }, 800);
    return () => {
      clearTimeout(timer);
      if (idleId !== undefined && w.cancelIdleCallback) w.cancelIdleCallback(idleId);
    };
  }, [mounted, hidden]);

  // Warm welcome on the first visit — he introduces himself, then quiets down.
  useEffect(() => {
    if (!mounted || hidden || greeted.current) return;
    const id = setTimeout(() => {
      greeted.current = true;
      announce(guide.greeting, true);
    }, 650);
    return () => clearTimeout(id);
  }, [mounted, hidden, guide.greeting, announce]);

  // Re-open the bubble with a fresh, route-aware tip whenever the route changes.
  useEffect(() => {
    if (!mounted || hidden) return;
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    nudgeCount.current = 0;
    const raf = requestAnimationFrame(() => announce(tip));
    return () => cancelAnimationFrame(raf);
  }, [pathname, mounted, hidden, tip, announce]);

  // Auto-tuck the bubble after a while so it never blocks reading; go idle.
  useEffect(() => {
    if (!bubbleOpen) return;
    if (tuckTimer.current) clearTimeout(tuckTimer.current);
    tuckTimer.current = setTimeout(() => {
      setBubbleOpen(false);
      setMood("idle");
    }, 11000);
    return () => {
      if (tuckTimer.current) clearTimeout(tuckTimer.current);
    };
  }, [bubbleOpen, message]);

  // While tucked away, give a couple of gentle nudges to invite interaction.
  useEffect(() => {
    if (!mounted || hidden || bubbleOpen || nudgeCount.current >= 2) return;
    const id = setTimeout(() => {
      nudgeCount.current += 1;
      const line = guide.nudges[nudgeIdx.current % guide.nudges.length];
      nudgeIdx.current += 1;
      announce(line);
    }, 19000);
    return () => clearTimeout(id);
  }, [bubbleOpen, mounted, hidden, guide.nudges, announce]);

  if (!mounted) return null;

  const transition = reducedMotion ? { duration: 0 } : { duration: 0.35, ease: "easeOut" as const };

  // Tapping Nathan strikes up a chat: a happy hop, then a personality line.
  const chat = () => {
    const line = guide.chatter[chatIdx.current % guide.chatter.length];
    chatIdx.current += 1;
    setMessage(line);
    setBubbleOpen(true);
    setMood("happy");
    if (settleTimer.current) clearTimeout(settleTimer.current);
    settleTimer.current = setTimeout(() => setMood("talking"), 650);
  };

  // Hidden state: a single tidy button to bring the guide back.
  if (hidden) {
    return (
      <button
        type="button"
        onClick={() => {
          setHidden(false);
          greeted.current = true;
          try {
            localStorage.removeItem(STORAGE_KEY);
          } catch {
            /* ignore */
          }
          requestAnimationFrame(() => announce(tip));
        }}
        aria-label={guide.openLabel}
        title={guide.openLabel}
        className="fixed bottom-4 end-4 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-navy-900 text-gold-400 shadow-[0_12px_30px_-10px_rgba(10,20,40,0.7)] ring-1 ring-gold-500/30 transition-colors hover:bg-navy-800 cursor-pointer"
      >
        <ChatIcon className="h-6 w-6" />
      </button>
    );
  }

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={transition}
      className="fixed bottom-3 end-2 z-40 flex flex-col items-end sm:bottom-5 sm:end-4"
    >
      {/* Speech bubble — sits clearly above the character with a connecting tail */}
      <AnimatePresence>
        {bubbleOpen && message && (
          <motion.div
            key={message}
            initial={reducedMotion ? false : { opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.96 }}
            transition={transition}
            className="relative mb-4 me-1 w-[250px] max-w-[80vw] rounded-2xl border border-navy-900/10 bg-white p-3.5 text-start shadow-[0_20px_50px_-22px_rgba(10,20,40,0.55)] sm:w-[280px]"
          >
            <div className="mb-1 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-gold-600">
                <span className="h-1.5 w-1.5 rounded-full bg-gold-500 motion-safe:animate-pulse" />
                {guide.name}
              </span>
              <button
                type="button"
                onClick={() => {
                  setBubbleOpen(false);
                  setMood("idle");
                }}
                aria-label={guide.hideLabel}
                className="-me-1 inline-flex h-6 w-6 items-center justify-center rounded-full text-navy-400 transition-colors hover:bg-navy-900/5 hover:text-navy-700 cursor-pointer"
              >
                <CloseIcon className="h-3.5 w-3.5" />
              </button>
            </div>
            <p className="text-[13.5px] leading-relaxed text-navy-700">{message}</p>
            <Link
              href={`/${locale}/contact`}
              className="group mt-3 inline-flex items-center gap-1.5 rounded-full bg-gold-500 px-3.5 py-1.5 text-xs font-semibold text-navy-950 transition-colors hover:bg-gold-400 cursor-pointer"
            >
              {guide.ctaLabel}
              <ArrowIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
            </Link>
            {/* tail pointing down toward the character */}
            <span
              className="absolute -bottom-1.5 end-10 h-3 w-3 rotate-45 border-b border-e border-navy-900/10 bg-white"
              aria-hidden
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Character + controls */}
      <div className="relative">
        {/* Invite interaction while the bubble is tucked away */}
        <AnimatePresence>
          {!bubbleOpen && (
            <motion.span
              initial={reducedMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={transition}
              className="pointer-events-none absolute -top-1 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-navy-900 px-2.5 py-1 text-[10px] font-semibold text-gold-300 shadow-md"
            >
              {guide.tapHint}
            </motion.span>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={chat}
          aria-label={guide.openLabel}
          className="block h-[240px] w-[156px] cursor-pointer sm:h-[300px] sm:w-[188px]"
        >
          {ready && <GuideCharacter reducedMotion={reducedMotion} mood={mood} />}
        </button>

        {/* Dismiss the whole guide */}
        <button
          type="button"
          onClick={() => {
            setHidden(true);
            setBubbleOpen(false);
            try {
              localStorage.setItem(STORAGE_KEY, "1");
            } catch {
              /* ignore */
            }
          }}
          aria-label={guide.hideLabel}
          title={guide.hideLabel}
          className="absolute end-0 top-1 inline-flex h-7 w-7 items-center justify-center rounded-full border border-navy-900/10 bg-white/90 text-navy-500 shadow-sm backdrop-blur-sm transition-colors hover:text-navy-800 cursor-pointer"
        >
          <CloseIcon className="h-3.5 w-3.5" />
        </button>
      </div>
    </motion.div>
  );
}
