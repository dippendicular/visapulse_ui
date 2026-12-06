'use client';
import { ChevronLeft, ChevronRight, ImageIcon, X } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { cn } from '@/components/ui';

export interface GalleryItem {
  /** Path under /public, e.g. /assets/gallery/toronto.jpg. Empty = styled placeholder until a photo is added. */
  src: string;
  alt: string;
  caption: string;
  description?: string;
  credit?: string;
  tall?: boolean;
  /** Placeholder tint when there is no photo yet. */
  tone?: 'red' | 'navy' | 'amber' | 'green' | 'sky' | 'stone';
}

const tones: Record<NonNullable<GalleryItem['tone']>, string> = {
  red: 'from-[#c8102e]/80 to-[#5c0715]', navy: 'from-[#1b3266] to-[#0b1430]', amber: 'from-[#e8a048] to-[#8a4b12]',
  green: 'from-[#2f7a55] to-[#0f2e21]', sky: 'from-[#5aa0d6] to-[#1b3f66]', stone: 'from-[#8a7d70] to-[#2e2621]',
};

function Tile({ item }: { item: GalleryItem }) {
  if (item.src) return <img src={item.src} alt={item.alt} loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />;
  return (
    <div className={cn('relative grid size-full place-items-center bg-gradient-to-br text-white', tones[item.tone ?? 'stone'])}>
      <div aria-hidden className="hero-grid absolute inset-0 opacity-40" />
      <ImageIcon aria-hidden className="relative size-8 opacity-70" />
    </div>
  );
}

/** Masonry gallery with an accessible lightbox (Esc closes, ←/→ navigate, focus returns). */
export function Gallery({ items, label, uniform = false }: { items: GalleryItem[]; label: string; uniform?: boolean }) {
  const [open, setOpen] = useState<number | null>(null);
  const [opener, setOpener] = useState<HTMLElement | null>(null);
  const close = useCallback(() => { setOpen(null); opener?.focus(); }, [opener]);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open, close, step]);

  const current = open === null ? null : items[open];
  return (
    <>
      <ul aria-label={label} className={cn(uniform ? 'grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3' : 'columns-1 gap-5 sm:columns-2 lg:columns-3')}>
        {items.map((it, i) => (
          <li key={`${it.caption}-${i}`} className={cn('break-inside-avoid', !uniform && 'mb-5')}>
            <button
              type="button"
              onClick={(e) => { setOpener(e.currentTarget); setOpen(i); }}
              className={cn('group relative block w-full overflow-hidden rounded-(--radius-card) border border-line bg-card text-left', uniform ? 'aspect-[16/10]' : it.tall ? 'aspect-[3/4]' : 'aspect-[4/3]')}
              aria-label={`Open: ${it.caption}`}
            >
              <Tile item={it} />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-4 pt-12 text-sm font-medium text-white">
                {it.caption}{!it.src ? <span className="mt-0.5 block text-xs font-normal text-white/70">Photo coming soon</span> : null}
              </span>
            </button>
            {it.description ? <p className="mt-3 text-sm leading-7 text-muted">{it.description}</p> : null}
          </li>
        ))}
      </ul>

      {current ? (
        <div role="dialog" aria-modal="true" aria-label={current.caption} className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm" onClick={close}>
          <figure className="relative w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <div className="aspect-[16/10] overflow-hidden rounded-(--radius-card)"><Tile item={current} /></div>
            <figcaption className="mt-3 flex items-center justify-between gap-4 text-sm text-white/85">
              <span>{current.caption}{current.credit ? <span className="ml-2 text-white/55">Photo: {current.credit}</span> : null}</span>
              <span className="tabular-nums text-white/55">{(open ?? 0) + 1} / {items.length}</span>
            </figcaption>
            <button type="button" onClick={close} aria-label="Close" autoFocus className="absolute -top-14 right-0 grid size-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"><X aria-hidden /></button>
            <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="absolute left-2 top-[45%] grid size-11 place-items-center rounded-full bg-black/50 text-white hover:bg-black/70"><ChevronLeft aria-hidden /></button>
            <button type="button" onClick={() => step(1)} aria-label="Next photo" className="absolute right-2 top-[45%] grid size-11 place-items-center rounded-full bg-black/50 text-white hover:bg-black/70"><ChevronRight aria-hidden /></button>
          </figure>
        </div>
      ) : null}
    </>
  );
}
