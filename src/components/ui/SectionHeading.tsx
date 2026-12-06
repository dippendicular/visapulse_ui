import type { ReactNode } from 'react';

export function SectionHeading({ id, eyebrow, title, lead }: { id: string; eyebrow?: string; title: string; lead?: ReactNode }) {
  return (
    <div className="mb-12 max-w-3xl">
      {eyebrow ? <p className="text-sm uppercase tracking-[0.2em] text-accent">{eyebrow}</p> : null}
      <h2 id={id} className="mt-3 text-4xl md:text-5xl">{title}</h2>
      {lead ? <p className="mt-4 text-lg opacity-80">{lead}</p> : null}
    </div>
  );
}
