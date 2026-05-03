import Image from "next/image";
import {
  Check,
  CheckCircle2,
  ChevronRight,
  CircleDashed,
  MessageSquareText,
  Minus,
  Paintbrush2,
  Plus,
  SearchCheck,
  Settings2,
  Target,
  Users,
  X,
} from "lucide-react";

import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionShell } from "@/components/ui/section-shell";
import {
  benefits,
  bonuses,
  caseStudies,
  objections,
  problemPoints,
  proofStats,
  services,
  solutionPoints,
  steps,
  testimonials,
  timeline,
} from "@/lib/site-data";
import frustratedBusinessOwner from "@/additional_images/Frustrated_buiness_owner.png";
import { LeadGrowthForm } from "@/components/site/lead-growth-form";

export function HookSection() {
  return (
    <SectionShell>
      <Reveal className="glass-panel mx-auto max-w-4xl p-8 text-center sm:p-12">
        <p className="text-2xl font-medium leading-relaxed text-white sm:text-3xl">
          You post regularly...
          <br />
          You boost posts sometimes...
          <br />
          <br />
          But still--
          <br />
          No consistent inquiries
          <br />
          No real sales growth
          <br />
          Just random results
          <br />
          <br />
          What am I doing wrong?
        </p>
      </Reveal>
    </SectionShell>
  );
}

export function ProblemSolutionSection() {
  const solutionIcons = [X, X, CheckCircle2];

  return (
    <SectionShell className="pt-8">
      <div className="grid gap-8 lg:grid-cols-2">
        <Reveal className="glass-panel p-8">
          <SectionHeading
            eyebrow="The problem"
            title="Marketing frustration gets expensive when there is no system."
            description="Most businesses do not have a visibility problem alone. They have a strategy problem, a conversion problem, and a follow-up problem happening at the same time."
          />
          <div className="mt-8 grid gap-4">
            {problemPoints.map((item) => (
              <div
                key={item}
                className="rounded-3xl border border-white/10 bg-black/20 px-5 py-4 text-slate-200"
              >
                {item}
              </div>
            ))}
          </div>
        </Reveal>

        <div className="space-y-8">
          <Reveal delay={0.1} className="glass-panel overflow-hidden">
            <div className="relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3]">
              <Image
                src={frustratedBusinessOwner}
                alt="Frustrated business owner in a mobile shop looking at poor marketing results"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 50vw, 100vw"
                priority
              />
            </div>
          </Reveal>

          <Reveal delay={0.14} className="glass-panel p-8">
            <SectionHeading
              eyebrow="The solution"
              title="The Customer Growth System for Nepali Businesses"
              description="This is not just posting. It is not just ads. It is a complete system to generate leads and customers with a clearer path from attention to sales."
            />
            <div className="mt-8 grid gap-4">
              {solutionPoints.map((item, index) => {
                const Icon = solutionIcons[index] ?? ChevronRight;

                return (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-3xl border border-primary/15 bg-primary/10 px-5 py-4 text-slate-100"
                  >
                    <Icon
                      className={`h-5 w-5 ${
                        index < 2 ? "text-rose-300" : "text-primary"
                      }`}
                    />
                    {item}
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </SectionShell>
  );
}

export function StepsSection() {
  return (
    <SectionShell id="how-it-works">
      <SectionHeading
        eyebrow="How it works"
        title="A simple 4-step path from random marketing to a clearer customer pipeline."
        description="Every step is designed to reduce wasted spend, sharpen your message, and help your business attract better leads."
        align="center"
      />

      <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {steps.map((step, index) => {
          const Icon = step.icon;

          return (
            <Reveal key={step.title} delay={index * 0.08}>
              <article className="glass-panel h-full p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <div className="mt-6 space-y-3">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
                    Step {index + 1}
                  </p>
                  <h3 className="text-xl font-semibold text-white">{step.title}</h3>
                  <p className="text-sm leading-7 text-slate-300">{step.description}</p>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </SectionShell>
  );
}

export function BenefitsServicesSection() {
  const serviceIcons: Record<string, typeof SearchCheck> = {
    "Customer research": SearchCheck,
    "Ad creatives": Paintbrush2,
    Copywriting: MessageSquareText,
    "Meta ads setup": Target,
    "Campaign optimization": Settings2,
    "Lead handling guidance": Users,
  };

  return (
    <SectionShell id="services" className="pt-8">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal className="glass-panel p-8">
          <SectionHeading
            eyebrow="Benefits"
            title="What changes when marketing becomes intentional"
            description="The result is a stronger foundation for sales, a better use of budget, and fewer confusing decisions."
          />
          <div className="mt-8 grid gap-4">
            {benefits.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-3xl border border-white/10 bg-white/5 px-5 py-4 text-base text-slate-100"
              >
                <Check className="h-5 w-5 text-primary" />
                {item}
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="glass-panel p-8">
          <SectionHeading
            eyebrow="What's included"
            title="Execution support designed to move from strategy into action"
            description="Each engagement focuses on the assets, decisions, and campaign improvements that most affect lead quality."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {services.map((service) => {
              const Icon = serviceIcons[service] ?? CheckCircle2;

              return (
                <div
                  key={service}
                  className="flex items-center gap-3 rounded-3xl border border-white/10 bg-black/20 px-5 py-4 text-slate-100"
                >
                  <Icon className="h-5 w-5 text-primary" />
                  {service}
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </SectionShell>
  );
}

export function BonusesProofSection() {
  return (
    <SectionShell id="proof">
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal className="glass-panel p-8">
          <SectionHeading
            eyebrow="Bonuses"
            title="Extras that help you move faster after launch"
            description="These support pieces help reduce decision fatigue and make your sales process easier to run."
          />
          <div className="mt-8 grid gap-4">
            {bonuses.map(({ label, icon: Icon }) => (
              <div
                key={label}
                className="flex items-center justify-between gap-3 rounded-3xl border border-secondary/20 bg-secondary/10 px-5 py-4"
              >
                <div className="flex items-center gap-3">
                  <Icon className="h-5 w-5 text-secondary" />
                  <span className="text-slate-100">{label}</span>
                </div>
                <span className="rounded-full border border-secondary/30 px-3 py-1 text-xs uppercase tracking-[0.18em] text-white">
                  Bonus
                </span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="glass-panel p-8">
          <SectionHeading
            eyebrow="Social proof"
            title="Trust-building placeholders ready for your real performance data"
            description="The layout is designed to support real client wins, recognizable brands, and clear business outcomes as soon as you are ready to add them."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {proofStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-3xl border border-white/10 bg-black/20 p-5"
              >
                <p className="text-3xl font-semibold text-white">{stat.value}</p>
                <p className="mt-2 text-sm leading-6 text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {["Client Logo", "Client Logo", "Client Logo"].map((logo, index) => (
              <div
                key={`${logo}-${index}`}
                className="flex min-h-24 items-center justify-center rounded-3xl border border-dashed border-white/15 bg-white/[0.03] text-sm uppercase tracking-[0.2em] text-slate-500"
              >
                {logo}
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-4 xl:grid-cols-3">
            {caseStudies.map((study) => (
              <article
                key={study.title}
                className="rounded-3xl border border-white/10 bg-white/[0.04] p-5"
              >
                <h3 className="text-lg font-semibold text-white">{study.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{study.summary}</p>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </SectionShell>
  );
}

export function TestimonialsSection() {
  return (
    <SectionShell id="testimonials">
      <SectionHeading
        eyebrow="Testimonials"
        title="Placeholder social proof with a local business context"
        description="These can be replaced with real client quotes later without changing the section structure."
        align="center"
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {testimonials.map((testimonial, index) => (
          <Reveal key={testimonial.name} delay={index * 0.08}>
            <article className="glass-panel h-full p-8">
              <p className="text-base leading-8 text-slate-200">"{testimonial.quote}"</p>
              <div className="mt-8">
                <p className="font-semibold text-white">{testimonial.name}</p>
                <p className="text-sm text-slate-400">{testimonial.business}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}

export function ProcessSection() {
  return (
    <SectionShell id="process">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <Reveal>
          <SectionHeading
            eyebrow="Process"
            title="From ad to lead to customer, the journey stays visible."
            description="This timeline makes the value chain easy to understand for cold visitors while reinforcing that the work goes beyond launching an ad."
          />

          <div className="mt-8 space-y-4 rounded-3xl border border-white/10 bg-white/[0.04] p-6">
            {objections.map((objection) => (
              <div key={objection} className="flex items-center gap-3 text-slate-300">
                <CircleDashed className="h-4 w-4 text-primary" />
                <span>{objection}</span>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="relative space-y-6">
          <div className="absolute left-6 top-10 hidden h-[calc(100%-5rem)] w-px bg-gradient-to-b from-primary/60 to-transparent sm:block" />
          {timeline.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal key={item.title} delay={index * 0.08}>
                <article className="glass-panel relative p-6 sm:pl-20">
                  <div className="sm:absolute sm:left-6 sm:top-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/15">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">
                      Stage {index + 1}
                    </p>
                    <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                    <p className="text-sm leading-7 text-slate-300">{item.description}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </SectionShell>
  );
}

export function ObjectionSection() {
  return (
    <SectionShell>
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal>
          <SectionHeading
            eyebrow="Objection handling"
            title="Common concerns deserve a clear answer before you spend more."
            description="This section meets skeptical visitors where they are and keeps the page focused on trust, clarity, and reduced risk."
          />
          <p className="mt-6 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
            If you have tried marketing before and ended up disappointed, that is
            exactly why the system starts with strategy, offer clarity, messaging,
            and conversion thinking instead of just pressing boost again.
          </p>
        </Reveal>

        <div className="grid gap-4">
          {objections.map((objection, index) => (
            <Reveal key={objection} delay={index * 0.08}>
              <article className="glass-panel flex items-start gap-4 p-6">
                <div className="mt-1 flex h-10 w-10 flex-none items-center justify-center rounded-2xl bg-white/10">
                  {index % 2 === 0 ? (
                    <Plus className="h-5 w-5 text-primary" />
                  ) : (
                    <Minus className="h-5 w-5 text-secondary" />
                  )}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">{objection}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-300">
                    {objection === "I tried marketing before" &&
                      "That usually means the work lacked a clear system. This approach is built to remove guesswork and focus on measurable customer actions."}
                    {objection === "What if it doesn't work?" &&
                      "The goal is to validate quickly, learn from real campaign data, and improve from there instead of continuing with blind spending."}
                    {objection === "I don't understand ads" &&
                      "You do not need to become a platform expert. The process is explained in simple business terms so decisions stay clear and practical."}
                    {objection === "Is it expensive?" &&
                      "Expensive is continuing to spend without direction. The system is designed to make budget decisions sharper so money goes where it can actually move the business."}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}

export function FinalCtaSection() {
  return (
    <SectionShell id="contact">
      <Reveal className="mx-auto max-w-4xl">
        <LeadGrowthForm />
      </Reveal>
    </SectionShell>
  );
}
