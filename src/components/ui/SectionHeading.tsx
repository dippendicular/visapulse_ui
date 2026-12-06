import type { ReactNode } from 'react';

export function SectionHeading({ id, eyebrow, title, lead }: { id: string; eyebrow?: string; title: string; lead?: ReactNode }) {
  return (
    <div data-reveal className="mb-12 max-w-3xl">
      {eyebrow ? <p data-eyebrow className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-accent"><span aria-hidden className="h-px w-8 bg-accent" />{eyebrow}</p> : null}
      <h2 id={id} className="mt-4 text-balance text-4xl tracking-tight md:text-6xl">{title}</h2>
      {lead ? <p className="mt-4 text-lg opacity-80">{lead}</p> : null}
    </div>
  );
}
