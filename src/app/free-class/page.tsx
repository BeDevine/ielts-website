import type { Metadata } from "next";
import SiteHeader from "@/components/site-header";
import FreeClassClient from "./free-class-client";

export const metadata: Metadata = {
  title: "Share TRIELTS, Get a Free IELTS Class | TRIELTS",
  description: "Share TRIELTS with your friends and get a free 50-minute one-to-one IELTS coaching session.",
};

export default function FreeClassPage() {
  return (
    <main className="min-h-screen bg-paper">
      <SiteHeader />
      <section className="mx-auto max-w-2xl px-6 py-12 md:py-16">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal">Free class</p>
        <h1 className="mt-3 font-display text-2xl text-ink sm:text-3xl md:text-4xl">
          Share TRIELTS, get a free class
        </h1>
        <p className="mt-3 text-ink/65">
          Know someone preparing for IELTS? Share TRIELTS, keep your post up for a week, and get a
          free 50-minute one-to-one coaching session.
        </p>

        <FreeClassClient />

        <div className="mt-12 border-t border-line pt-6 text-xs leading-relaxed text-ink/50">
          <p className="font-medium text-ink/60">The small print</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>One free 50-minute session per person, for new students only.</li>
            <li>Your post needs to stay up for at least 7 days.</li>
            <li>Free classes are limited each month, so booking may take a little time.</li>
            <li>This offer isn&apos;t sponsored or run by any social media platform.</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
