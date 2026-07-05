import { PropsWithChildren, ReactNode } from 'react';

type SectionProps = PropsWithChildren<{
  eyebrow?: string;
  title?: string;
  intro?: string;
  tone?: 'light' | 'white' | 'dark' | 'teal';
  action?: ReactNode;
}>;

export function Section({ eyebrow, title, intro, tone = 'light', action, children }: SectionProps) {
  const toneClass = {
    light: 'bg-stone-50',
    white: 'bg-white',
    dark: 'bg-slate-950 text-white',
    teal: 'bg-teal-950 text-white',
  }[tone];

  return (
    <section className={`py-16 sm:py-20 ${toneClass}`}>
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {(eyebrow || title || intro || action) && (
          <div className="mb-10 grid gap-5 md:grid-cols-[1fr_auto] md:items-end">
            <div className="max-w-3xl">
              {eyebrow && <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">{eyebrow}</p>}
              {title && <h2 className="mt-3 text-3xl font-semibold tracking-normal text-balance sm:text-4xl">{title}</h2>}
              {intro && <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">{intro}</p>}
            </div>
            {action}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
