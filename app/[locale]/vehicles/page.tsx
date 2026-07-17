import Image from "next/image";
import { notFound } from "next/navigation";
import { isLocale, whatsappLink, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";
import Reveal from "@/components/Reveal";
import { WhatsAppIcon } from "@/components/icons";

export function generateMetadata({ params }: { params: { locale: string } }) {
  return { title: params.locale === "en" ? "Vehicles" : "Véhicules" };
}

const images = ["/images/urus-green.jpg", "/images/g63-amg.jpg", "/images/adam-bello.jpg"];

export default function VehiclesPage({
  params,
}: {
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale as Locale;
  const dict = getDictionary(locale);
  const page = dict.vehiclesPage;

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
        <div className="grid gap-10 md:gap-14">
          {page.items.map((item, i) => (
            <Reveal key={i}>
              <article
                className={`grid items-center gap-8 md:grid-cols-2 md:gap-14 ${
                  i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={images[i]}
                    alt={item.title}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
                <div>
                  <p className="kicker">{item.tag}</p>
                  <h2 className="heading-md mt-3">{item.title}</h2>
                  <p className="mt-4 max-w-md leading-relaxed text-paper/60">
                    {item.text}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y hairline py-24">
        <div className="shell">
          <Reveal>
            <p className="kicker">{page.videoTitle}</p>
            <p className="mt-3 max-w-md text-paper/60">{page.videoText}</p>
            <div className="mt-8 overflow-hidden">
              <video
                src="/images/bello-drive.mp4"
                controls
                playsInline
                muted
                autoPlay
                loop
                className="aspect-video w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="shell py-24 text-center">
        <Reveal>
          <h2 className="heading-md mx-auto max-w-xl">{page.note}</h2>
          <a
            href={whatsappLink(locale)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-solid mt-10"
          >
            <WhatsAppIcon className="h-4 w-4" />
            {page.cta}
          </a>
        </Reveal>
      </section>
    </>
  );
}
