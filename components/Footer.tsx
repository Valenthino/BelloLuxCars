import Link from "next/link";
import { site, whatsappLink, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";
import { FacebookIcon, MailIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "./icons";

export default function Footer({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const links = [
    { href: `/${locale}`, label: dict.nav.home },
    { href: `/${locale}/vehicles`, label: dict.nav.vehicles },
    { href: `/${locale}/services`, label: dict.nav.services },
    { href: `/${locale}/process`, label: dict.nav.process },
    { href: `/${locale}/about`, label: dict.nav.about },
    { href: `/${locale}/contact`, label: dict.nav.contact },
  ];

  return (
    <footer className="border-t hairline">
      <div className="shell grid gap-12 py-16 md:grid-cols-[2fr_1fr_1.5fr] md:gap-8">
        <div>
          <p className="font-display text-2xl tracking-wide2">
            BELLO <span className="italic">Lux</span> CARS
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-paper/55">
            {dict.footer.tagline}
          </p>
          <div className="mt-6 flex items-center gap-4">
            <a
              href={site.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center border border-paper/15 text-paper/60 transition-colors hover:border-paper hover:text-paper"
            >
              <FacebookIcon className="h-4 w-4" />
            </a>
            <a
              href={whatsappLink(locale)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex h-10 w-10 items-center justify-center border border-paper/15 text-paper/60 transition-colors hover:border-paper hover:text-paper"
            >
              <WhatsAppIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <p className="kicker">{dict.footer.navTitle}</p>
          <ul className="mt-5 space-y-3">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-paper/55 transition-colors hover:text-paper"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="kicker">{dict.footer.contactTitle}</p>
          <ul className="mt-5 space-y-4 text-sm text-paper/55">
            <li>
              <a
                href={whatsappLink(locale)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 transition-colors hover:text-paper"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                {site.phoneDisplay} — {site.owner}
              </a>
            </li>
            <li>
              <a
                href={`tel:${site.phoneE164}`}
                className="flex items-center gap-3 transition-colors hover:text-paper"
              >
                <PhoneIcon className="h-4 w-4 shrink-0" />
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-3 transition-colors hover:text-paper"
              >
                <MailIcon className="h-4 w-4 shrink-0" />
                {site.email}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <MapPinIcon className="h-4 w-4 shrink-0" />
              {site.city}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t hairline">
        <div className="shell flex flex-col items-center justify-between gap-2 py-6 text-[0.65rem] uppercase tracking-wide2 text-paper/35 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name}. {dict.footer.rights}
          </p>
          <p>USA → Cotonou · Lomé → Niamey</p>
        </div>
      </div>
    </footer>
  );
}
