"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { site } from "@/content/site";
import WaitlistForm from "./WaitlistForm";

type Props = { referredBy?: string | null; signupCount: number };

const HIGHLIGHTS: Array<{ token: string; className: string }> = [
  { token: "sauna", className: "not-italic text-[var(--color-clay-dark)]" },
  { token: "beach", className: "not-italic text-[var(--color-sage)]" },
];

function renderHeadline(text: string) {
  const tokens = HIGHLIGHTS.map((h) => h.token).sort((a, b) => b.length - a.length);
  const pattern = new RegExp(`(${tokens.map(escapeRegExp).join("|")})`, "gi");
  const parts = text.split(pattern);
  return parts.map((part, i) => {
    const match = HIGHLIGHTS.find((h) => h.token.toLowerCase() === part.toLowerCase());
    if (match) return <em key={i} className={match.className}>{part}</em>;
    return <span key={i}>{part}</span>;
  });
}

function escapeRegExp(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export default function Hero({ referredBy, signupCount }: Props) {
  const showCount = signupCount >= 100;

  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-bone)] via-[var(--color-cream)] to-[var(--color-sage-soft)]/40" />
        <div className="absolute -top-32 -right-24 h-[520px] w-[520px] rounded-full bg-[var(--color-clay)]/25 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 h-[420px] w-[420px] rounded-full bg-[var(--color-sage)]/25 blur-3xl" />
      </div>

      <div className="grain absolute inset-0 -z-10" aria-hidden />

      <div className="mx-auto flex min-h-[92vh] max-w-6xl flex-col justify-between px-6 pb-16 pt-8 sm:px-8 lg:px-12">
        <nav className="flex items-center justify-between text-sm">
          <Link href="/" className="font-display text-xl tracking-tight text-[var(--color-espresso)]">
            {site.brand.name}
          </Link>
          <a
            href="#waitlist-perks"
            className="rounded-full border border-[var(--color-espresso)]/20 px-4 py-1.5 text-xs font-medium uppercase tracking-wide text-[var(--color-espresso)] transition hover:bg-[var(--color-espresso)] hover:text-[var(--color-cream)]"
          >
            {site.nav.perks}
          </a>
        </nav>

        <div className="grid flex-1 items-center gap-10 py-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--color-espresso)]/15 bg-[var(--color-cream)]/70 px-3 py-1 text-xs font-medium uppercase tracking-wider text-[var(--color-espresso)]/80 backdrop-blur"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-sage)]" />
              {site.hero.eyebrow}
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="mt-6 text-balance text-5xl leading-[1.02] tracking-tight text-[var(--color-espresso)] sm:text-6xl lg:text-[5.25rem]"
            >
              {renderHeadline(site.hero.headline)}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="mt-6 max-w-xl text-pretty text-lg text-[var(--color-espresso-soft)]"
            >
              {site.hero.sublede}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-8"
            >
              <WaitlistForm referredBy={referredBy} source="hero" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-6 flex items-center gap-3 text-sm text-[var(--color-espresso)]/70"
            >
              <span className="flex -space-x-2">
                {[0, 1, 2, 3].map((i) => (
                  <span
                    key={i}
                    className="h-6 w-6 rounded-full border-2 border-[var(--color-cream)] bg-gradient-to-br from-[var(--color-clay)] to-[var(--color-espresso)]"
                  />
                ))}
              </span>
              {showCount
                ? `${signupCount.toLocaleString()} ${site.hero.trustBase}`
                : site.hero.trustFallback}
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative mx-auto aspect-[4/5] w-full max-w-md"
          >
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-[var(--color-clay)] via-[var(--color-clay-dark)] to-[var(--color-espresso)] shadow-[0_40px_80px_-20px_rgba(59,42,34,0.35)]" />
            <div className="absolute inset-4 rounded-[1.6rem] border border-[var(--color-cream)]/20" />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center text-[var(--color-cream)]">
              <div className="h-40 w-40 rounded-full border-4 border-[var(--color-cream)]/25 bg-[var(--color-cream)]/10 backdrop-blur-sm sm:h-56 sm:w-56" />
              <p className="mt-4 text-xs uppercase tracking-[0.3em] text-[var(--color-cream)]/70">
                {site.hero.cardCaption}
              </p>
            </div>
            <div className="absolute -bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[var(--color-cream)] px-4 py-2 text-xs font-medium text-[var(--color-espresso)] shadow-lg">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-sage)] animate-pulse" />
              {site.hero.cardPill}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
