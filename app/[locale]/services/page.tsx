import { notFound } from "next/navigation";
import { isLocale, whatsappLink, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";
import Reveal from "@/components/Reveal";
import { WhatsAppIcon } from "@/components/icons";

export function generateMetadata({ params }: { params: { locale: string } }) {
  return { title: "Services" };
}

export default function ServicesPage({
  params,
}: {
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale as Locale;
  const dict = getDictionary(locale);
  const page = dict.servicesPage;

  return (
    <>
      <section className="shell pb-16 pt-40">
        <Reveal>
          <p className="kicker">{page.kicker}</p>
          <h1 className="heading-xl mt-4">{page.title}</h1>
          <p className="mt-6 max-w-2xl leading-relaxed text-paper/65">
            {page.intro}
          </p>
        </Reveal>
      </section>

      <section className="shell pb-24">
        <div className="grid gap-px bg-paper/10 sm:grid-cols-2 lg:grid-cols-3">
          {page.items.map((item, i) => (
            <Reveal key={i} delay={(i % 3) * 100} className="bg-ink">
              <div className="flex h-full flex-col gap-4 p-8 md:p-10">
                <span className="font-display text-lg text-paper/30">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="font-display text-xl">{item.title}</h2>
                <p className="text-sm leading-relaxed text-paper/55">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t hairline">
        <div className="shell py-24 text-center">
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
        </div>
      </section>
    </>
  );
}
