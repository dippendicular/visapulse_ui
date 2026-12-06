'use client';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { getGsap } from './gsap';
import { useIsTouch, useReducedMotion } from './env';

/**
 * Site-wide progressive enhancements, declared with data attributes so server components stay simple:
 *   [data-reveal]        progressive CSS scroll reveal
 *   [data-reveal-group]  applies the same reveal to direct children
 *   [data-magnetic]      element drifts toward the pointer (pointer devices only)
 *   [data-spotlight]     sets --mx/--my for the CSS spotlight + gradient border
 * Plus a top scroll-progress bar. Everything is skipped with reduced motion; content is visible without JS.
 */
export function PageEnhancer() {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const touch = useIsTouch();
  const bar = useRef<HTMLDivElement>(null);

  // Magnetic elements + spotlight tracking (pointer devices)
  useEffect(() => {
    if (touch) return;
    const { gsap } = getGsap();
    const cleanups: (() => void)[] = [];
    if (!reduced) {
      document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
        const x = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3.out' });
        const y = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3.out' });
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          x((e.clientX - (r.left + r.width / 2)) * 0.25);
          y((e.clientY - (r.top + r.height / 2)) * 0.35);
        };
        const leave = () => { x(0); y(0); };
        el.addEventListener('pointermove', move);
        el.addEventListener('pointerleave', leave);
        cleanups.push(() => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); gsap.set(el, { x: 0, y: 0 }); });
      });
    }
    const spot = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>('[data-spotlight]');
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    document.addEventListener('pointermove', spot, { passive: true });
    cleanups.push(() => document.removeEventListener('pointermove', spot));
    return () => cleanups.forEach((c) => c());
  }, [pathname, reduced, touch]);

  // Scroll progress bar
  useEffect(() => {
    const el = bar.current;
    if (!el) return;
    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(el, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: reduced ? true : 0.3 } });
    });
    return () => ctx.revert();
  }, [pathname, reduced]);

  return <div ref={bar} aria-hidden className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-accent to-accent-2" />;
}
