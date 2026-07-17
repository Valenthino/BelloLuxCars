export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export const site = {
  name: "Bello Lux Cars",
  owner: "Adam Bello",
  phoneDisplay: "+1 (501) 697-3704",
  phoneE164: "+15016973704",
  whatsappBase: "https://wa.me/15016973704",
  email: "Barkire70@gmail.com",
  facebook: "https://www.facebook.com/bellocars",
  city: "Niamey, Niger",
};

export function whatsappLink(locale: Locale, message?: string) {
  const text =
    message ??
    (locale === "fr"
      ? "Bonjour Adam, je souhaite importer un véhicule à Niamey avec Bello Lux Cars."
      : "Hello Adam, I would like to import a vehicle to Niamey with Bello Lux Cars.");
  return `${site.whatsappBase}?text=${encodeURIComponent(text)}`;
}
