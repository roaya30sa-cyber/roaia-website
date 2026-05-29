"use client";

import { usePathname, useRouter } from "next/navigation";
import { locales, type Locale } from "@/lib/i18n/config";

export default function LanguageToggle({
  locale,
  className = "",
}: {
  locale: Locale;
  className?: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const other: Locale = locale === "ar" ? "en" : "ar";

  function switchTo(next: Locale) {
    const segments = (pathname || "/").split("/");
    // segments[1] is the current locale
    if (locales.includes(segments[1] as Locale)) {
      segments[1] = next;
    } else {
      segments.splice(1, 0, next);
    }
    const target = segments.join("/") || `/${next}`;
    document.cookie = `NEXT_LOCALE=${next}; path=/; max-age=31536000; samesite=lax`;
    router.push(target);
  }

  return (
    <button
      type="button"
      onClick={() => switchTo(other)}
      className={`group inline-flex items-center gap-1.5 rounded-full border border-current/20 px-3 py-1.5 text-sm font-medium transition-colors hover:border-gold-500 hover:text-gold-500 cursor-pointer ${className}`}
      aria-label={other === "ar" ? "التبديل إلى العربية" : "Switch to English"}
    >
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.5 2.7 2.5 15.3 0 18M12 3c-2.5 2.7-2.5 15.3 0 18" />
      </svg>
      {other === "ar" ? "العربية" : "EN"}
    </button>
  );
}
