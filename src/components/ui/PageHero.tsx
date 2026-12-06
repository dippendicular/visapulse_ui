import type { ReactNode } from 'react';
import { Container } from './Container';

export function PageHero({ eyebrow, title, lead, children }: { eyebrow?: string; title: string; lead?: ReactNode; children?: ReactNode }) {
  return (
    <header id="overview" data-nav-section="" data-nav-label="Overview" className="relative isolate overflow-hidden bg-band pb-16 pt-36 text-band-fg md:pb-24 md:pt-44">
      <div aria-hidden className="hero-bg absolute inset-0 -z-20" />
      <div aria-hidden className="hero-grid absolute inset-0 -z-10" />
      <Container>
        {eyebrow ? <p className="text-sm uppercase tracking-[0.2em] text-band-fg/70">{eyebrow}</p> : null}
        <h1 className="mt-4 max-w-4xl text-balance text-5xl tracking-tight md:text-7xl">{title}</h1>
        {lead ? <div className="mt-6 max-w-2xl text-lg text-band-fg/80">{lead}</div> : null}
        {children ? <div className="mt-10 flex flex-wrap gap-4">{children}</div> : null}
      </Container>
    </header>
  );
}
