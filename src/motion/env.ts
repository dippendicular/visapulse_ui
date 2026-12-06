'use client';
import { useEffect, useLayoutEffect, useState } from 'react';

/** Isomorphic layout effect (docs/03 setup rules). */
export const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

function useMedia(query: string, ssrDefault: boolean): boolean {
  const [match, setMatch] = useState(ssrDefault);
  useEffect(() => {
    const mql = window.matchMedia(query);
    const on = () => setMatch(mql.matches);
    on();
    mql.addEventListener('change', on);
    return () => mql.removeEventListener('change', on);
  }, [query]);
  return match;
}

/** SSR default true: assume reduced until we know, so nothing animates before hydration. */
export const useReducedMotion = () => useMedia('(prefers-reduced-motion: reduce)', true);
/** Touch / no-hover devices: no tilt, no parallax, native scroll. */
export const useIsTouch = () => useMedia('(hover: none)', true);
