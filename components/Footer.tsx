import { site } from "@/content/site";

export default function Footer() {
  const { footer, brand } = site;
  return (
    <footer className="bg-[var(--color-espresso)] py-16 text-[var(--color-cream)]">
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-sm">
            <div className="font-display text-3xl tracking-tight">{brand.name}</div>
            <p className="mt-3 text-[var(--color-bone)]/70">{footer.tagline}</p>
          </div>
          <div className="flex flex-wrap gap-10 text-sm">
            <div>
              <div className="mb-3 text-xs font-medium uppercase tracking-widest text-[var(--color-sage-soft)]">
                {footer.sayHiLabel}
              </div>
              <a
                href={`mailto:${footer.email}`}
                className="text-[var(--color-cream)] underline-offset-4 transition hover:underline"
              >
                {footer.email}
              </a>
            </div>
            <div>
              <div className="mb-3 text-xs font-medium uppercase tracking-widest text-[var(--color-sage-soft)]">
                {footer.followLabel}
              </div>
              <ul className="space-y-1.5">
                {footer.socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="underline-offset-4 transition hover:underline"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-14 border-t border-[var(--color-cream)]/10 pt-6 text-xs text-[var(--color-bone)]/55">
          {footer.legal}
        </div>
      </div>
    </footer>
  );
}
