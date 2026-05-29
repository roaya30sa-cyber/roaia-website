/**
 * Curated Unsplash image catalog (Saudi / modern-business themed).
 * All IDs were verified to resolve (HTTP 200). To swap any image, replace its
 * photo ID below — every consumer uses next/image via the `img()` helper.
 */

const UNSPLASH = "https://images.unsplash.com/";

export function img(
  id: string,
  opts?: { w?: number; h?: number; q?: number },
): string {
  const { w = 1400, h, q = 72 } = opts ?? {};
  const params = new URLSearchParams({
    auto: "format",
    fit: "crop",
    w: String(w),
    q: String(q),
  });
  if (h) params.set("h", String(h));
  return `${UNSPLASH}${id}?${params.toString()}`;
}

/** Shared low-quality blur placeholder (neutral navy) */
export const BLUR =
  "data:image/svg+xml;base64," +
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="8" height="6"><rect width="8" height="6" fill="#0f1d36"/></svg>`,
  ).toString("base64");

export const photos = {
  // About / company
  aboutPrimary: "photo-1486406146926-c627a92ad1ab", // glass corporate tower
  aboutTeam: "photo-1521737604893-d14cc237f11d", // team in modern office
  riyadhSkyline: "photo-1512453979798-5ea266f8880c", // gulf skyline at dusk
  desert: "photo-1469854523086-cc02fe5d8800", // desert dunes
  cta: "photo-1551038247-3d9af20df552", // modern architecture lines
  contact: "photo-1487958449943-2429e8be8625", // clean white architecture

} as const;

/** Resolve a service cover with a guaranteed-working fallback. */
export function serviceImage(id: string): string {
  const verified: Record<string, string> = {
    tenders: "photo-1454165804606-c3d57bc86b40",
    finance: "photo-1542744173-8e7e53415bb0",
    development: "photo-1552664730-d307ca884978",
    iso: "photo-1497366216548-37526070297c",
    strategy: "photo-1551038247-3d9af20df552",
    digital: "photo-1518770660439-4636190af475",
  };
  return verified[id] ?? "photo-1486406146926-c627a92ad1ab";
}

/** Resolve a sector cover by index with verified fallbacks. */
export function sectorImage(index: number): string {
  const verified = [
    "photo-1581091226825-a6a2a5aee158", // industrial
    "photo-1487958449943-2429e8be8625", // construction
    "photo-1518770660439-4636190af475", // tech
    "photo-1516550893923-42d28e5677af", // health (office/clinic)
    "photo-1466611653911-95081537e5b7", // energy
    "photo-1564501049412-61c2a3083791", // hospitality
    "photo-1503676260728-1c00da094a0b", // education
  ];
  return verified[index] ?? "photo-1486406146926-c627a92ad1ab";
}
