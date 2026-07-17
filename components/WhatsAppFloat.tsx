import { whatsappLink, type Locale } from "@/lib/i18n";
import { WhatsAppIcon } from "./icons";

export default function WhatsAppFloat({
  locale,
  label,
}: {
  locale: Locale;
  label: string;
}) {
  return (
    <a
      href={whatsappLink(locale)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_30px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:scale-110"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
