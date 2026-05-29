import type { Locale } from "@/lib/i18n/config";

/* ----------------------------- Services ----------------------------- */

export interface ServiceContent {
  title: string;
  kicker: string; // short English/label kicker
  tagline: string;
  hero: string; // 1-2 sentence intro
  overview: string; // paragraph
  problem: { title: string; body: string; points: string[] };
  solution: { title: string; body: string };
  process: { no: string; title: string; text: string }[];
  deliverables: string[];
  faq: { q: string; a: string }[];
  /** Optional spotlight block (used by tenders: Etimad + RFP docs). */
  spotlight?: {
    title: string;
    lead: string;
    items: { title: string; text: string }[];
  };
}

export interface ServiceDetail {
  slug: string; // matches dict.services.items[].id
  icon: string; // key into serviceIcons
  ar: ServiceContent;
  en: ServiceContent;
}

/* --------------------------- Success Stories --------------------------- */

export interface StoryContent {
  title: string;
  client: string; // anonymized client descriptor
  sector: string;
  summary: string;
  challenge: string;
  approach: string[];
  results: { value: string; label: string }[];
  testimonial?: { quote: string; author: string; role: string };
}

export interface Story {
  slug: string;
  image: string; // unsplash photo id
  date: string; // ISO date
  serviceId: string; // related service id
  ar: StoryContent;
  en: StoryContent;
}

/* -------------------------------- Blog -------------------------------- */

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string };

export interface PostContent {
  title: string;
  excerpt: string;
  category: string;
  body: Block[];
}

export interface Post {
  slug: string;
  image: string; // unsplash photo id
  date: string; // ISO date
  readingMinutes: number;
  ar: PostContent;
  en: PostContent;
}

/* ------------------------------ Helpers ------------------------------ */

export function pick<T>(obj: { ar: T; en: T }, locale: Locale): T {
  return obj[locale];
}
