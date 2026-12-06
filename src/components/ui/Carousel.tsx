'use client';
import Autoplay from 'embla-carousel-autoplay';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Children, useEffect, useState, type ReactNode } from 'react';
import { useReducedMotion } from '@/motion';

/** Embla wrapper: visible prev/next, pauses on hover/focus, autoplay off with reduced motion. */
export function Carousel({ children, label }: { children: ReactNode; label: string }) {
  const reduced = useReducedMotion();
  const [ref, api] = useEmblaCarousel({ align: 'start', loop: false }, reduced ? [] : [Autoplay({ delay: 5000, stopOnInteraction: true, stopOnMouseEnter: true, stopOnFocusIn: true })]);
  const [state, setState] = useState({ prev: false, next: true, index: 0 });
  useEffect(() => {
    if (!api) return;
    const on = () => setState({ prev: api.canScrollPrev(), next: api.canScrollNext(), index: api.selectedScrollSnap() });
    on();
    api.on('select', on).on('reInit', on);
  }, [api]);
  const count = Children.count(children);
  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <div ref={ref} className="overflow-hidden">
        <div className="-ml-5 flex">
          {Children.map(children, (child, i) => (
            <div role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${count}`} className="min-w-0 shrink-0 grow-0 basis-[85%] pl-5 sm:basis-1/2 lg:basis-1/3">
              {child}
            </div>
          ))}
        </div>
      </div>
      <div className="mt-6 flex items-center gap-3">
        <button type="button" onClick={() => api?.scrollPrev()} disabled={!state.prev} aria-label="Previous slide" className="grid size-11 place-items-center rounded-full border border-current disabled:opacity-30"><ChevronLeft size={20} /></button>
        <button type="button" onClick={() => api?.scrollNext()} disabled={!state.next} aria-label="Next slide" className="grid size-11 place-items-center rounded-full border border-current disabled:opacity-30"><ChevronRight size={20} /></button>
        <p aria-live="polite" className="sr-only">Slide {state.index + 1} of {count}</p>
      </div>
    </div>
  );
}
