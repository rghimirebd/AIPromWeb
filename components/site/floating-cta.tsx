import Link from "next/link";
import { CalendarDays, MessageCircleMore } from "lucide-react";

import { brand } from "@/lib/site-data";

export function FloatingCta() {
  return (
    <>
      <Link
        href={brand.whatsappLink}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-24 right-4 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-cta-gradient shadow-glow transition hover:scale-105 sm:bottom-6 sm:right-6"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircleMore className="h-6 w-6 text-white" />
      </Link>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#0f0f0f]/95 p-3 backdrop-blur lg:hidden">
        <div className="container-shell flex gap-3 px-0">
          <a
            href={brand.strategyCallLink}
            className="cta-primary flex-1 px-4 py-3 text-xs"
          >
            <CalendarDays className="mr-2 h-4 w-4" />
            Book Free Strategy Call
          </a>
          <Link
            href={brand.whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="cta-secondary flex-1 px-4 py-3 text-xs"
          >
            WhatsApp Now
          </Link>
        </div>
      </div>
    </>
  );
}
