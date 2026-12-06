'use client';
import type { RefObject } from 'react';
import { getGsap, motionTokens } from './gsap';
import { useIsoLayoutEffect, useReducedMotion } from './env';

export interface RevealOptions {
  distance?: number;
  delay?: number;
  /** Animate direct children with a stagger instead of the element itself. */
  stagger?: number;
}

/** Fade/translate on enter. Reduced motion → short opacity fade only. */
export function useReveal(ref: RefObject<HTMLElement | null>, opts: RevealOptions = {}) {
  const reduced = useReducedMotion();
  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const targets = opts.stagger ? Array.from(el.children) : el;
      gsap.from(targets, {
        autoAlpha: 0,
        y: reduced ? 0 : (opts.distance ?? motionTokens.distance.section),
        duration: reduced ? motionTokens.duration.micro : motionTokens.duration.reveal,
        delay: opts.delay ?? 0,
        stagger: reduced ? 0 : (opts.stagger ?? 0),
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      });
    }, el);
    return () => ctx.revert();
  }, [ref, reduced, opts.distance, opts.delay, opts.stagger]);
}
