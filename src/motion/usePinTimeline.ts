'use client';
import type { RefObject } from 'react';
import { getGsap } from './gsap';
import { useIsoLayoutEffect, useIsTouch, useReducedMotion } from './env';

/**
 * Pins a section and scrubs through its steps (docs/03 "How we work").
 * Steps: elements with [data-step]; progress bar: element with [data-progress].
 * Reduced motion / touch → no pinning, all steps visible.
 */
export function usePinTimeline(ref: RefObject<HTMLElement | null>) {
  const reduced = useReducedMotion();
  const touch = useIsTouch();
  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el || reduced || touch) return;
    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const steps = gsap.utils.toArray<HTMLElement>('[data-step]');
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: 'top top', end: `+=${steps.length * 60}%`, pin: true, scrub: 0.6 },
        defaults: { ease: 'none' },
      });
      tl.from('[data-progress]', { scaleY: 0, transformOrigin: 'top', duration: steps.length }, 0);
      steps.forEach((s, i) => tl.from(s, { autoAlpha: 0.15, x: 24, duration: 0.6 }, i));
    }, el);
    return () => ctx.revert();
  }, [ref, reduced, touch]);
}
