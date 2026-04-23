"use client";

import { motion } from "framer-motion";
import { Gift, Scissors, ChevronUp } from "lucide-react";
import { site } from "@/content/site";
import SectionEyebrow from "./SectionEyebrow";

const ICONS = [Gift, Scissors, ChevronUp];

export default function WaitlistPerks() {
  const { perks } = site;
  return (
    <section id="waitlist-perks" className="relative bg-[var(--color-cream)] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div className="max-w-2xl">
            <SectionEyebrow>{perks.eyebrow}</SectionEyebrow>
            <h2 className="mt-5 text-balance text-4xl leading-tight text-[var(--color-espresso)] sm:text-5xl lg:text-6xl">
              {perks.headline}
            </h2>
          </div>
        </motion.div>

        <div
          className={`mt-14 grid gap-5 ${
            perks.items.length === 1
              ? "md:max-w-xl"
              : perks.items.length === 2
              ? "md:grid-cols-2"
              : "md:grid-cols-3"
          }`}
        >
          {perks.items.map((item, i) => {
            const Icon = ICONS[i] ?? Gift;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group relative overflow-hidden rounded-3xl bg-[var(--color-espresso)] p-8 text-[var(--color-cream)]"
              >
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[var(--color-clay)]/20 blur-2xl transition-all group-hover:bg-[var(--color-clay)]/30" />
                <div className="relative">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-cream)]/10">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-6 font-display text-2xl leading-tight">{item.title}</h3>
                  <p className="mt-3 text-[var(--color-bone)]/75">{item.body}</p>
                </div>
                <div className="relative mt-8 font-display text-5xl text-[var(--color-clay)]">
                  0{i + 1}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
