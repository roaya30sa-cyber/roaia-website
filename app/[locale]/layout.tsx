import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Lexend, Source_Sans_3, IBM_Plex_Sans_Arabic } from "next/font/google";
import "../globals.css";
import { locales, localeMeta, isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { buildMetadata, organizationJsonLd, jsonLdScript } from "@/lib/seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SiteGuide from "@/components/SiteGuide";

const lexend = Lexend({ subsets: ["latin"], variable: "--font-lexend", display: "swap" });
const source = Source_Sans_3({ subsets: ["latin"], variable: "--font-source", display: "swap" });
const plexAr = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-plex-ar",
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0a1428" },
    { media: "(prefers-color-scheme: dark)", color: "#060b18" },
  ],
  colorScheme: "light",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const typedLocale = isLocale(locale) ? locale : "ar";
  const dict = await getDictionary(typedLocale);
  return buildMetadata({
    locale: typedLocale,
    path: "",
    title: dict.meta.title,
    description: dict.meta.description,
  });
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const typedLocale = locale as Locale;
  const dir = localeMeta[typedLocale].dir;
  const dict = await getDictionary(typedLocale);

  return (
    <html
      lang={typedLocale}
      dir={dir}
      className={`${lexend.variable} ${source.variable} ${plexAr.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-cloud text-navy-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdScript(organizationJsonLd(typedLocale)) }}
        />
        <Navbar locale={typedLocale} dict={dict} />
        <main className="flex-1">{children}</main>
        <Footer locale={typedLocale} dict={dict} />
        <SiteGuide locale={typedLocale} guide={dict.guide} />
      </body>
    </html>
  );
}
