'use client';
import { useEffect, type RefObject } from 'react';
import { useIsTouch, useReducedMotion } from './env';

/** Card tilt on pointer devices only; lazy-loads vanilla-tilt. */
export function useTilt(ref: RefObject<HTMLElement | null>, opts: { max?: number; glare?: boolean } = {}) {
  const reduced = useReducedMotion();
  const touch = useIsTouch();
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced || touch) return;
    let cancelled = false;
    let destroy: (() => void) | undefined;
    void import('vanilla-tilt').then(({ default: VanillaTilt }) => {
      if (cancelled) return;
      VanillaTilt.init(el, { max: opts.max ?? 8, glare: opts.glare ?? false, 'max-glare': 0.2, speed: 400 });
      destroy = () => (el as HTMLElement & { vanillaTilt?: { destroy(): void } }).vanillaTilt?.destroy();
    });
    return () => {
      cancelled = true;
      destroy?.();
    };
  }, [ref, reduced, touch, opts.max, opts.glare]);
}
