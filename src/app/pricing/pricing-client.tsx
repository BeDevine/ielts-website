"use client";

import Link from "next/link";
import CurrencySelector, { useCurrency } from "./currency-selector";

const packages = [
  {
    name: "Single session",
    gbpPrice: 39,
    unitGbp: null,
    unitLabel: "per 50-minute session",
    description: "For a diagnostic, a focused skill review, or ongoing flexible booking.",
    features: ["50 minutes, individuals or groups", "Full written feedback after each session", "Book as you go"],
  },
  {
    name: "5-session package",
    gbpPrice: 185,
    unitGbp: 37,
    unitLabel: "per session",
    description: "A short, focused block — ideal for a specific skill gap or a near-term test date.",
    features: ["Everything in Single session", "Personalised study plan", "Priority scheduling"],
    highlighted: false,
  },
  {
    name: "10-session package",
    gbpPrice: 350,
    unitGbp: 35,
    unitLabel: "per session",
    description: "The standard programme for moving up a full band, start to finish.",
    features: ["Everything in 5-session", "Full diagnostic + progress reviews", "Direct message access between sessions"],
    highlighted: true,
  },
  {
    name: "20-session package",
    gbpPrice: 640,
    unitGbp: 32,
    unitLabel: "per session",
    description: "For an ambitious target band, a tight deadline, or sustained, intensive coaching.",
    features: ["Everything in 10-session", "Mock test with full band breakdown", "Flexible rescheduling"],
    highlighted: false,
  },
];

const audiences = [
  {
    name: "Individual coaching",
    description: "One-to-one, at the standard hourly rate, booked as you go or as a package.",
  },
  {
    name: "Intensive IELTS preparation",
    description: "The same rate, booked in a concentrated block ahead of a fixed test date.",
  },
  {
    name: "Executive & professional coaching",
    description: "The same rate, scheduled around a demanding calendar.",
  },
  {
    name: "Corporate programmes",
    description: "The same rate per session, however many of your team join — invoicing arranged directly.",
  },
  {
    name: "Government & institutional programmes",
    description: "The same rate, with reporting and procurement-friendly invoicing on request.",
  },
];

export default function PricingClient() {
  const { currency, setCurrency, convert } = useCurrency();

  return (
    <>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-ink/50">
          Prices shown in your selected currency are approximate. Billing is in GBP.
        </p>
        <CurrencySelector currency={currency} onChange={setCurrency} />
      </div>

      <div className="mt-6 max-w-2xl rounded-xl border border-brass/30 bg-brass/5 px-5 py-4">
        <span className="font-mono text-xs uppercase tracking-wide text-brass">
          Per session, not per person
        </span>
        <p className="mt-2 text-sm leading-relaxed text-ink/75">
          You're booking my time, not a seat. Come on your own or bring colleagues, friends
          or family at no extra cost. Just bear in mind that the more people in the session,
          the less individual attention each person gets.
        </p>
      </div>

      <a href="/free-class" className="mt-4 block max-w-2xl rounded-xl border border-line bg-mist px-5 py-4 text-sm text-ink/80 hover:border-brass">
        <span className="font-mono text-xs uppercase tracking-wide text-brass">Free class</span>
        <span className="ml-2">Share TRIELTS with a friend and get a free 50-minute class →</span>
      </a>

      <div className="mt-8 grid gap-6 md:grid-cols-4">
        {packages.map((pkg) =>
          pkg.highlighted ? (
            <div key={pkg.name} className="rounded-2xl border border-line bg-brass/10 p-6 shadow-sm">
              <span className="font-mono text-[10px] uppercase tracking-wide text-brass">
                Most popular
              </span>
              <h2 className="mt-2 font-display text-lg text-ink">{pkg.name}</h2>
              <p className="mt-4 font-display text-3xl text-ink">{convert(pkg.gbpPrice)}</p>
              <p className="mt-1 font-mono text-xs text-ink/50">
                {pkg.unitGbp ? `${convert(pkg.unitGbp)} ${pkg.unitLabel}` : pkg.unitLabel}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-ink/65">{pkg.description}</p>
              <ul className="mt-5 space-y-2 text-sm text-ink/70">
                {pkg.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <span className="text-brass">—</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div key={pkg.name} className="rounded-2xl border border-line bg-white/50 p-6">
              <h2 className="mt-2 font-display text-lg text-ink">{pkg.name}</h2>
              <p className="mt-4 font-display text-3xl text-ink">{convert(pkg.gbpPrice)}</p>
              <p className="mt-1 font-mono text-xs text-ink/50">
                {pkg.unitGbp ? `${convert(pkg.unitGbp)} ${pkg.unitLabel}` : pkg.unitLabel}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-ink/65">{pkg.description}</p>
              <ul className="mt-5 space-y-2 text-sm text-ink/70">
                {pkg.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <span className="text-brass">—</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          )
        )}
      </div>

      <p className="mt-6 text-sm text-ink/50">
        Payment is arranged directly — bank transfer, card, or invoicing for organisations
        and institutions.
      </p>

      {/* Audience blurbs — same rate, different contexts */}
      <div className="mt-16">
        <h2 className="font-display text-xl text-ink">The same rate, wherever you're coming from</h2>
        <p className="mt-2 max-w-2xl text-sm text-ink/60">
          One hourly rate, one standard of preparation — no matter who's in the room.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {audiences.map((a) => (
            <div key={a.name} className="rounded-xl border border-line bg-white/40 p-5">
              <h3 className="font-display text-base text-ink">{a.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/65">{a.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 rounded-2xl border border-ink bg-ink px-8 py-10 text-paper md:flex md:items-center md:justify-between">
        <div>
          <span className="font-mono text-xs uppercase tracking-wide text-brass">
            Organisations &amp; government
          </span>
          <h2 className="mt-2 font-display text-2xl">Let's talk through the details</h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-paper/70">
            The rate itself doesn't change for organisations — it's the same per-session
            price as everyone else. What's worth a conversation: invoicing and payment
            terms, how to split larger teams across sessions so everyone gets enough
            attention, and any reporting your HR or procurement team needs.
          </p>
        </div>
        <Link
          href="/contact"
          className="mt-6 inline-block rounded-full bg-paper px-6 py-3 text-sm font-medium text-ink hover:-translate-y-0.5 transition-transform md:mt-0 md:ml-8 md:shrink-0"
        >
          Start the conversation
        </Link>
      </div>

      <p className="mt-8 text-sm text-ink/50">
        Packages are valid for 6 months from purchase. Sessions can be rescheduled with 24
        hours' notice at no charge.
      </p>
    </>
  );
}
