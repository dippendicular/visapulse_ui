'use client';
import { useEffect, useRef, useState } from 'react';
import { cn, Container } from '@/components/ui';
import { processSteps } from '@/content/process';

/**
 * "How we work". No page pinning: on desktop the steps live in their own scroll box, so wheeling
 * over the steps walks through them (then the page continues), while scrolling elsewhere moves the
 * page. `data-lenis-prevent` lets the box scroll natively under Lenis. Mobile: plain list.
 * `pinned` kept for API compatibility (ignored).
 */
export function HowWeWork(_props: { pinned?: boolean }) {
  const box = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const onScroll = () => {
      const max = el.scrollHeight - el.clientHeight;
      setProgress(max > 0 ? el.scrollTop / max : 1);
    };
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index)); }),
      { root: el, rootMargin: '-35% 0px -55% 0px' },
    );
    el.querySelectorAll('[data-index]').forEach((s) => io.observe(s));
    el.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => { io.disconnect(); el.removeEventListener('scroll', onScroll); };
  }, []);

  return (
    <section id="process" data-nav-section="" data-nav-label="How we work" aria-labelledby="process-title" className="bg-surface py-(--section-py)">
      <Container>
        <div className="grid gap-12 md:grid-cols-[1fr_1.4fr] md:items-start">
          <div className="md:sticky md:top-32">
            <p data-eyebrow className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-accent"><span aria-hidden className="h-px w-8 bg-accent" />How we work</p>
            <h2 id="process-title" className="mt-4 text-balance text-4xl md:text-6xl">Five clear steps, from first call to arrival.</h2>
            <p className="mt-6 hidden text-sm text-muted md:block">Scroll over the steps to walk through them.</p>
            {/* Step index: click to jump within the box */}
            <ol className="mt-8 hidden gap-2 md:flex" aria-label="Jump to step">
              {processSteps.map((s, i) => (
                <li key={s.title}>
                  <button
                    type="button"
                    aria-label={`Step ${i + 1}: ${s.title}`}
                    aria-current={active === i ? 'step' : undefined}
                    onClick={() => box.current?.querySelector<HTMLElement>(`[data-index="${i}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })}
                    className={cn('grid size-10 place-items-center rounded-full border text-sm font-semibold transition-colors', active === i ? 'border-accent bg-accent text-white' : 'border-line text-muted hover:border-fg hover:text-fg')}
                  >
                    {i + 1}
                  </button>
                </li>
              ))}
            </ol>
          </div>

          <div className="relative">
            <span aria-hidden className="absolute left-0 top-0 hidden h-full w-px bg-line md:block" />
            <span aria-hidden className="absolute left-0 top-0 hidden w-0.5 origin-top bg-accent transition-transform duration-150 md:block" style={{ height: '100%', transform: `scaleY(${progress})` }} />
            <ol
              ref={box}
              data-lenis-prevent
              tabIndex={0}
              aria-label="Steps"
              className="space-y-6 md:max-h-[min(70vh,640px)] md:overflow-y-auto md:scroll-smooth md:py-[20vh] md:pl-10 md:pr-2 md:[scrollbar-width:thin]"
            >
              {processSteps.map((s, i) => (
                <li
                  key={s.title}
                  data-index={i}
                  className={cn(
                    'rounded-(--radius-card) border p-6 transition-[opacity,transform,border-color,background-color] duration-300',
                    active === i ? 'border-accent/40 bg-card shadow-[0_20px_50px_-30px_rgb(80_40_10/0.35)] md:scale-100 md:opacity-100' : 'border-line bg-card/50 md:scale-[0.98] md:opacity-45',
                  )}
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Step {i + 1}</p>
                  <h3 className="mt-2 text-2xl">{s.title}</h3>
                  <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
                    <div><dt className="font-semibold">You get</dt><dd className="mt-1 text-muted">{s.gets}</dd></div>
                    <div><dt className="font-semibold">You provide</dt><dd className="mt-1 text-muted">{s.provides}</dd></div>
                  </dl>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}
