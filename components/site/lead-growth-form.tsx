import { brand } from "@/lib/site-data";

const inputClassName =
  "w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-900";

export function LeadGrowthForm() {
  return (
    <section className="rounded-[2rem] bg-white p-6 text-slate-900 shadow-[0_32px_80px_rgba(15,23,42,0.22)] sm:p-8 md:p-10">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Request Your Lead Growth Plan
        </h2>
        <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
          Share a few details about your offer, budget, and sales goal. The next
          step is a tailored growth plan focused on qualified leads.
        </p>
      </div>

      <form
        className="mt-8 grid gap-5"
        action="https://formsubmit.co/rghimire.bd@gmail.com"
        method="POST"
      >
        <input type="hidden" name="_next" value={brand.whatsappLink} />
        <input
          type="hidden"
          name="_subject"
          value="New Lead Growth Plan submission"
        />
        <input type="hidden" name="_captcha" value="false" />

        <div className="grid gap-5 md:grid-cols-2">
          <label className="grid gap-2 text-sm font-medium text-slate-700">
            Name
            <input
              className={inputClassName}
              type="text"
              name="name"
              placeholder="Your full name"
              autoComplete="name"
              required
            />
          </label>

          <label className="grid gap-2 text-sm font-medium text-slate-700">
            Email
            <input
              className={inputClassName}
              type="email"
              name="email"
              placeholder="you@company.com"
              autoComplete="email"
              required
            />
          </label>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <label className="grid gap-2 text-sm font-medium text-slate-700">
            Business
            <input
              className={inputClassName}
              type="text"
              name="business"
              placeholder="Business name"
              autoComplete="organization"
              required
            />
          </label>

          <label className="grid gap-2 text-sm font-medium text-slate-700">
            Monthly Ad Budget
            <input
              className={inputClassName}
              type="text"
              name="budget"
              inputMode="decimal"
              placeholder="Example: $1,500"
              required
            />
          </label>
        </div>

        <label className="grid gap-2 text-sm font-medium text-slate-700">
          What are you trying to sell?
          <textarea
            className={`${inputClassName} min-h-32 resize-y`}
            name="offer"
            placeholder="Share your offer, current challenge, and lead goal."
            required
          />
        </label>

        <button className="cta-primary mt-2 w-full sm:w-auto" type="submit">
          Continue to WhatsApp
        </button>
      </form>
    </section>
  );
}
