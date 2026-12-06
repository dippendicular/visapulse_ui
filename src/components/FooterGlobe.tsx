'use client';
import { useEffect, useRef } from 'react';
import { useReducedMotion } from '@/motion';

type LatLng = [number, number];
const C: Record<string, LatLng> = {
  toronto: [43.65, -79.38], vancouver: [49.28, -123.12], montreal: [45.5, -73.57], london: [51.51, -0.13], sydney: [-33.87, 151.21],
  auckland: [-36.85, 174.76], lagos: [6.52, 3.38], nairobi: [-1.29, 36.82], cairo: [30.04, 31.24], saoPaulo: [-23.55, -46.63],
  mexicoCity: [19.43, -99.13], delhi: [28.61, 77.21], dhaka: [23.81, 90.41], manila: [14.6, 120.98], dubai: [25.2, 55.27], beijing: [39.9, 116.4],
};
/** Routes from every continent to several destinations — a network, not a single corridor. */
const ROUTES: [LatLng, LatLng][] = [
  [C.lagos!, C.toronto!], [C.manila!, C.vancouver!], [C.saoPaulo!, C.london!], [C.delhi!, C.sydney!], [C.mexicoCity!, C.montreal!],
  [C.nairobi!, C.london!], [C.beijing!, C.vancouver!], [C.cairo!, C.toronto!], [C.dubai!, C.auckland!], [C.dhaka!, C.sydney!],
];
const POINTS = Object.values(C);

/**
 * Footer background: a dotted world that unrolls from a flat map into a globe as the footer
 * scrolls in, then draws a worldwide network of flight arcs in a loop (cobe v2, WebGL).
 * Lazy: the library loads only when the footer nears the viewport. Reduced motion: static globe.
 */
export function FooterGlobe() {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const host = wrap.current, cv = canvas.current;
    if (!host || !cv) return;
    let raf = 0;
    let globe: { update: (s: Record<string, unknown>) => void; destroy: () => void } | null = null;
    let visible = false;
    let started = false;

    const start = async () => {
      started = true;
      const { default: createGlobe } = await import('cobe');
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const size = cv.offsetWidth;
      try {
        globe = createGlobe(cv, {
          width: size * dpr, height: size * dpr, devicePixelRatio: dpr,
          phi: 4.2, theta: 0.32, dark: 1, diffuse: 1.4,
          mapSamples: 18000, mapBrightness: 5, mapBaseBrightness: 0.04,
          baseColor: [0.22, 0.16, 0.13], markerColor: [0.95, 0.24, 0.3], glowColor: [0.32, 0.12, 0.08],
          arcColor: [0.98, 0.66, 0.3], arcWidth: 0.6, arcHeight: 0.35, markerElevation: 0.02,
          flatten: reduced ? 0 : 1, opacity: 0.9,
          markers: POINTS.map((location) => ({ location, size: 0.045 })),
          arcs: ROUTES.map(([from, to]) => ({ from, to, progress: reduced ? 1 : 0 })),
        });
      } catch {
        host.style.display = 'none'; // no WebGL — footer stays plain
        return;
      }
      if (reduced) return;

      let phi = 4.2, flatten = 1;
      const t0 = performance.now();
      const loop = (now: number) => {
        raf = requestAnimationFrame(loop);
        if (!visible || !globe) return;
        // Curl from flat map to globe based on how far the footer has scrolled into view.
        const r = host.getBoundingClientRect();
        const seen = Math.min(Math.max((window.innerHeight - r.top) / (r.height * 0.9), 0), 1);
        const targetFlatten = 1 - seen;
        flatten += (targetFlatten - flatten) * 0.08;
        phi += 0.0016;
        // Arcs draw in a staggered wave, then retract from the tail, on a 9s cycle.
        const t = ((now - t0) / 9000) % 1;
        const arcs = ROUTES.map(([from, to], i) => {
          const local = Math.min(Math.max((t - i * 0.05) / 0.45, 0), 1.6);
          return { from, to, progress: [Math.max(local - 0.6, 0), Math.min(local, 1)] as [number, number] };
        });
        globe.update({ phi, flatten, arcs });
      };
      raf = requestAnimationFrame(loop);
    };

    const io = new IntersectionObserver(([e]) => {
      visible = !!e?.isIntersecting;
      if (visible && !started) void start();
    }, { rootMargin: '200px 0px' });
    io.observe(host);
    return () => { io.disconnect(); cancelAnimationFrame(raf); globe?.destroy(); };
  }, [reduced]);

  return (
    <div
      ref={wrap}
      aria-hidden
      className="pointer-events-none absolute -bottom-[45%] right-[-12%] -z-10 aspect-square w-[min(1100px,110vw)] opacity-70 [mask-image:radial-gradient(closest-side,#000_60%,transparent)] md:right-[-6%]"
    >
      <canvas ref={canvas} className="size-full" />
    </div>
  );
}
