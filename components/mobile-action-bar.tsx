import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { SITE, whatsappLink } from "@/lib/site";

const WHATSAPP_MESSAGE = "Hi Encore Fitness, I'd like to know more about membership.";

export function MobileActionBar() {
  return (
    <>
      {/* Mobile: fixed bottom bar with the two fastest ways to convert. */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-white/10 bg-ink text-white md:hidden">
        <a
          href={SITE.phoneHref}
          className="flex flex-col items-center justify-center gap-1 py-2.5 text-xs font-medium"
        >
          <Phone className="size-5 text-gold" />
          Call
        </a>
        <a
          href={whatsappLink(WHATSAPP_MESSAGE)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 py-2.5 text-xs font-medium"
        >
          <MessageCircle className="size-5 text-gold" />
          WhatsApp
        </a>
        <Link
          href="/#free-trial"
          className="flex items-center justify-center bg-gold px-2 text-sm font-bold tracking-wide text-gold-foreground uppercase"
        >
          Free Trial
        </Link>
      </div>

      {/* Tablet & desktop: floating WhatsApp button. */}
      <a
        href={whatsappLink(WHATSAPP_MESSAGE)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="fixed right-6 bottom-6 z-40 hidden size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 md:flex"
      >
        <MessageCircle className="size-7" />
      </a>
    </>
  );
}
