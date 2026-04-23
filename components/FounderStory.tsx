"use client";

import { motion } from "framer-motion";
import { site } from "@/content/site";
import SectionEyebrow from "./SectionEyebrow";

export default function FounderStory() {
  const { founder } = site;
  return (
    <section className="relative overflow-hidden bg-[var(--color-espresso)] py-24 text-[var(--color-cream)] sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:px-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-gradient-to-br from-[var(--color-clay)] via-[var(--color-clay-dark)] to-[var(--color-espresso-soft)]">
            <div className="absolute inset-0 grain" />
            <div className="absolute left-6 top-6 rounded-full bg-[var(--color-cream)]/10 px-3 py-1 text-[10px] font-medium uppercase tracking-widest backdrop-blur">
              {founder.photoBadge}
            </div>
          </div>
          <div className="absolute -right-4 bottom-6 rounded-full bg-[var(--color-cream)] px-4 py-2 text-xs font-medium uppercase tracking-wider text-[var(--color-espresso)] shadow-xl">
            {founder.photoFlag}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="flex flex-col justify-center"
        >
          <SectionEyebrow>{founder.eyebrow}</SectionEyebrow>
          <h2 className="mt-5 text-balance text-4xl leading-tight sm:text-5xl lg:text-[3.25rem]">
            {founder.headline}
          </h2>
          <div className="mt-8 space-y-5 text-lg text-[var(--color-bone)]/85">
            {founder.body.map((p, i) => (
              <p key={i} className="text-pretty">
                {p}
              </p>
            ))}
          </div>
          <div className="mt-8 font-display text-xl italic text-[var(--color-sage-soft)]">
            {founder.signature}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
