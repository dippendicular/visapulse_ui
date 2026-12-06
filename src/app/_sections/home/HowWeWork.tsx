'use client';
import { useRef } from 'react';
import { Container } from '@/components/ui';
import { processSteps } from '@/content/process';
import { usePinTimeline } from '@/motion';

/** Pinned, scrubbed timeline on desktop; a plain list with reduced motion or on touch. */
export function HowWeWork({ pinned = true }: { pinned?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const noop = useRef<HTMLElement>(null);
  usePinTimeline(pinned ? ref : noop);
  return (
    <section ref={ref} aria-labelledby="process-title" className="flex min-h-[100svh] items-center bg-paper py-(--section-py)">
      <Container>
        <div className="grid gap-12 md:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-accent">How we work</p>
            <h2 id="process-title" className="mt-3 text-4xl md:text-5xl">Five clear steps, from first call to arrival.</h2>
          </div>
          <ol className="relative space-y-10 border-l border-line pl-8">
            <span data-progress aria-hidden className="absolute -left-px top-0 h-full w-0.5 bg-accent" />
            {processSteps.map((s, i) => (
              <li key={s.title} data-step>
                <p className="text-sm text-muted">Step {i + 1}</p>
                <h3 className="mt-1 text-2xl">{s.title}</h3>
                <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
                  <div><dt className="font-medium">You get</dt><dd className="text-muted">{s.gets}</dd></div>
                  <div><dt className="font-medium">You provide</dt><dd className="text-muted">{s.provides}</dd></div>
                </dl>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
