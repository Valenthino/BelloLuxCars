import Image from "next/image";
import { notFound } from "next/navigation";
import { isLocale, whatsappLink, site, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";
import Reveal from "@/components/Reveal";
import { WhatsAppIcon } from "@/components/icons";

export function generateMetadata({ params }: { params: { locale: string } }) {
  return { title: params.locale === "en" ? "About" : "À propos" };
}

export default function AboutPage({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale as Locale;
  const dict = getDictionary(locale);
  const page = dict.aboutPage;

  return (
    <>
      <section className="shell pb-16 pt-40">
        <Reveal>
          <p className="kicker">{page.kicker}</p>
          <h1 className="heading-xl mt-4 max-w-3xl">{page.title}</h1>
        </Reveal>
      </section>

      <section className="shell pb-24">
        <div className="grid gap-12 md:grid-cols-[1fr_1.2fr] md:gap-16">
          <Reveal>
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src="/images/adam-bello.jpg"
                alt={site.owner}
                fill
                priority
                sizes="(min-width: 768px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={150}>
            <div className="space-y-6 leading-relaxed text-paper/70">
              <p>{page.p1}</p>
              <p>{page.p2}</p>
              <p>{page.p3}</p>
              <p className="border-l border-paper/30 pl-6 font-display text-2xl italic leading-snug text-paper">
                {page.quote}
              </p>
              <p className="text-sm uppercase tracking-luxe text-paper/45">
                — {site.owner}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y hairline">
        <div className="shell grid gap-px bg-paper/10 py-0 md:grid-cols-3">
          {page.values.map((value, i) => (
            <Reveal key={i} delay={i * 120} className="bg-ink">
              <div className="p-8 md:p-12">
                <h2 className="font-display text-xl">{value.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-paper/55">
                  {value.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="shell py-24 text-center">
        <Reveal>
          <a
            href={whatsappLink(locale)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-solid"
          >
            <WhatsAppIcon className="h-4 w-4" />
            {page.cta}
          </a>
        </Reveal>
      </section>
    </>
  );
}
