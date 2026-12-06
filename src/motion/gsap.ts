'use client';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let registered = false;
/** Register GSAP plugins once, client-only (docs/03). */
export function getGsap() {
  if (!registered && typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    gsap.defaults({ ease: 'power3.out', duration: 0.8 });
    registered = true;
  }
  return { gsap, ScrollTrigger };
}

export const motionTokens = {
  duration: { micro: 0.2, ui: 0.4, reveal: 0.8, hero: 1.2 },
  ease: { default: 'power3.out', hero: 'expo.out', scrub: 'none' },
  stagger: { chars: 0.04, words: 0.08, cards: 0.12 },
  distance: { card: 24, section: 40 },
} as const;
