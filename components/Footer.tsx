import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import Logo from "@/components/ui/Logo";
import { SOCIAL_LINKS } from "@/lib/seo";
import { InstagramIcon, FacebookIcon, TikTokIcon } from "@/components/ui/Icons";

export default function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const base = `/${locale}`;
  const year = new Date().getFullYear();
  const socials = [
    { href: SOCIAL_LINKS.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: SOCIAL_LINKS.facebook, label: "Facebook", Icon: FacebookIcon },
    { href: SOCIAL_LINKS.tiktok, label: "TikTok", Icon: TikTokIcon },
  ];
  const quick = [
    { href: base, label: dict.nav.home },
    { href: `${base}/about`, label: dict.nav.about },
    { href: `${base}/services`, label: dict.nav.services },
    { href: `${base}/sectors`, label: dict.nav.sectors },
    { href: `${base}/stories`, label: dict.nav.stories },
    { href: `${base}/blog`, label: dict.nav.blog },
    { href: `${base}/explore`, label: dict.nav.explore },
    { href: `${base}/contact`, label: dict.nav.contact },
  ];

  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white/80">
      <div className="ring-grid-dark absolute inset-0 opacity-60" aria-hidden />
      <div
        className="pointer-events-none absolute -top-32 start-1/4 h-72 w-72 rounded-full bg-gold-500/15 blur-3xl"
        aria-hidden
      />
      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Logo locale={locale} tone="light" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">{dict.footer.about}</p>
            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-gold-300">
                {locale === "ar" ? "تابعنا" : "Follow us"}
              </p>
              <div className="mt-3 flex items-center gap-2.5">
                {socials.map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/5 text-white/70 transition-colors hover:border-gold-400/50 hover:bg-gold-500/10 hover:text-gold-300 cursor-pointer"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-gold-300">
              {dict.footer.quickLinks}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {quick.map((q) => (
                <li key={q.href}>
                  <Link href={q.href} className="transition-colors hover:text-gold-400 cursor-pointer">
                    {q.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-gold-300">
              {dict.footer.servicesTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {dict.services.items.map((s) => (
                <li key={s.id}>
                  <Link
                    href={`${base}/services/${s.id}`}
                    className="transition-colors hover:text-gold-400 cursor-pointer"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-gold-300">
              {dict.footer.contactTitle}
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={`tel:${dict.contact.phone.replace(/\s/g, "")}`}
                  dir="ltr"
                  className="inline-block transition-colors hover:text-gold-400 cursor-pointer"
                >
                  {dict.contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${dict.contact.email}`}
                  className="transition-colors hover:text-gold-400 cursor-pointer"
                >
                  {dict.contact.email}
                </a>
              </li>
              <li>
                <a
                  href="https://www.roaia.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-gold-400 cursor-pointer"
                >
                  {dict.contact.website}
                </a>
              </li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              {dict.contact.markets.map((m) => (
                <span
                  key={m}
                  className="rounded-full border border-white/12 bg-white/5 px-3 py-1 text-xs text-white/70"
                >
                  {m}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="gold-hairline mt-12 mb-6" />
        <div className="flex flex-col items-center justify-between gap-3 text-xs text-white/45 sm:flex-row">
          <p>
            © {year} {dict.brand.full}. {dict.footer.rights}
          </p>
          <p>{dict.footer.crafted}</p>
        </div>
      </div>
    </footer>
  );
}
