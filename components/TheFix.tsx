"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Flame, RefreshCcw } from "lucide-react";
import { site } from "@/content/site";
import SectionEyebrow from "./SectionEyebrow";

export default function TheFix() {
  const { fix } = site;
  const [side, setSide] = useState<"sun" | "sauna">("sun");

  return (
    <section className="relative overflow-hidden bg-[var(--color-bone)] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <SectionEyebrow>{fix.eyebrow}</SectionEyebrow>
          <h2 className="mt-5 text-balance text-4xl leading-tight text-[var(--color-espresso)] sm:text-5xl lg:text-6xl">
            {fix.headline}
          </h2>
        </div>

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="relative mx-auto aspect-square w-full max-w-[460px]">
            <div className="absolute inset-0 rounded-full border border-dashed border-[var(--color-espresso)]/20" />
            <div className="absolute inset-10 rounded-full border border-dashed border-[var(--color-espresso)]/10" />
            <AnimatePresence mode="wait">
              <motion.div
                key={side}
                initial={{ opacity: 0, rotateY: side === "sun" ? -90 : 90, scale: 0.9 }}
                animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                exit={{ opacity: 0, rotateY: side === "sun" ? 90 : -90, scale: 0.9 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-8 rounded-full shadow-[0_30px_60px_-20px_rgba(59,42,34,0.3)]"
                style={{
                  background:
                    side === "sun"
                      ? "radial-gradient(circle at 30% 30%, var(--color-clay), var(--color-clay-dark) 65%, var(--color-espresso))"
                      : "radial-gradient(circle at 30% 30%, var(--color-sage-soft), var(--color-sage) 55%, var(--color-espresso))",
                }}
              >
                <div className="absolute inset-6 rounded-full border border-[var(--color-cream)]/20" />
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center text-[var(--color-cream)]">
                  {side === "sun" ? (
                    <Sun className="mx-auto h-10 w-10" aria-hidden />
                  ) : (
                    <Flame className="mx-auto h-10 w-10" aria-hidden />
                  )}
                  <div className="mt-3 font-display text-2xl capitalize">{side} side</div>
                </div>
              </motion.div>
            </AnimatePresence>
            <button
              type="button"
              onClick={() => setSide((s) => (s === "sun" ? "sauna" : "sun"))}
              className="absolute -bottom-2 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 rounded-full bg-[var(--color-espresso)] px-5 py-3 text-sm font-medium text-[var(--color-cream)] shadow-xl transition hover:bg-[var(--color-ink)]"
            >
              <RefreshCcw className="h-4 w-4" />
              Flip the hat
            </button>
          </div>

          <div className="grid gap-5 sm:grid-cols-1">
            <Spec
              label={fix.sunSide.label}
              icon={<Sun className="h-5 w-5" />}
              tone="clay"
              active={side === "sun"}
              onClick={() => setSide("sun")}
              points={fix.sunSide.points}
            />
            <Spec
              label={fix.saunaSide.label}
              icon={<Flame className="h-5 w-5" />}
              tone="sage"
              active={side === "sauna"}
              onClick={() => setSide("sauna")}
              points={fix.saunaSide.points}
            />
            <p className="text-sm text-[var(--color-espresso)]/60">{fix.footnote}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Spec({
  label,
  icon,
  tone,
  active,
  points,
  onClick,
}: {
  label: string;
  icon: React.ReactNode;
  tone: "clay" | "sage";
  active: boolean;
  points: readonly string[];
  onClick: () => void;
}) {
  const accent = tone === "clay" ? "var(--color-clay-dark)" : "var(--color-sage)";
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`w-full rounded-2xl border p-6 text-left transition ${
        active
          ? "border-[var(--color-espresso)]/30 bg-[var(--color-cream)]"
          : "border-[var(--color-espresso)]/10 bg-[var(--color-cream)]/50 hover:bg-[var(--color-cream)]"
      }`}
    >
      <div className="flex items-center gap-3">
        <span
          className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--color-cream)]"
          style={{ background: accent }}
        >
          {icon}
        </span>
        <span className="font-display text-xl text-[var(--color-espresso)]">{label}</span>
      </div>
      <ul className="mt-4 space-y-2 text-sm text-[var(--color-espresso-soft)]">
        {points.map((p) => (
          <li key={p} className="flex items-start gap-2">
            <span
              className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full"
              style={{ background: accent }}
            />
            {p}
          </li>
        ))}
      </ul>
    </button>
  );
}
