"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { site } from "@/content/site";
import SectionEyebrow from "./SectionEyebrow";

export default function FAQ() {
  const { faq } = site;
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-[var(--color-cream)] py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionEyebrow>{faq.eyebrow}</SectionEyebrow>
          <h2 className="mt-5 text-balance text-4xl leading-tight text-[var(--color-espresso)] sm:text-5xl lg:text-6xl">
            {faq.headline}
          </h2>
        </motion.div>

        <div className="mt-12 divide-y divide-[var(--color-espresso)]/10 border-y border-[var(--color-espresso)]/10">
          {faq.items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-6 text-left transition hover:text-[var(--color-clay-dark)]"
                >
                  <span className="font-display text-xl text-[var(--color-espresso)] sm:text-2xl">
                    {item.q}
                  </span>
                  <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-[var(--color-espresso)]/20 text-[var(--color-espresso)]">
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pr-12 text-pretty text-lg text-[var(--color-espresso-soft)]">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
