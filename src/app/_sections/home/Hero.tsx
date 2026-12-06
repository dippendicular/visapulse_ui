'use client';
import { BadgeCheck } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { HeroVideo } from '@/components/HeroVideo';
import { ScrollCue } from '@/components/ScrollCue';
import { ButtonLink, Container } from '@/components/ui';
import { getGsap, useIsTouch, useReducedMotion, useReveal, useSplitReveal, useTyped } from '@/motion';

const lines = ['Study in Canada', 'Work in Canada', 'Settle permanently', 'Bring your family'] as const;

export function Hero() {
  const section = useRef<HTMLElement>(null);
  const bg = useRef<HTMLDivElement>(null);
  const h1 = useRef<HTMLHeadingElement>(null);
  const typed = useRef<HTMLSpanElement>(null);
  const rest = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const touch = useIsTouch();
  useSplitReveal(h1, 'chars');
  useTyped(typed, lines);
  useReveal(rest, { delay: 0.5, stagger: 0.1, distance: 24 });

  // Glows drift toward the pointer.
  useEffect(() => {
    const el = bg.current, sec = section.current;
    if (!el || !sec || reduced || touch) return;
    const { gsap } = getGsap();
    const state = { x: 75, y: 20 };
    const apply = () => { el.style.setProperty('--gx', `${state.x}%`); el.style.setProperty('--gy', `${state.y}%`); };
    const move = (e: PointerEvent) => {
      const r = sec.getBoundingClientRect();
      gsap.to(state, { x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100, duration: 1.6, ease: 'power3.out', onUpdate: apply, overwrite: true });
    };
    sec.addEventListener('pointermove', move);
    return () => sec.removeEventListener('pointermove', move);
  }, [reduced, touch]);

  return (
    <section ref={section} id="home" data-nav-section="" data-nav-label="Home" aria-labelledby="hero-title" className="relative isolate mt-[80px] flex min-h-[calc(100svh-80px)] items-center overflow-hidden bg-[#0b0d12] pb-28 pt-16 text-[#f7f5f0]">
      {/* TODO_CLIENT: licensed destination photography/video can layer in here (poster = LCP image). */}
      <HeroVideo />
      {/* Shade: strong on the text side, lighter on the right, and a fade into the page below. */}
      <div aria-hidden className="absolute inset-0 -z-20 bg-black/35" />
      <div aria-hidden className="absolute inset-0 -z-20 bg-gradient-to-r from-black/90 via-black/70 to-black/45" />
      <div aria-hidden className="absolute inset-0 -z-20 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
      <div ref={bg} aria-hidden className="hero-glow absolute inset-0 -z-10 opacity-60 mix-blend-soft-light" />
      <Container wide>
        <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm text-white/80 backdrop-blur">
          <BadgeCheck size={16} className="text-accent" aria-hidden /> CICC-licensed immigration consultancy
        </p>
        {/* SPEC-QUESTION: headline copy to be confirmed by client. */}
        <h1 id="hero-title" ref={h1} className="mt-8 [text-shadow:0_2px_30px_rgb(0_0_0/0.45)] max-w-6xl text-balance text-(length:--text-display) tracking-tight">
          Your future, mapped with <em className="not-italic text-accent">precision.</em>
        </h1>
        <div ref={rest}>
          <p className="mt-8 text-2xl text-white/85 md:text-3xl">
            <span ref={typed}>{lines[0]}</span>
            <span aria-hidden className="ml-1 inline-block h-[1em] w-[2px] translate-y-1 bg-accent motion-safe:animate-pulse" />
          </p>
          <p className="mt-6 max-w-xl text-lg text-white/70">
            Licensed guidance for applicants worldwide, with official data, transparent fees, and tools to check where you stand.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink href="/tools">Check your eligibility</ButtonLink>
            <ButtonLink href="/book" variant="secondary">Book a consultation</ButtonLink>
          </div>
        </div>
      </Container>
      <ScrollCue />
    </section>
  );
}
