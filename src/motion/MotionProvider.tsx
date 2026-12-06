'use client';
import Lenis from 'lenis';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { getGsap } from './gsap';
import { useIsTouch, useReducedMotion } from './env';

const LenisContext = createContext<Lenis | null>(null);
export const useLenis = () => useContext(LenisContext);

/**
 * Root motion provider. Lenis only on desktop pointer devices without reduced motion.
 * Pass the current pathname so triggers are killed and refreshed on route change.
 */
export function MotionProvider({ children, pathname }: { children: ReactNode; pathname?: string }) {
  const reduced = useReducedMotion();
  const touch = useIsTouch();
  const [lenis, setLenis] = useState<Lenis | null>(null);

  // Gate enhancement classes: content is visible without JS (docs/03 perf guardrails).
  useEffect(() => {
    document.documentElement.classList.add('js-ready');
  }, []);

  useEffect(() => {
    if (reduced || touch) return;
    const { gsap, ScrollTrigger } = getGsap();
    const instance = new Lenis();
    instance.on('scroll', ScrollTrigger.update);
    const tick = (t: number) => instance.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    setLenis(instance);
    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      setLenis(null);
    };
  }, [reduced, touch]);

  useEffect(() => {
    const { ScrollTrigger } = getGsap();
    void document.fonts?.ready.then(() => ScrollTrigger.refresh());
  }, []);

  useEffect(() => {
    const { ScrollTrigger } = getGsap();
    ScrollTrigger.refresh();
    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, [pathname]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
