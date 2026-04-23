"use client";

import { motion } from "framer-motion";
import { site } from "@/content/site";
import SectionEyebrow from "./SectionEyebrow";
import WaitlistForm from "./WaitlistForm";

export default function ShareToClimb({ referredBy }: { referredBy?: string | null }) {
  const { share, closing } = site;
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[var(--color-sage-soft)]/40 via-[var(--color-bone)] to-[var(--color-clay)]/30 py-24 sm:py-32">
      <div className="absolute inset-0 grain opacity-60" aria-hidden />
      <div className="relative mx-auto max-w-5xl px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <SectionEyebrow>{share.eyebrow}</SectionEyebrow>
          <h2 className="mt-5 text-balance text-5xl leading-tight text-[var(--color-espresso)] sm:text-6xl lg:text-7xl">
            {closing.headline}
          </h2>
          <p className="mt-6 text-pretty text-lg text-[var(--color-espresso-soft)]">
            {closing.body}
          </p>

          <div className="mt-10 flex justify-center">
            <WaitlistForm referredBy={referredBy} source="closing" variant="hero" />
          </div>

          <p className="mt-6 text-sm text-[var(--color-espresso)]/60">{share.notSignedUp}</p>
        </motion.div>
      </div>
    </section>
  );
}
