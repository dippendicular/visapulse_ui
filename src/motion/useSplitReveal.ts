'use client';
import type { RefObject } from 'react';
import { getGsap, motionTokens } from './gsap';
import { useIsoLayoutEffect, useReducedMotion } from './env';

/** Split-text headline reveal (Splitting.js). Text is SSR-visible; split only after hydration. */
export function useSplitReveal(ref: RefObject<HTMLElement | null>, by: 'chars' | 'words' = 'chars') {
  const reduced = useReducedMotion();
  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    let ctx: ReturnType<ReturnType<typeof getGsap>['gsap']['context']> | undefined;
    let cancelled = false;
    void import('splitting').then(({ default: Splitting }) => {
      if (cancelled) return;
      const [result] = Splitting({ target: el, by });
      const parts = (by === 'chars' ? result?.chars : result?.words) ?? [];
      const { gsap } = getGsap();
      ctx = gsap.context(() => {
        gsap.from(parts, {
          yPercent: 60, autoAlpha: 0, duration: motionTokens.duration.hero, ease: motionTokens.ease.hero,
          stagger: by === 'chars' ? motionTokens.stagger.chars / 2 : motionTokens.stagger.words,
        });
      }, el);
    });
    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [ref, reduced, by]);
}
