'use client';
import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/motion';

const SRC = '/assets/visa-hero-slider.mp4';

/**
 * Background video for the hero. Never blocks LCP (headline is server-rendered text):
 * the source attaches after hydration, is skipped on Save-Data, pauses off-screen,
 * and stays on its first frame with reduced motion.
 */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  const [src, setSrc] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) return;
    setSrc(SRC);
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v || !src) return;
    if (reduced) { v.pause(); return; }
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) void v.play().catch(() => {}); else v.pause(); });
    io.observe(v);
    return () => io.disconnect();
  }, [src, reduced]);

  return (
    <video
      ref={ref}
      src={src ?? undefined}
      muted
      loop
      playsInline
      autoPlay={!reduced}
      preload="metadata"
      aria-hidden
      tabIndex={-1}
      onLoadedData={() => setReady(true)}
      className={`absolute inset-0 -z-30 size-full object-cover transition-opacity duration-1000 ${ready ? 'opacity-100' : 'opacity-0'}`}
    />
  );
}
