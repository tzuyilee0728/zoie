"use client";

import { motion } from "framer-motion";
import { site } from "@/content/site";
import SectionEyebrow from "./SectionEyebrow";

export default function TwoHatProblem() {
  const { problem } = site;
  return (
    <section className="relative bg-[var(--color-cream)] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <SectionEyebrow>{problem.eyebrow}</SectionEyebrow>
          <h2 className="mt-5 text-balance text-4xl leading-tight text-[var(--color-espresso)] sm:text-5xl lg:text-6xl">
            {problem.headline}
          </h2>
          <p className="mt-6 max-w-2xl text-pretty text-lg text-[var(--color-espresso-soft)]">
            {problem.body}
          </p>
        </motion.div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {problem.bullets.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-2xl border border-[var(--color-espresso)]/10 bg-[var(--color-bone)] p-8"
            >
              <div className="font-display text-5xl text-[var(--color-clay-dark)]">
                0{i + 1}
              </div>
              <div className="mt-6 text-xs font-medium uppercase tracking-[0.2em] text-[var(--color-espresso)]/60">
                {item.label}
              </div>
              <div className="mt-2 text-lg text-[var(--color-espresso)]">{item.text}</div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative aspect-[5/4] overflow-hidden rounded-3xl bg-gradient-to-br from-[var(--color-bone)] to-[var(--color-clay)]/40"
          >
            <div className="absolute inset-0 flex items-end p-6">
              <span className="rounded-full bg-[var(--color-cream)] px-3 py-1 text-xs font-medium uppercase tracking-wider text-[var(--color-espresso)]">
                {problem.photoSun}
              </span>
            </div>
            <div className="absolute right-6 top-6 rounded-lg bg-[var(--color-espresso)] px-2 py-1 text-[10px] font-medium uppercase tracking-widest text-[var(--color-cream)]">
              {problem.photoBadge}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative aspect-[5/4] overflow-hidden rounded-3xl bg-gradient-to-br from-[var(--color-sage-soft)] to-[var(--color-espresso)]/40"
          >
            <div className="absolute inset-0 flex items-end p-6">
              <span className="rounded-full bg-[var(--color-cream)] px-3 py-1 text-xs font-medium uppercase tracking-wider text-[var(--color-espresso)]">
                {problem.photoSauna}
              </span>
            </div>
            <div className="absolute right-6 top-6 rounded-lg bg-[var(--color-espresso)] px-2 py-1 text-[10px] font-medium uppercase tracking-widest text-[var(--color-cream)]">
              {problem.photoBadge}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
