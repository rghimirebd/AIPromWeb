import Link from "next/link";

import { brand, navItems } from "@/lib/site-data";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0f0f0f]/80 backdrop-blur-xl">
      <div className="container-shell flex h-20 items-center justify-between gap-4">
        <Link href="#top" className="min-w-0">
          <div className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-300">
            Rabindra
          </div>
          <div className="truncate text-sm text-slate-400">{brand.title}</div>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-slate-300 transition hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href={brand.strategyCallLink}
          className="cta-primary px-5 py-2.5 text-xs sm:text-sm"
        >
          Book Free Strategy Call
        </Link>
      </div>
    </header>
  );
}
