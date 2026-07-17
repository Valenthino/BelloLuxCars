import type { Metadata } from "next";
import { Playfair_Display, Manrope } from "next/font/google";
import { notFound } from "next/navigation";
import { locales, isLocale, site, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import "../globals.css";

const display = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Metadata {
  const isFr = params.locale !== "en";
  return {
    title: {
      default: isFr
        ? "Bello Lux Cars — Véhicules de luxe importés des USA, livrés à Niamey"
        : "Bello Lux Cars — Luxury vehicles imported from the USA, delivered to Niamey",
      template: "%s · Bello Lux Cars",
    },
    description: isFr
      ? "Bello Lux Cars importe des véhicules de luxe et économiques des États-Unis vers Niamey, par conteneur via les ports de Cotonou et Lomé. Plus de 10 ans d'expérience."
      : "Bello Lux Cars imports luxury and economy vehicles from the United States to Niamey, by container through the ports of Cotonou and Lomé. Over 10 years of experience.",
    metadataBase: new URL("https://belloluxcars.com"),
    icons: { icon: "/favicon.svg" },
    openGraph: {
      title: "Bello Lux Cars",
      siteName: site.name,
      images: ["/images/urus-green.jpg"],
      locale: isFr ? "fr_FR" : "en_US",
      type: "website",
    },
  };
}

export default function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) {
    notFound();
  }
  const locale = params.locale as Locale;
  const dict = getDictionary(locale);

  return (
    <html lang={locale} className={`${display.variable} ${sans.variable}`}>
      <body>
        <Header locale={locale} dict={dict} />
        <main>{children}</main>
        <Footer locale={locale} dict={dict} />
        <WhatsAppFloat locale={locale} label={dict.whatsappFloat} />
      </body>
    </html>
  );
}
