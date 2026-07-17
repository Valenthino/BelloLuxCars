"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { whatsappLink, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";
import { WhatsAppIcon } from "./icons";

export default function Header({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const links = [
    { href: `/${locale}`, label: dict.nav.home },
    { href: `/${locale}/vehicles`, label: dict.nav.vehicles },
    { href: `/${locale}/services`, label: dict.nav.services },
    { href: `/${locale}/process`, label: dict.nav.process },
    { href: `/${locale}/about`, label: dict.nav.about },
    { href: `/${locale}/contact`, label: dict.nav.contact },
  ];

  const otherLocale: Locale = locale === "fr" ? "en" : "fr";
  const switchedPath = (() => {
    const segments = pathname.split("/");
    segments[1] = otherLocale;
    return segments.join("/") || `/${otherLocale}`;
  })();

  const isActive = (href: string) =>
    href === `/${locale}` ? pathname === href : pathname.startsWith(href);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? "border-b hairline bg-ink/95 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="shell flex h-20 items-center justify-between">
        <Link href={`/${locale}`} className="group flex flex-col leading-none">
          <span className="font-display text-xl tracking-wide2 text-paper md:text-2xl">
            BELLO <span className="italic">Lux</span> CARS
          </span>
          <span className="mt-1 text-[0.55rem] uppercase tracking-luxe text-paper/50">
            USA → Niamey
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-[0.7rem] uppercase tracking-wide2 transition-colors duration-300 ${
                isActive(link.href)
                  ? "text-paper"
                  : "text-paper/55 hover:text-paper"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <Link
            href={switchedPath}
            className="text-[0.7rem] uppercase tracking-wide2 text-paper/55 transition-colors hover:text-paper"
            aria-label={dict.switchLabel}
          >
            {otherLocale.toUpperCase()}
          </Link>
          <a
            href={whatsappLink(locale)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline !px-5 !py-2.5"
          >
            <WhatsAppIcon className="h-4 w-4" />
            {dict.nav.cta}
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
          aria-label="Menu"
          aria-expanded={open}
        >
          <span
            className={`block h-px w-6 bg-paper transition-transform duration-300 ${
              open ? "translate-y-[3.5px] rotate-45" : ""
            }`}
          />
          <span
            className={`block h-px w-6 bg-paper transition-transform duration-300 ${
              open ? "-translate-y-[3.5px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {open && (
        <div className="border-t hairline bg-ink lg:hidden">
          <nav className="shell flex flex-col gap-1 py-6">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`py-3 font-display text-2xl ${
                  isActive(link.href) ? "text-paper" : "text-paper/60"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-4 flex items-center gap-4 border-t hairline pt-6">
              <a
                href={whatsappLink(locale)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-solid flex-1"
              >
                <WhatsAppIcon className="h-4 w-4" />
                {dict.nav.cta}
              </a>
              <Link
                href={switchedPath}
                className="btn-outline !px-5"
                aria-label={dict.switchLabel}
              >
                {otherLocale.toUpperCase()}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
