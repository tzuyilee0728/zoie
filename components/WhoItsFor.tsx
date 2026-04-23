"use client";

import { motion } from "framer-motion";
import { site } from "@/content/site";
import SectionEyebrow from "./SectionEyebrow";

export default function WhoItsFor() {
  const { whoFor } = site;
  return (
    <section className="bg-[var(--color-cream)] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <SectionEyebrow>{whoFor.eyebrow}</SectionEyebrow>
          <h2 className="mt-5 text-balance text-4xl leading-tight text-[var(--color-espresso)] sm:text-5xl lg:text-6xl">
            {whoFor.headline}
          </h2>
        </motion.div>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2">
          {whoFor.moments.map((moment, i) => (
            <motion.li
              key={moment}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.04 }}
              className="flex items-start gap-4 rounded-2xl bg-[var(--color-bone)] p-6 text-lg text-[var(--color-espresso)] sm:p-7"
            >
              <span
                aria-hidden
                className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[var(--color-clay-dark)]"
              />
              <span className="text-pretty leading-snug">{moment}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
