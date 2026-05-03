import { CheckCircle2 } from "lucide-react";

import { CtaGroup } from "@/components/ui/cta-group";
import { Reveal } from "@/components/ui/reveal";
import { heroStats, trustBadges } from "@/lib/site-data";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="absolute inset-0 bg-hero-radial" aria-hidden="true" />
      <div className="container-shell relative grid gap-12 pt-8 pb-16 sm:pt-10 sm:pb-20 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:pt-14 lg:pb-28">
        <Reveal className="space-y-8">
          <span className="pill-label text-[1.35rem] sm:text-[1.55rem]">
            Predictable customer growth for Nepali businesses
          </span>
          <div className="space-y-6">
            <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Get 30-100 Qualified Customers Every Month-Without Wasting Money on
              Boosting Posts
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
              A simple, proven marketing system designed for Nepali business owners
              who are tired of guessing and want predictable sales.
            </p>
          </div>

          <CtaGroup />

          <div className="flex flex-wrap gap-3">
            {trustBadges.map(({ label, icon: Icon }) => (
              <div
                key={label}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200"
              >
                <Icon className="h-4 w-4 text-primary" />
                {label}
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="glass-panel relative overflow-hidden p-6 sm:p-8">
            <div
              className="absolute inset-x-10 top-8 h-24 rounded-full bg-primary/20 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative space-y-8">
              <div className="flex items-center gap-5">
                <div className="flex h-24 w-24 items-center justify-center rounded-[2rem] bg-gradient-to-br from-primary/40 to-secondary/40 text-3xl font-semibold text-white shadow-glow">
                  R
                </div>
                <div>
                  <p className="text-xl font-semibold text-white">Rabindra</p>
                  <p className="text-sm text-slate-400">Digital Marketing Specialist</p>
                </div>
              </div>

              <div className="grid gap-4">
                {heroStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-3xl border border-white/10 bg-black/20 p-4"
                  >
                    <p className="text-lg font-semibold text-white">{stat.value}</p>
                    <p className="mt-1 text-sm leading-6 text-slate-400">{stat.label}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-3xl border border-primary/20 bg-primary/10 p-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 text-primary" />
                  <p className="text-sm leading-7 text-slate-200">
                    Built for business owners who want consistent inquiries, better
                    decision-making, and a marketing system that supports real sales.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
