import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { buildMetadata } from "@/lib/seo";
import { BLUR } from "@/lib/images";
import PageHeader from "@/components/sections/PageHeader";
import ContactForm from "@/components/sections/ContactForm";
import { Reveal } from "@/components/ui/Reveal";
import { PhoneIcon, MailIcon, GlobeIcon, MapPinIcon } from "@/components/ui/Icons";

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
    path: "/contact",
    title: `${dict.contact.title} — ${dict.brand.full}`,
    description: dict.contact.lead,
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const typedLocale = locale as Locale;
  const dict = await getDictionary(typedLocale);
  const c = dict.contact;

  const cards = [
    {
      icon: PhoneIcon,
      label: c.phoneLabel,
      value: c.phone,
      href: `tel:${c.phone.replace(/\s/g, "")}`,
      ltr: true,
    },
    {
      icon: MailIcon,
      label: c.emailLabel,
      value: c.email,
      href: `mailto:${c.email}`,
      ltr: true,
    },
    {
      icon: GlobeIcon,
      label: c.websiteLabel,
      value: c.website,
      href: "https://www.roaia.org",
      ltr: true,
    },
  ];

  return (
    <>
      <PageHeader eyebrow={c.eyebrow} title={c.title} lead={c.lead} />

      <section className="bg-cloud py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2">
          {/* Contact details */}
          <div>
            <div className="space-y-4">
              {cards.map((card) => {
                const Icon = card.icon;
                return (
                  <Reveal key={card.label}>
                    <a
                      href={card.href}
                      target={card.href.startsWith("http") ? "_blank" : undefined}
                      rel={card.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="group flex items-center gap-4 rounded-2xl border border-navy-900/8 bg-white p-5 transition-all duration-300 hover:border-gold-500/30 hover:shadow-[0_18px_50px_-30px_rgba(10,20,40,0.4)] cursor-pointer"
                    >
                      <span className="inline-flex h-12 w-12 flex-none items-center justify-center rounded-2xl bg-gradient-to-br from-navy-900 to-navy-700 text-gold-300 transition-colors group-hover:from-gold-500 group-hover:to-gold-600 group-hover:text-navy-950">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-gold-600">
                          {card.label}
                        </p>
                        <p
                          className="font-display text-lg font-bold text-navy-900"
                          dir={card.ltr ? "ltr" : undefined}
                        >
                          {card.value}
                        </p>
                      </div>
                    </a>
                  </Reveal>
                );
              })}
            </div>

            <Reveal delay={0.1}>
              <div className="mt-6 rounded-2xl border border-navy-900/8 bg-white p-5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-600">
                  <MapPinIcon className="h-4 w-4" />
                  {c.marketsLabel}
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {c.markets.map((m) => (
                    <span
                      key={m}
                      className="rounded-full bg-mist px-3.5 py-1.5 text-sm font-medium text-navy-800"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-6 overflow-hidden rounded-2xl border border-navy-900/8 shadow-[0_24px_60px_-40px_rgba(10,20,40,0.5)]">
                <Image
                  src="/brand/reception-desk.jpg"
                  alt={`${dict.brand.full} — ${c.title}`}
                  width={1376}
                  height={768}
                  placeholder="blur"
                  blurDataURL={BLUR}
                  className="h-auto w-full object-cover"
                  sizes="(max-width: 1024px) 100vw, 560px"
                />
              </div>
            </Reveal>
          </div>

          {/* Form */}
          <Reveal delay={0.05}>
            <ContactForm dict={dict} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
