"use client";

import { useState } from "react";

const SITE_URL = "https://trielts.com";
const SHARE_TEXT =
  "Preparing for IELTS? TRIELTS has free tips, a level check and study resources, plus one-to-one coaching with an experienced teacher. Worth a look: https://trielts.com";

export default function FreeClassClient() {
  const [copied, setCopied] = useState(false);
  const [values, setValues] = useState({ name: "", email: "", whatsapp: "", postLink: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  const encodedText = encodeURIComponent(SHARE_TEXT);
  const encodedUrl = encodeURIComponent(SITE_URL);

  async function copyText() {
    try {
      await navigator.clipboard.writeText(SHARE_TEXT);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  async function shareNative() {
    try {
      if (navigator.share) await navigator.share({ text: SHARE_TEXT });
      else await copyText();
    } catch {
      // share cancelled
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setError(null);
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: values.name,
        email: values.email,
        whatsapp: values.whatsapp,
        testType: "FREE CLASS CLAIM",
        message: `FREE CLASS CLAIM\n\nWhere/link to the post: ${values.postLink}\n\nCheck the post is still up after 7 days, then book their free class.`,
      }),
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error || "Something went wrong. Please try again.");
      setStatus("error");
      return;
    }
    (window as any).gtag?.("event", "generate_lead");
    setStatus("sent");
  }

  const inputClass =
    "mt-1.5 w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-sm outline-none focus:border-brass";
  const labelClass = "block text-xs font-medium uppercase tracking-wide text-ink/60";
  const shareBtn =
    "inline-flex items-center justify-center rounded-full border border-line bg-white px-4 py-2 text-sm text-ink hover:border-brass hover:text-brass transition-colors";

  return (
    <>
      <div className="mt-10">
        <h2 className="font-display text-xl text-ink">1. Share TRIELTS</h2>
        <p className="mt-2 text-sm text-ink/65">
          Post about TRIELTS on LinkedIn, Instagram, your WhatsApp or Zalo status, or a study
          group. Use the message below or write your own.
        </p>
        <div className="mt-4 rounded-xl border border-line bg-mist p-4 text-sm leading-relaxed text-ink/80">
          {SHARE_TEXT}
        </div>
        <div className="mt-4 flex flex-wrap gap-3">
          <button onClick={copyText} className={shareBtn}>
            {copied ? "Copied ✓" : "Copy message"}
          </button>
          <a className={shareBtn} href={`https://wa.me/?text=${encodedText}`} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
          <a
            className={shareBtn}
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <button onClick={shareNative} className={shareBtn}>
            More (Zalo, Instagram…)
          </button>
        </div>
      </div>

      <div className="mt-12">
        <h2 className="font-display text-xl text-ink">2. Claim your free class</h2>
        <p className="mt-2 text-sm text-ink/65">
          Tell me where you posted it. After 7 days I&apos;ll check it&apos;s still there and get in
          touch to book your class.
        </p>

        {status === "sent" ? (
          <div className="mt-5 rounded-2xl border border-line bg-white/60 p-6">
            <h3 className="font-display text-lg text-ink">Thanks - you&apos;re in!</h3>
            <p className="mt-2 text-sm text-ink/65">
              Keep your post up for a week, and I&apos;ll be in touch to book your free class.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Your name</label>
                <input required value={values.name} onChange={(e) => setValues({ ...values, name: e.target.value })} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Your email</label>
                <input required type="email" value={values.email} onChange={(e) => setValues({ ...values, email: e.target.value })} className={inputClass} />
              </div>
            </div>
            <div>
              <label className={labelClass}>
                WhatsApp <span className="normal-case text-ink/40">(optional)</span>
              </label>
              <input value={values.whatsapp} onChange={(e) => setValues({ ...values, whatsapp: e.target.value })} className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Link to your post, or where you posted it</label>
              <input
                required
                value={values.postLink}
                onChange={(e) => setValues({ ...values, postLink: e.target.value })}
                placeholder="e.g. a LinkedIn link, or 'my WhatsApp status'"
                className={inputClass}
              />
            </div>
            {error && <p className="text-sm text-red-600">{error}</p>}
            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper disabled:opacity-60"
            >
              {status === "sending" ? "Sending…" : "Claim my free class"}
            </button>
          </form>
        )}
      </div>
    </>
  );
}
