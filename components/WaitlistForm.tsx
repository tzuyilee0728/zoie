"use client";

import { useState, useTransition } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Copy, Loader2 } from "lucide-react";
import { joinWaitlist, type WaitlistResult } from "@/app/actions/waitlist";
import { site } from "@/content/site";

type Props = {
  referredBy?: string | null;
  source?: string;
  variant?: "hero" | "inline";
  onJoined?: (result: Extract<WaitlistResult, { ok: true }>) => void;
};

export default function WaitlistForm({
  referredBy = null,
  source = "landing",
  variant = "hero",
  onJoined,
}: Props) {
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [result, setResult] = useState<WaitlistResult | null>(null);
  const [pending, startTransition] = useTransition();
  const [copied, setCopied] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      const res = await joinWaitlist({ email, referredBy, source, company });
      setResult(res);
      if (res.ok && onJoined) onJoined(res);
    });
  };

  const origin = typeof window !== "undefined" ? window.location.origin : "";
  const shareLink = result && result.ok ? `${origin}/r/${result.referralCode}` : "";

  const copyShare = async () => {
    if (!shareLink) return;
    await navigator.clipboard.writeText(shareLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (result && result.ok) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="w-full max-w-md"
      >
        <div className="rounded-xl bg-[var(--color-espresso)] p-6 text-[var(--color-cream)]">
          <div className="mb-3 flex items-center gap-2 text-sm font-medium text-[var(--color-sage-soft)]">
            <Check className="h-4 w-4" />
            {result.alreadyJoined ? site.form.successDup : site.form.successNew}
          </div>
          <div className="mb-1 font-display text-3xl">#{result.position}</div>
          <p className="mb-5 text-sm text-[var(--color-bone)]/80">
            {site.form.successBody}
          </p>
          <div className="flex items-stretch gap-2">
            <input
              readOnly
              value={shareLink}
              className="flex-1 rounded-md bg-[var(--color-cream)]/10 px-3 py-2 text-sm text-[var(--color-cream)] ring-1 ring-[var(--color-cream)]/20 focus:outline-none"
              aria-label="Your share link"
            />
            <button
              type="button"
              onClick={copyShare}
              className="flex items-center gap-1.5 rounded-md bg-[var(--color-cream)] px-3 py-2 text-sm font-medium text-[var(--color-espresso)] transition hover:bg-[var(--color-bone)]"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  const heroSizing = variant === "hero";

  return (
    <form onSubmit={onSubmit} className="w-full max-w-md" noValidate>
      <div
        className={`flex flex-col gap-2 sm:flex-row sm:items-stretch ${
          heroSizing ? "" : ""
        }`}
      >
        {/* Honeypot */}
        <input
          type="text"
          name="company"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="pointer-events-none absolute left-[-9999px] h-0 w-0 opacity-0"
        />

        <label htmlFor={`email-${variant}`} className="sr-only">
          Email address
        </label>
        <input
          id={`email-${variant}`}
          type="email"
          required
          inputMode="email"
          autoComplete="email"
          placeholder={site.form.emailPlaceholder}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={`flex-1 rounded-full border border-[var(--color-espresso)]/15 bg-[var(--color-cream)] px-5 text-base text-[var(--color-ink)] placeholder:text-[var(--color-espresso)]/40 focus:border-[var(--color-espresso)] focus:outline-none focus:ring-2 focus:ring-[var(--color-espresso)]/15 ${
            heroSizing ? "py-4" : "py-3"
          }`}
        />
        <button
          type="submit"
          disabled={pending}
          className={`group inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-espresso)] font-medium text-[var(--color-cream)] transition hover:bg-[var(--color-ink)] disabled:opacity-60 ${
            heroSizing ? "px-7 py-4 text-base" : "px-6 py-3 text-sm"
          }`}
        >
          {pending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> {site.form.pending}
            </>
          ) : (
            site.form.cta
          )}
        </button>
      </div>

      <AnimatePresence>
        {result && !result.ok && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-3 text-sm text-[var(--color-espresso)]"
          >
            {result.error}
          </motion.p>
        )}
      </AnimatePresence>

      <p className="mt-3 text-xs text-[var(--color-espresso)]/60">
        {site.form.consent}
      </p>
    </form>
  );
}
