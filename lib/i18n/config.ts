export const locales = ["ar", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "ar";

export const localeMeta: Record<Locale, { dir: "rtl" | "ltr"; label: string; nativeLabel: string }> = {
  ar: { dir: "rtl", label: "Arabic", nativeLabel: "العربية" },
  en: { dir: "ltr", label: "English", nativeLabel: "English" },
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
