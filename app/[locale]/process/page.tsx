import { notFound } from "next/navigation";
import { isLocale, whatsappLink, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";
import Reveal from "@/components/Reveal";
import { WhatsAppIcon } from "@/components/icons";

export function generateMetadata({ params }: { params: { locale: string } }) {
  return { title: params.locale === "en" ? "Process" : "Processus" };
}

export default function ProcessPage({
  params,
}: {
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale as Locale;
  const dict = getDictionary(locale);
  const page = dict.processPage;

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
        <ol className="relative grid gap-12 md:gap-16">
          {dict.steps.map((step, i) => (
            <Reveal key={i}>
              <li className="grid gap-6 border-t border-paper/15 pt-8 md:grid-cols-[8rem_1fr] md:gap-12">
                <span className="font-display text-6xl text-paper/20 md:text-7xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h2 className="heading-md">{step.title}</h2>
                  <p className="mt-4 max-w-2xl leading-relaxed text-paper/60">
                    {step.text}
                  </p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="border-y hairline bg-paper/[0.03]">
        <div className="shell py-20">
          <Reveal>
            <p className="kicker">{page.guarantee.title}</p>
            <p className="mt-5 max-w-3xl font-display text-2xl leading-relaxed md:text-3xl">
              {page.guarantee.text}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="shell py-24">
        <Reveal>
          <h2 className="heading-lg">{page.faqTitle}</h2>
        </Reveal>
        <div className="mt-12 grid gap-px bg-paper/10">
          {page.faq.map((item, i) => (
            <Reveal key={i} className="bg-ink">
              <details className="group p-6 md:p-8">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-lg md:text-xl [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span className="shrink-0 text-2xl font-light text-paper/40 transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 max-w-3xl text-sm leading-relaxed text-paper/60 md:text-base">
                  {item.a}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className="mt-16 text-center">
            <a
              href={whatsappLink(locale)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-solid"
            >
              <WhatsAppIcon className="h-4 w-4" />
              {page.cta}
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
