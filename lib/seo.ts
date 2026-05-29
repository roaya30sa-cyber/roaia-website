import type { Metadata } from "next";
import { locales, type Locale } from "@/lib/i18n/config";
import { serviceDetails } from "@/lib/content/services";
import { pick } from "@/lib/content/types";

/** Canonical business contact facts — single source of truth for structured data. */
export const ORG_PHONE = "+966571521400";
export const ORG_EMAIL = "info@roaia.org";
export const ORG_AREA = ["SA", "EG"];

export const SITE_URL = "https://www.roaia.org";
export const SITE_NAME = "Roaia";

/**
 * Brand assets referenced from structured data. These point at real `.png`/`.jpg`
 * files under /public so Cloudflare serves them with a correct `image/*` MIME type.
 * (The metadata-route files `/icon` and `/opengraph-image` are emitted *without* a
 * file extension during static export, so Cloudflare serves them as
 * `application/octet-stream` — which Google rejects as an Organization logo/image.)
 */
export const ORG_LOGO_URL = `${SITE_URL}/brand/logo.png`;
export const OG_IMAGE_URL = `${SITE_URL}/brand/og-roaia.jpg`;

/**
 * Official social profiles — single source of truth.
 * Fed into JSON-LD `sameAs` (helps Google link the business entity to its
 * verified social presence) and rendered as footer icon links.
 */
export const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/roay_20",
  facebook: "https://www.facebook.com/profile.php?id=61570405374149",
  tiktok: "https://www.tiktok.com/@roaya_11",
} as const;

export const SOCIAL_SAME_AS: string[] = Object.values(SOCIAL_LINKS);

/**
 * Build a fully-formed Metadata object for a page, including canonical URL,
 * hreflang alternates for every locale, OpenGraph and Twitter cards.
 *
 * @param path locale-less path beginning with "/" (e.g. "/services" or "" for home)
 */
export function buildMetadata({
  locale,
  path = "",
  title,
  description,
  keywords,
  image,
}: {
  locale: Locale;
  path?: string;
  title: string;
  description: string;
  keywords?: string[];
  image?: string;
}): Metadata {
  const canonical = `${SITE_URL}/${locale}${path}`;
  const languages: Record<string, string> = {};
  for (const l of locales) languages[l] = `${SITE_URL}/${l}${path}`;
  languages["x-default"] = `${SITE_URL}/ar${path}`;

  const ogImage = image ?? OG_IMAGE_URL;
  const orgName = locale === "ar" ? "رؤية للحلول الأعمال" : "Roaia Business Solutions";

  return {
    title,
    description,
    keywords,
    applicationName: SITE_NAME,
    authors: [{ name: orgName, url: SITE_URL }],
    creator: orgName,
    publisher: orgName,
    category: "business",
    // Stop iOS from auto-linking the many standalone numbers on the site
    // (ISO codes, stats) as phone numbers, which breaks layout/intent.
    formatDetection: { telephone: false },
    appleWebApp: { capable: true, title: SITE_NAME, statusBarStyle: "black-translucent" },
    metadataBase: new URL(SITE_URL),
    alternates: { canonical, languages },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: locale === "ar" ? "ar_SA" : "en_US",
      url: canonical,
      title,
      description,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

/**
 * Site-wide structured data emitted once in the locale layout.
 *
 * Returns a linked schema.org @graph (Organization + WebSite + ProfessionalService)
 * so Google can build a rich entity for the business: its services, the markets it
 * serves, the topics it has authority on, and how to contact it. This is the
 * sanctioned, machine-readable way to feed ranking signals to search engines —
 * unlike hidden on-page text, which violates Google's spam policies.
 */
export function organizationJsonLd(locale: Locale) {
  const isAr = locale === "ar";
  const orgName = isAr ? "رؤية للحلول الأعمال" : "Roaia Business Solutions";
  const orgId = `${SITE_URL}/#organization`;
  const siteId = `${SITE_URL}/#website`;
  const businessId = `${SITE_URL}/#business`;

  const description = isAr
    ? "رؤية للحلول الأعمال شريك استراتيجي متخصص في إدارة العروض والمناقصات الحكومية، وإدارة منصة «اعتماد»، وإعداد كراسات الشروط، إلى جانب التمويل والاستثمار، وتأهيل الأيزو (ISO)، والتحول الرقمي، والاستشارات الاستراتيجية في المملكة العربية السعودية ومصر."
    : "Roaia Business Solutions is a strategic partner specialised in government tender and bid management, Etimad platform management and tender-document (RFP) preparation, alongside finance and investment advisory, ISO certification, digital transformation and strategic consulting across Saudi Arabia and Egypt.";

  const knowsAbout = isAr
    ? [
        "إدارة العروض والمناقصات الحكومية",
        "منصة اعتماد",
        "إعداد كراسات الشروط",
        "التمويل والاستثمار",
        "تأهيل الأيزو ISO",
        "التحول الرقمي",
        "الاستشارات الاستراتيجية",
      ]
    : [
        "Government tender and bid management",
        "Etimad platform management",
        "RFP and tender-document preparation",
        "Finance and investment advisory",
        "ISO certification",
        "Digital transformation",
        "Strategic consulting",
      ];

  const address = {
    "@type": "PostalAddress",
    addressLocality: isAr ? "الرياض" : "Riyadh",
    addressRegion: isAr ? "منطقة الرياض" : "Riyadh Province",
    addressCountry: "SA",
  };

  const areaServed = [
    { "@type": "Country", name: isAr ? "المملكة العربية السعودية" : "Saudi Arabia" },
    { "@type": "Country", name: isAr ? "جمهورية مصر العربية" : "Egypt" },
  ];

  const offerCatalog = {
    "@type": "OfferCatalog",
    name: isAr ? "خدمات رؤية" : "Roaia Services",
    itemListElement: serviceDetails.map((s) => {
      const c = pick(s, locale);
      return {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: c.title,
          description: c.tagline,
          url: `${SITE_URL}/${locale}/services/${s.slug}`,
        },
      };
    }),
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: orgName,
        alternateName: ["Roaia", "رؤية"],
        url: `${SITE_URL}/${locale}`,
        logo: { "@type": "ImageObject", url: ORG_LOGO_URL, width: 1024, height: 540, caption: orgName },
        image: OG_IMAGE_URL,
        description,
        slogan: isAr
          ? "الشريك الاستراتيجي للنمو المستدام"
          : "Your strategic partner for sustainable growth",
        email: ORG_EMAIL,
        telephone: ORG_PHONE,
        knowsAbout,
        knowsLanguage: ["ar", "en"],
        address,
        areaServed,
        sameAs: SOCIAL_SAME_AS,
        contactPoint: {
          "@type": "ContactPoint",
          telephone: ORG_PHONE,
          email: ORG_EMAIL,
          contactType: "sales",
          areaServed: ORG_AREA,
          availableLanguage: ["Arabic", "English"],
        },
      },
      {
        "@type": "WebSite",
        "@id": siteId,
        url: SITE_URL,
        name: orgName,
        description,
        inLanguage: isAr ? "ar" : "en",
        publisher: { "@id": orgId },
      },
      {
        "@type": "ProfessionalService",
        "@id": businessId,
        name: orgName,
        url: `${SITE_URL}/${locale}`,
        image: OG_IMAGE_URL,
        logo: ORG_LOGO_URL,
        description,
        telephone: ORG_PHONE,
        email: ORG_EMAIL,
        priceRange: "$$$",
        currenciesAccepted: "SAR, EGP, USD",
        address,
        areaServed,
        knowsLanguage: ["ar", "en"],
        parentOrganization: { "@id": orgId },
        hasOfferCatalog: offerCatalog,
        sameAs: SOCIAL_SAME_AS,
      },
    ],
  };
}

/** Service structured data for a service detail page. */
export function serviceJsonLd({
  locale,
  name,
  description,
  slug,
}: {
  locale: Locale;
  name: string;
  description: string;
  slug: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType: name,
    url: `${SITE_URL}/${locale}/services/${slug}`,
    provider: {
      "@type": "Organization",
      name: locale === "ar" ? "رؤية للحلول الأعمال" : "Roaia Business Solutions",
      url: `${SITE_URL}/${locale}`,
    },
    areaServed: ["SA", "EG"],
  };
}

/** Article structured data for a blog post. */
export function articleJsonLd({
  locale,
  title,
  description,
  slug,
  image,
  date,
}: {
  locale: Locale;
  title: string;
  description: string;
  slug: string;
  image: string;
  date: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    image: [image],
    datePublished: date,
    dateModified: date,
    url: `${SITE_URL}/${locale}/blog/${slug}`,
    author: { "@type": "Organization", name: SITE_NAME },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: { "@type": "ImageObject", url: ORG_LOGO_URL },
    },
  };
}

/** BreadcrumbList structured data. */
export function breadcrumbJsonLd(
  items: { name: string; path: string }[],
  locale: Locale,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}/${locale}${it.path}`,
    })),
  };
}

/** FAQPage structured data from a list of question/answer pairs. */
export function faqPageJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** Helper to render a JSON-LD <script> tag's content. */
export function jsonLdScript(data: object): string {
  return JSON.stringify(data);
}
