import Image from "next/image";
import Link from "next/link";
import { isLocale, whatsappLink, site, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";
import Reveal from "@/components/Reveal";
import { ArrowIcon, WhatsAppIcon } from "@/components/icons";
import { notFound } from "next/navigation";

export default function HomePage({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale as Locale;
  const dict = getDictionary(locale);

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-screen items-end overflow-hidden">
        <Image
          src="/images/urus-green.jpg"
          alt="Lamborghini Urus"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/30" />
        <div className="shell relative z-10 pb-24 pt-48">
          <Reveal>
            <p className="kicker">{dict.hero.kicker}</p>
          </Reveal>
          <Reveal delay={120}>
            <h1 className="heading-xl mt-6 max-w-3xl">
              {dict.hero.title}
              <br />
              <span className="italic text-paper/90">{dict.hero.titleAccent}</span>
            </h1>
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-paper/70 md:text-lg">
              {dict.hero.subtitle}
            </p>
          </Reveal>
          <Reveal delay={360}>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={whatsappLink(locale)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-solid"
              >
                <WhatsAppIcon className="h-4 w-4" />
                {dict.hero.ctaPrimary}
              </a>
              <Link href={`/${locale}/process`} className="btn-outline">
                {dict.hero.ctaSecondary}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stats strip */}
      <section className="border-y hairline">
        <div className="shell grid grid-cols-2 divide-x divide-paper/10 md:grid-cols-4">
          {dict.hero.stats.map((stat, i) => (
            <div key={i} className="px-4 py-10 text-center md:px-6">
              <p className="font-display text-3xl md:text-4xl">{stat.value}</p>
              <p className="mt-2 text-[0.62rem] uppercase tracking-wide2 text-paper/45">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Pillars */}
      <section className="shell py-24 md:py-32">
        <Reveal>
          <p className="kicker">{dict.pillars.kicker}</p>
          <h2 className="heading-lg mt-4 max-w-2xl">{dict.pillars.title}</h2>
        </Reveal>
        <div className="mt-14 grid gap-px bg-paper/10 sm:grid-cols-2 lg:grid-cols-4">
          {dict.pillars.items.map((item, i) => (
            <Reveal key={i} delay={i * 100} className="bg-ink">
              <div className="flex h-full flex-col gap-4 p-8">
                <span className="font-display text-lg text-paper/30">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-xl">{item.title}</h3>
                <p className="text-sm leading-relaxed text-paper/55">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Showcase */}
      <section className="relative overflow-hidden py-24 md:py-32">
        <div className="absolute inset-0">
          <Image
            src="/images/g63-amg.jpg"
            alt="Mercedes-AMG G63"
            fill
            sizes="100vw"
            className="object-cover object-center opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/40 to-ink" />
        </div>
        <div className="shell relative z-10">
          <Reveal>
            <p className="kicker">{dict.showcase.kicker}</p>
            <h2 className="heading-lg mt-4 max-w-2xl">{dict.showcase.title}</h2>
            <p className="mt-5 max-w-xl leading-relaxed text-paper/65">
              {dict.showcase.text}
            </p>
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {dict.showcase.cards.map((card, i) => (
              <Reveal key={i} delay={i * 120}>
                <div className="card h-full p-8">
                  <h3 className="font-display text-xl">{card.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-paper/55">
                    {card.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={200}>
            <Link
              href={`/${locale}/vehicles`}
              className="btn-outline mt-12 bg-ink/60 backdrop-blur-sm"
            >
              {dict.showcase.cta}
              <ArrowIcon />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Process teaser */}
      <section className="shell py-24 md:py-32">
        <Reveal>
          <p className="kicker">{dict.processTeaser.kicker}</p>
          <h2 className="heading-lg mt-4">{dict.processTeaser.title}</h2>
        </Reveal>
        <ol className="mt-14 grid gap-10 md:grid-cols-4">
          {dict.steps.map((step, i) => (
            <Reveal key={i} delay={i * 120}>
              <li className="relative border-t border-paper/20 pt-6">
                <span className="font-display text-4xl text-paper/25">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-display text-lg leading-snug">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-paper/55">
                  {step.text}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
        <Reveal delay={200}>
          <Link href={`/${locale}/process`} className="btn-outline mt-12">
            {dict.processTeaser.cta}
            <ArrowIcon />
          </Link>
        </Reveal>
      </section>

      {/* Founder */}
      <section className="border-y hairline">
        <div className="shell grid items-center gap-12 py-24 md:grid-cols-2 md:py-32">
          <Reveal>
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <Image
                src="/images/adam-bello.jpg"
                alt={site.owner}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={150}>
            <p className="kicker">{dict.homeAbout.kicker}</p>
            <h2 className="heading-lg mt-4">{dict.homeAbout.title}</h2>
            <p className="mt-6 leading-relaxed text-paper/65">
              {dict.homeAbout.text}
            </p>
            <Link href={`/${locale}/about`} className="btn-outline mt-10">
              {dict.homeAbout.cta}
              <ArrowIcon />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Final CTA */}
      <section className="shell py-24 text-center md:py-32">
        <Reveal>
          <h2 className="heading-lg mx-auto max-w-2xl">{dict.finalCta.title}</h2>
          <p className="mx-auto mt-5 max-w-md leading-relaxed text-paper/60">
            {dict.finalCta.text}
          </p>
          <div className="mt-10 flex flex-col items-center gap-5">
            <a
              href={whatsappLink(locale)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-solid"
            >
              <WhatsAppIcon className="h-4 w-4" />
              {dict.finalCta.button}
            </a>
            <a
              href={`tel:${site.phoneE164}`}
              className="text-sm text-paper/55 underline-offset-4 transition-colors hover:text-paper hover:underline"
            >
              {dict.finalCta.call} {site.phoneDisplay}
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
