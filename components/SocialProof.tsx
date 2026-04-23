"use client";

import { motion } from "framer-motion";
import { site } from "@/content/site";
import SectionEyebrow from "./SectionEyebrow";

export default function SocialProof({ signupCount }: { signupCount: number }) {
  const { proof } = site;
  const showCount = signupCount >= 100;
  return (
    <section className="bg-[var(--color-bone)] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <SectionEyebrow>{proof.eyebrow}</SectionEyebrow>
          <h2 className="mt-5 text-balance text-4xl leading-tight text-[var(--color-espresso)] sm:text-5xl lg:text-6xl">
            {proof.headline}
          </h2>
        </motion.div>

        {showCount && (
          <div className="mt-10 flex items-baseline gap-4">
            <span className="font-display text-6xl text-[var(--color-espresso)] sm:text-7xl">
              {signupCount.toLocaleString()}
            </span>
            <span className="text-sm uppercase tracking-[0.2em] text-[var(--color-espresso)]/60">
              {proof.signupCountPrefix} · {proof.signupCountSuffix}
            </span>
          </div>
        )}

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {proof.quotes.map((q, i) => (
            <motion.figure
              key={q.attr}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex flex-col rounded-3xl bg-[var(--color-cream)] p-7 shadow-sm ring-1 ring-[var(--color-espresso)]/5"
            >
              <div className="font-display text-3xl leading-none text-[var(--color-clay-dark)]">
                &ldquo;
              </div>
              <blockquote className="mt-3 flex-1 text-lg leading-relaxed text-[var(--color-espresso)]">
                {q.quote}
              </blockquote>
              <figcaption className="mt-5 text-sm text-[var(--color-espresso)]/60">
                {q.attr}
              </figcaption>
            </motion.figure>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 border-t border-[var(--color-espresso)]/10 pt-10"
        >
          <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-espresso)]/60">
            {proof.science.eyebrow}
          </p>
          <dl className="mt-6 grid gap-6 md:grid-cols-3">
            {proof.science.items.map((item) => (
              <div key={item.source} className="flex flex-col gap-3">
                <dt className="text-base leading-relaxed text-[var(--color-espresso)]">
                  {item.claim}
                </dt>
                <dd className="text-xs leading-relaxed text-[var(--color-espresso)]/55">
                  {item.source}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-xs italic text-[var(--color-espresso)]/45">
            {proof.science.footnote}
          </p>
        </motion.div>

        <p className="mt-10 text-sm italic text-[var(--color-espresso)]/50">{proof.pressNote}</p>
      </div>
    </section>
  );
}
