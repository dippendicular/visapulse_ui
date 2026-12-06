'use client';
import { useRef } from 'react';
import { ButtonLink, Container } from '@/components/ui';
import { useReveal, useSplitReveal, useTyped } from '@/motion';

const lines = ['Study in Canada', 'Work in Canada', 'Settle permanently', 'Bring your family'] as const;

export function Hero() {
  const h1 = useRef<HTMLHeadingElement>(null);
  const typed = useRef<HTMLSpanElement>(null);
  const rest = useRef<HTMLDivElement>(null);
  useSplitReveal(h1, 'chars');
  useTyped(typed, lines);
  useReveal(rest, { delay: 0.6, stagger: 0.12, distance: 24 });

  return (
    <section aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-ink pb-20 pt-40 text-paper md:pb-28">
      {/* Abstract background. TODO_CLIENT: licensed destination photography/video (poster = LCP image). */}
      <div aria-hidden className="hero-bg absolute inset-0 -z-10" />
      <Container wide>
        {/* SPEC-QUESTION: headline copy to be confirmed by client. */}
        <h1 id="hero-title" ref={h1} className="max-w-5xl text-(length:--text-display) [&_.char]:inline-block">
          Your future, mapped with precision.
        </h1>
        <div ref={rest}>
          <p className="mt-8 text-2xl text-white/85 md:text-3xl">
            <span ref={typed}>{lines[0]}</span>
            <span aria-hidden className="ml-1 inline-block h-[1em] w-[2px] translate-y-1 bg-accent motion-safe:animate-pulse" />
          </p>
          <p className="mt-6 max-w-xl text-lg text-white/75">
            Licensed guidance for applicants in Bangladesh, with official data, transparent fees, and tools to check where you stand.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink href="/tools">Check your eligibility</ButtonLink>
            <ButtonLink href="/book" variant="secondary">Book a consultation</ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
