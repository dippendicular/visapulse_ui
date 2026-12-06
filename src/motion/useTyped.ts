'use client';
import { useEffect, type RefObject } from 'react';
import { useReducedMotion } from './env';

/** Cycles strings with Typed.js. Reduced motion → the server-rendered first string stays static. */
export function useTyped(ref: RefObject<HTMLElement | null>, strings: readonly string[]) {
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced || strings.length < 2) return;
    let typed: { destroy(): void } | undefined;
    let cancelled = false;
    void import('typed.js').then(({ default: Typed }) => {
      if (cancelled) return;
      el.textContent = '';
      typed = new Typed(el, { strings: [...strings], typeSpeed: 45, backSpeed: 25, backDelay: 1800, loop: true, smartBackspace: true });
    });
    return () => {
      cancelled = true;
      typed?.destroy();
      if (el) el.textContent = strings[0] ?? '';
    };
  }, [ref, reduced, strings]);
}
