import { notFound } from "next/navigation";
import { isLocale, whatsappLink, site, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";
import Reveal from "@/components/Reveal";
import {
  FacebookIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "@/components/icons";

export function generateMetadata({ params }: { params: { locale: string } }) {
  return { title: "Contact" };
}

export default function ContactPage({
  params,
}: {
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale as Locale;
  const dict = getDictionary(locale);
  const page = dict.contactPage;

  return (
    <>
      <section className="shell pb-16 pt-40">
        <Reveal>
          <p className="kicker">{page.kicker}</p>
          <h1 className="heading-xl mt-4 max-w-3xl">{page.title}</h1>
          <p className="mt-6 max-w-xl leading-relaxed text-paper/65">
            {page.intro}
          </p>
        </Reveal>
      </section>

      <section className="shell pb-24">
        <div className="grid gap-px bg-paper/10 md:grid-cols-2">
          <Reveal className="bg-ink">
            <div className="flex h-full flex-col items-start gap-4 p-8 md:p-12">
              <WhatsAppIcon className="h-7 w-7 text-paper/70" />
              <h2 className="font-display text-2xl">{page.whatsappTitle}</h2>
              <p className="text-sm leading-relaxed text-paper/55">
                {page.whatsappText}
              </p>
              <p className="font-display text-xl">{site.phoneDisplay}</p>
              <a
                href={whatsappLink(locale)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-solid mt-auto"
              >
                <WhatsAppIcon className="h-4 w-4" />
                {page.whatsappBtn}
              </a>
            </div>
          </Reveal>

          <Reveal delay={100} className="bg-ink">
            <div className="flex h-full flex-col items-start gap-4 p-8 md:p-12">
              <PhoneIcon className="h-7 w-7 text-paper/70" />
              <h2 className="font-display text-2xl">{page.callTitle}</h2>
              <p className="text-sm leading-relaxed text-paper/55">
                {page.callText}
              </p>
              <p className="font-display text-xl">{site.phoneDisplay}</p>
              <a href={`tel:${site.phoneE164}`} className="btn-outline mt-auto">
                <PhoneIcon className="h-4 w-4" />
                {page.callBtn}
              </a>
            </div>
          </Reveal>

          <Reveal delay={150} className="bg-ink">
            <div className="flex h-full flex-col items-start gap-4 p-8 md:p-12">
              <MailIcon className="h-7 w-7 text-paper/70" />
              <h2 className="font-display text-2xl">{page.emailTitle}</h2>
              <p className="text-sm leading-relaxed text-paper/55">
                {page.emailText}
              </p>
              <a
                href={`mailto:${site.email}`}
                className="font-display text-xl underline-offset-4 hover:underline"
              >
                {site.email}
              </a>
            </div>
          </Reveal>

          <Reveal delay={200} className="bg-ink">
            <div className="flex h-full flex-col items-start gap-4 p-8 md:p-12">
              <FacebookIcon className="h-7 w-7 text-paper/70" />
              <h2 className="font-display text-2xl">{page.fbTitle}</h2>
              <p className="text-sm leading-relaxed text-paper/55">{page.fbText}</p>
              <a
                href={site.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline mt-auto"
              >
                <FacebookIcon className="h-4 w-4" />
                {page.fbBtn}
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <div className="mt-12 flex flex-col items-start gap-4 border border-paper/10 p-8 md:flex-row md:items-center md:gap-6 md:p-10">
            <MapPinIcon className="h-8 w-8 shrink-0 text-paper/70" />
            <div>
              <h2 className="font-display text-xl">{page.locationTitle}</h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-paper/55">
                {page.locationText}
              </p>
              <p className="mt-2 text-sm uppercase tracking-wide2 text-paper/45">
                {site.city}
              </p>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
