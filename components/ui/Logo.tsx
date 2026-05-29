import Image from "next/image";
import type { Locale } from "@/lib/i18n/config";

/**
 * Roaia brand wordmark (رؤية / VISION). Uses the official logo asset.
 * The artwork is navy + gold on a transparent background, so on dark
 * surfaces (tone="light") we render it as a clean white mark; on light
 * surfaces (tone="dark"/"auto") we keep its native colours.
 */
export default function Logo({
  locale,
  tone = "auto",
}: {
  locale: Locale;
  tone?: "light" | "dark" | "auto";
}) {
  const onDark = tone === "light";
  return (
    <Image
      src="/brand/logo.png"
      alt={locale === "ar" ? "رؤية" : "Roaia"}
      width={120}
      height={63}
      priority
      sizes="120px"
      className={`h-9 w-auto select-none sm:h-10 ${
        onDark ? "brightness-0 invert" : ""
      }`}
    />
  );
}
