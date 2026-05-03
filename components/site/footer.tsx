import Link from "next/link";
import { Instagram, Linkedin, Mail, MapPin, MessageCircle } from "lucide-react";

import { brand, footerLinks } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-12">
      <div className="container-shell grid gap-10 lg:grid-cols-[1fr_auto_auto]">
        <div className="space-y-4">
          <div>
            <p className="text-xl font-semibold text-white">{brand.shortName}</p>
            <p className="text-slate-400">{brand.title}</p>
          </div>
          <p className="max-w-md text-sm leading-7 text-slate-400">
            Helping Nepali business owners get consistent customers using proven
            digital marketing systems.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
            Quick links
          </p>
          <div className="mt-4 flex flex-col gap-3">
            {footerLinks.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm text-slate-300 hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
            Contact
          </p>
          <div className="mt-4 space-y-3 text-sm text-slate-300">
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-primary" />
              <Link href={`mailto:${brand.email}`} className="hover:text-white">
                {brand.email}
              </Link>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="h-4 w-4 text-primary" />
              <span>{brand.location}</span>
            </div>
            <div className="flex items-center gap-4 pt-2">
              <Link
                href={brand.whatsappLink}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="rounded-full border border-white/10 p-2 hover:bg-white/5"
              >
                <MessageCircle className="h-4 w-4" />
              </Link>
              <Link
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="rounded-full border border-white/10 p-2 hover:bg-white/5"
              >
                <Instagram className="h-4 w-4" />
              </Link>
              <Link
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="rounded-full border border-white/10 p-2 hover:bg-white/5"
              >
                <Linkedin className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
