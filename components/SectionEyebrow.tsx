export default function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[var(--color-espresso)]/60">
      <span className="h-px w-6 bg-[var(--color-espresso)]/40" />
      {children}
    </span>
  );
}
