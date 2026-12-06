import type { ReactNode } from 'react';
import { Container } from './Container';

export function PageHero({ eyebrow, title, lead, children }: { eyebrow?: string; title: string; lead?: ReactNode; children?: ReactNode }) {
  return (
    <header className="bg-ink pb-16 pt-36 text-paper md:pb-24 md:pt-44">
      <Container>
        {eyebrow ? <p className="text-sm uppercase tracking-[0.2em] text-white/70">{eyebrow}</p> : null}
        <h1 className="mt-4 max-w-4xl text-5xl md:text-7xl">{title}</h1>
        {lead ? <div className="mt-6 max-w-2xl text-lg text-white/80">{lead}</div> : null}
        {children ? <div className="mt-10 flex flex-wrap gap-4">{children}</div> : null}
      </Container>
    </header>
  );
}
